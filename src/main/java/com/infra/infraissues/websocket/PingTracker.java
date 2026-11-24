package com.infra.infraissues.websocket;

import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

@Component
public class PingTracker {
    private static final Duration PONG_TIMEOUT = Duration.ofSeconds(45);

    private final ConcurrentMap<PingKey, PendingPing> pending = new ConcurrentHashMap<>();
    private final WebSocketSessionRegistry webSocketSessionRegistry;

    public PingTracker(WebSocketSessionRegistry webSocketSessionRegistry) {
        this.webSocketSessionRegistry = webSocketSessionRegistry;
    }


    public void expectPong(
            String sessionId,
            String username,
            String pingId,
            Instant sentAt
    ) {
        pending.put(
                new PingKey(sessionId, pingId),
                new PendingPing(username, sentAt)
        );
    }

    public void recordPong(
            String sessionId,
            String username,
            String pingId,
            Instant receivedAt
    ) {
        PingKey key = new PingKey(sessionId, pingId);
        PendingPing ping = pending.get(key);

        // Ignore unknown, expired, or mismatched-session replies.
        if (ping == null || !ping.username().equals(username)) {
            return;
        }

        if (pending.remove(key, ping)) {
            long rttMillis = Duration.between(ping.sentAt(), receivedAt).toMillis();
            System.out.printf("Pong received: user=%s session=%s rttMs=%d%n",
                    username, sessionId, rttMillis);
            if (rttMillis > 45000) {
                System.out.println("Removing due to expiry: " + sessionId);
                this.webSocketSessionRegistry.remove(sessionId);
            }
        }
    }

    public void expireTimedOutPings(Instant now) {
        pending.forEach((key, ping) -> {
            System.out.println(ping.sentAt() + ", now: " + now + ", timeout: " + PONG_TIMEOUT + ", compare " +
                    Duration.between(ping.sentAt(), now).compareTo(PONG_TIMEOUT));
            if (Duration.between(ping.sentAt(), now).compareTo(PONG_TIMEOUT) > 0
                    && pending.remove(key, ping)) {
                System.out.printf("Pong timeout: user=%s session=%s%n",
                        ping.username(), key.sessionId());
            }
        });
    }

    private record PingKey(
            String sessionId,
            String pingId
    ) {}

    private record PendingPing(
            String username,
            Instant sentAt
    ) {}
}