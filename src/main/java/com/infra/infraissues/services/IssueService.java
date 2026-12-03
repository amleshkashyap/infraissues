package com.infra.infraissues.services;

import com.infra.infraissues.controllers.dto.SortedIssuesDTO;
import com.infra.infraissues.controllers.models.IssueModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.*;
import com.infra.infraissues.repositories.*;
import com.infra.infraissues.websocket.WebSocketBroadcasterService;
import jakarta.persistence.EntityGraph;
import jakarta.persistence.EntityManager;
import jakarta.transaction.Transactional;
import org.jobrunr.scheduling.JobScheduler;
import org.springframework.data.domain.Pageable;
import org.springframework.statemachine.config.StateMachineFactory;
import org.springframework.statemachine.transition.Transition;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;

@Service
public class IssueService {
    private final IssueRepository issueRepository;
    private final IssueStatusRepository issueStatusRepository;
    private final PriorityRepository priorityRepository;
    private final UserService userService;
    private final DeviceRepository deviceRepository;
    private final AssignmentHistoryRepository assignmentHistoryRepository;
    private final StateMachineFactory<IssueStates, IssueEvents> stateMachineFactory;
    private final JobScheduler jobScheduler;
    private final GmailNotificationService gmailNotificationService;
    private final WebSocketBroadcasterService webSocketBroadcasterService;
    private final EntityManager entityManager;

    public IssueService(
            IssueRepository issueRepository,
            IssueStatusRepository issueStatusRepository,
            PriorityRepository priorityRepository,
            UserService userService,
            DeviceRepository deviceRepository,
            AssignmentHistoryRepository assignmentHistoryRepository,
            StateMachineFactory<IssueStates, IssueEvents> stateMachineFactory,
            JobScheduler jobScheduler,
            GmailNotificationService gmailNotificationService,
            WebSocketBroadcasterService webSocketBroadcasterService,
            EntityManager entityManager
    ) {
        this.issueRepository = issueRepository;
        this.issueStatusRepository = issueStatusRepository;
        this.priorityRepository = priorityRepository;
        this.userService = userService;
        this.deviceRepository = deviceRepository;
        this.assignmentHistoryRepository = assignmentHistoryRepository;
        this.stateMachineFactory = stateMachineFactory;
        this.jobScheduler = jobScheduler;
        this.gmailNotificationService = gmailNotificationService;
        this.webSocketBroadcasterService = webSocketBroadcasterService;
        this.entityManager = entityManager;
    }

    public Issue getIssueById(Long id, Account account) {
        if (!this.checkIfIssueInAccount(id, account.getId())) {
            throw new RuntimeException("Invalid AccountID");
        }
        return this.issueRepository.findById(id).orElse(null);
    }

    public boolean checkIfIssueInAccount(Long id, Integer accountId) {
        System.out.println(id + ", " + accountId);
        return (this.issueRepository.checkIfIssueInAccount(id, accountId) > 0);
    }

    public List<Issue> getUserIssues(Long createdBy, Pageable pageable) {
        return this.issueRepository.getUserIssues(createdBy, pageable);
    }

    public Issue getIssueDetails(Long id) {
        EntityGraph<Issue> graph = this.entityManager.createEntityGraph(Issue.class);
        graph.addAttributeNodes("issueStatuses");
        HashMap<String, Object> hints = new HashMap<>();
        hints.put("jakarta.persistence.loadgraph", graph);
        try {
            return this.entityManager.find(Issue.class, id, hints);
        } catch(IllegalArgumentException ex) {
            return null;
        }
    }

    @Transactional
    public Issue createIssue(IssueModel issueModel, Account account) {
        if (this.deviceRepository.checkIfDeviceInAccount(issueModel.getDeviceId(), account.getId()) == 0) {
            throw new RuntimeException("Invalid Device ID Provided");
        }
        this.priorityRepository.upsertCountByDeviceId(issueModel.getDeviceId());
        long time = Instant.now().toEpochMilli();
        User user = this.userService.getReferenceById(issueModel.getUserId()).orElse(null);
        if (Objects.isNull(user)) {
            throw new ResourceNotFoundException("Invalid User");
        }
        Issue issue = new Issue();
        issue.setCreatedBy(user);
        issue.setDetails(issueModel.getDetails());
        issue.setHeading(issueModel.getHeading());
        issue.setDevice(this.deviceRepository.getReferenceById(issueModel.getDeviceId()));
        issue.setCreatedAt(time);
        User firstAdmin = this.userService.getFirstAdminUser(account.getId());
        issue.setAssignedTo(firstAdmin);
        issue = this.issueRepository.save(issue);
        AssignmentHistory assignmentHistory = new AssignmentHistory();
        assignmentHistory.setAssignedTo(firstAdmin);
        assignmentHistory.setIssue(issue);
        assignmentHistory.setAssignedOn(time);
        assignmentHistory.setReason("Created");
        this.assignmentHistoryRepository.save(assignmentHistory);
        IssueStatus issueStatus = new IssueStatus();
        issueStatus.setStatus("CREATED");
        issueStatus.setIssue(issue);
        issueStatus.setCreatedAt(Instant.now().toEpochMilli());
        this.issueStatusRepository.save(issueStatus);
        return issue;
    }

    @Transactional
    public Issue updateIssueStatus(Issue issue, IssueStates status) {
        // once the issue status moves to CLOSED, reduce the priority count
        if (status.toString().equals("CLOSED")) {
            this.priorityRepository.decreaseCountByDeviceId(issue.getDeviceId());
        }
        IssueStatus issueStatus = new IssueStatus();
        issueStatus.setStatus(status.toString());
        issueStatus.setIssue(issue);
        issueStatus.setCreatedAt(Instant.now().toEpochMilli());
        this.issueStatusRepository.save(issueStatus);
        return issue;
    }

    @Transactional
    public Issue updateAssignedTo(
            Long id,
            IssueModel issueModel,
            Integer accountId,
            CurrentPrincipal currentPrincipal
    ) {
        IssueStates issueState = IssueStates.valueOf(issueModel.getIssueState().toUpperCase());
        System.out.println("Account is: " + accountId);
        if (!this.checkIfIssueInAccount(id, accountId)) {
            throw new ResourceNotFoundException("Invalid Issue And Account");
        }
        Issue issue = this.getIssueDetails(id);
        User user = this.userService.getUserById(issueModel.getAssignedTo()).orElse(null);
        if (Objects.isNull(user)) {
            throw new ResourceNotFoundException("Invalid User Assignment");
        }
        List<IssueStatus> statuses = issue.getIssueStatuses();
        if (!this.isValidTransition(IssueStates.valueOf(statuses.get(statuses.size() - 1).getStatus()), issueState)) {
            throw new IllegalArgumentException("Invalid state to update");
        }
        this.updateIssueStatus(issue, issueState);
        issue.setAssignedTo(user);
        issue = this.issueRepository.save(issue);
        String message = "An issue has been assigned to you, kindly check!";
        String fromEmail = "kashyapamlesh@gmail.com";
        String toEmail = "kashyapamlesh@gmail.com";
        this.jobScheduler.enqueue(() -> this.webSocketBroadcasterService.sendMessageToSubscriber(user.getEmail(), message));
        this.jobScheduler.enqueue(() -> this.gmailNotificationService.sendEmail(fromEmail, toEmail));
        return issue;
    }

    @Transactional
    public List<SortedIssuesDTO> getTopIssues(Account account) {
        return this.issueRepository.getSortedIssues(account.getId());
    }

    public boolean isValidTransition(IssueStates lastState, IssueStates curState) {
        Collection<Transition<IssueStates, IssueEvents>> transitions = this.stateMachineFactory.getStateMachine().getTransitions();
        return transitions.stream().anyMatch(transition ->
                transition.getSource().getId().equals(lastState)
                        && transition.getTarget().getId().equals(curState)
        );
    }
}
