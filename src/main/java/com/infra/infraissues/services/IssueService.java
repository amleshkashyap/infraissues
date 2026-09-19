package com.infra.infraissues.services;

import com.infra.infraissues.repositories.IssueRepository;
import com.infra.infraissues.repositories.IssueStatusRepository;
import com.infra.infraissues.repositories.PriorityRepository;
import org.springframework.stereotype.Service;

@Service
public class IssueService {
    private final IssueRepository issueRepository;
    private final IssueStatusRepository issueStatusRepository;
    private final PriorityRepository priorityRepository;

    public IssueService(
            IssueRepository issueRepository,
            IssueStatusRepository issueStatusRepository,
            PriorityRepository priorityRepository
    ) {
        this.issueRepository = issueRepository;
        this.issueStatusRepository = issueStatusRepository;
        this.priorityRepository = priorityRepository;
    }

    public void createIssue() {

    }

    public void updateIssueStatus() {

    }

    public void getTopIssues() {

    }
}
