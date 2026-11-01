package com.infra.infraissues.services;

import com.infra.infraissues.controllers.dto.SortedIssuesDTO;
import com.infra.infraissues.controllers.models.IssueModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.*;
import com.infra.infraissues.repositories.*;
import jakarta.transaction.Transactional;
import org.springframework.statemachine.config.StateMachineFactory;
import org.springframework.statemachine.transition.Transition;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.Objects;

@Service
public class IssueService {
    private final IssueRepository issueRepository;
    private final IssueStatusRepository issueStatusRepository;
    private final PriorityRepository priorityRepository;
    private final UserRepository userRepository;
    private final DeviceRepository deviceRepository;
    private final StateMachineFactory<IssueStates, IssueEvents> stateMachineFactory;

    public IssueService(
            IssueRepository issueRepository,
            IssueStatusRepository issueStatusRepository,
            PriorityRepository priorityRepository,
            UserRepository userRepository,
            DeviceRepository deviceRepository,
            StateMachineFactory<IssueStates, IssueEvents> stateMachineFactory
    ) {
        this.issueRepository = issueRepository;
        this.issueStatusRepository = issueStatusRepository;
        this.priorityRepository = priorityRepository;
        this.userRepository = userRepository;
        this.deviceRepository = deviceRepository;
        this.stateMachineFactory = stateMachineFactory;
    }

    public Issue getIssueById(Long id, Account account) {
        if (!this.checkIfIssueInAccount(id, account.getId())) {
            throw new RuntimeException("Invalid AccountID");
        }
        return this.issueRepository.findById(id).orElse(null);
    }

    public boolean checkIfIssueInAccount(Long id, Integer accountId) {
        return (this.issueRepository.checkIfIssueInAccount(id, accountId) >= 0);
    }

    @Transactional
    public Issue createIssue(IssueModel issueModel, Account account) {
        if (this.deviceRepository.checkIfDeviceInAccount(issueModel.getDeviceId(), account.getId()) == 0) {
            throw new RuntimeException("Invalid Device ID Provided");
        }
        this.priorityRepository.upsertCounterByDeviceId(issueModel.getDeviceId());
        Issue issue = new Issue();
        issue.setCreatedBy(this.userRepository.getReferenceById(issueModel.getUserId()));
        issue.setDetails(issueModel.getDetails());
        issue.setHeading(issueModel.getHeading());
        issue.setDevice(this.deviceRepository.getReferenceById(issueModel.getDeviceId()));
        issue.setCreatedAt(Instant.now().toEpochMilli());
        issue = this.issueRepository.save(issue);
        IssueStatus issueStatus = new IssueStatus();
        issueStatus.setStatus("CREATED");
        issueStatus.setIssue(issue);
        issueStatus.setCreatedAt(Instant.now().toEpochMilli());
        this.issueStatusRepository.save(issueStatus);
        return issue;
    }

    @Transactional
    public Issue updateIssueStatus(Issue issue, Account account, IssueStates status) {
        // once the issue status moves to CLOSED, reduce the priority count
        if (status.toString().equals("CLOSED")) {
            this.priorityRepository.decreaseCounterByDeviceId(issue.getDeviceId());
        }
        IssueStatus issueStatus = new IssueStatus();
        issueStatus.setStatus(status.toString());
        issueStatus.setIssue(issue);
        issueStatus.setCreatedAt(Instant.now().toEpochMilli());
        this.issueStatusRepository.save(issueStatus);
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
