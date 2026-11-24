package com.infra.infraissues.services;

import org.springframework.messaging.simp.user.SimpUserRegistry;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WebSocketSubscriberService {
    private final SimpUserRegistry userRegistry;

    public WebSocketSubscriberService(SimpUserRegistry userRegistry) {
        this.userRegistry = userRegistry;
    }

    public List<Subscriber> getSubscribers(String destination) {
        return userRegistry.getUsers().stream()
                .flatMap(user -> user.getSessions().stream()
                        .flatMap(session -> session.getSubscriptions().stream()
                                .filter(subscription ->
                                        destination.equals(subscription.getDestination()))
                                .map(subscription -> new Subscriber(
                                        user.getName(),
                                        session.getId(),
                                        subscription.getId(),
                                        subscription.getDestination()
                                ))))
                .toList();
    }

    public record Subscriber(
            String principalName,
            String sessionId,
            String subscriptionId,
            String destination
    ) {}
}