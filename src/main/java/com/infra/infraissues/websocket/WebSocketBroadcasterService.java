package com.infra.infraissues.websocket;

import com.infra.infraissues.models.User;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.user.SimpSession;
import org.springframework.messaging.simp.user.SimpUser;
import org.springframework.messaging.simp.user.SimpUserRegistry;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.*;

@Component
public class WebSocketBroadcasterService {
    private static final String PING_TOPIC = "/topic/ping";
    private static final String NOTIFICATION_TOPIC = "/topic/";

    private final SimpMessagingTemplate messagingTemplate;
    private final SimpUserRegistry userRegistry;
    private final PingTracker pingTracker;

    public WebSocketBroadcasterService(
            SimpMessagingTemplate messagingTemplate,
            SimpUserRegistry userRegistry,
            PingTracker pingTracker) {
        this.messagingTemplate = messagingTemplate;
        this.userRegistry = userRegistry;
        this.pingTracker = pingTracker;
    }

    @Scheduled(cron = "*/10 * * * * *")
    public void sendPing() {
        Instant now = Instant.now();
        String pingId = UUID.randomUUID().toString();
        Set<String> subscribedSessionIds = new HashSet<>();

        for (SimpUser user : userRegistry.getUsers()) {
            for (SimpSession session : user.getSessions()) {
                boolean subscribed = session.getSubscriptions().stream()
                        .anyMatch(subscription -> PING_TOPIC.equals(subscription.getDestination()));

                if (subscribed) {
                    subscribedSessionIds.add(session.getId());
                    pingTracker.expectPong(
                            session.getId(),
                            user.getName(),
                            pingId,
                            now
                    );
                }
            }
        }

        pingTracker.expireTimedOutPings(now);

        if (!subscribedSessionIds.isEmpty()) {
            messagingTemplate.convertAndSend(
                    PING_TOPIC,
                    new PingMessage(pingId, now.toEpochMilli())
            );
        }
    }

    public void sendMessageToSubscriber(String userName, String message) {
        Instant now = Instant.now();
        Set<String> subscribedSessionIds = new HashSet<>();

        for (SimpUser user : userRegistry.getUsers()) {
            if (!userName.equals(user.getName())) {
                continue;
            }
            for (SimpSession session : user.getSessions()) {
                boolean subscribed = session
                        .getSubscriptions()
                        .stream()
                        .anyMatch(subscription -> NOTIFICATION_TOPIC.equals(subscription.getDestination()));

                if (subscribed) {
                    subscribedSessionIds.add(session.getId());
                }
            }
        }

        if (!subscribedSessionIds.isEmpty()) {
            messagingTemplate.convertAndSend(
                    NOTIFICATION_TOPIC,
                    new ApplicationMessage(message, now.toEpochMilli())
            );
        }

        System.out.println("Successfully sent to " + subscribedSessionIds.size() + " subscribers.");
    }

    public record PingMessage(String pingId, long sentAtEpochMillis) {}
    public record ApplicationMessage(String message, long sentAtEpochMillis) {}
}