package com.infra.infraissues.services;

import com.infra.infraissues.controllers.dto.SortedIssuesDTO;
import com.infra.infraissues.models.IssueEvents;
import com.infra.infraissues.models.IssueStates;
import com.infra.infraissues.repositories.IssueRepository;
import com.infra.infraissues.repositories.IssueStatusRepository;
import com.infra.infraissues.repositories.PriorityRepository;
import jakarta.transaction.Transactional;
import org.springframework.statemachine.config.StateMachineFactory;
import org.springframework.statemachine.transition.Transition;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.List;

@Service
public class IssueService {
    private final IssueRepository issueRepository;
    private final IssueStatusRepository issueStatusRepository;
    private final PriorityRepository priorityRepository;
    private final StateMachineFactory<IssueStates, IssueEvents> stateMachineFactory;

    public IssueService(
            IssueRepository issueRepository,
            IssueStatusRepository issueStatusRepository,
            PriorityRepository priorityRepository,
            StateMachineFactory<IssueStates, IssueEvents> stateMachineFactory
    ) {
        this.issueRepository = issueRepository;
        this.issueStatusRepository = issueStatusRepository;
        this.priorityRepository = priorityRepository;
        this.stateMachineFactory = stateMachineFactory;
    }

    @Transactional
    public void createIssue() {
        // update the priority count for the device associated with the issue
    }

    @Transactional
    public void updateIssueStatus() {
        // once the issue status moves to CLOSED, reduce the priority count
    }

    @Transactional
    public List<SortedIssuesDTO> getTopIssues() {
        return this.issueRepository.getSortedIssues();
    }

    public boolean isValidTransition(IssueStates lastState, IssueStates curState) {
        Collection<Transition<IssueStates, IssueEvents>> transitions = this.stateMachineFactory.getStateMachine().getTransitions();
        return transitions.stream().anyMatch(transition ->
                transition.getSource().getId().equals(lastState)
                        && transition.getTarget().getId().equals(curState)
        );
    }
}
