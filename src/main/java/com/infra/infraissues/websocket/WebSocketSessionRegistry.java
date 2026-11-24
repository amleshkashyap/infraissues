package com.infra.infraissues.websocket;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;

import java.io.IOException;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class WebSocketSessionRegistry {
    private final Map<String, WebSocketSession> sessions = new ConcurrentHashMap<>();
    private final Set<String> authenticated = ConcurrentHashMap.newKeySet();

    public void add(WebSocketSession session) {
        sessions.put(session.getId(), session);
    }

    public void remove(String id) {
        sessions.remove(id);
        authenticated.remove(id);
    }

    // Call only after your CONNECT JWT validation succeeds.
    public void markAuthenticated(String id) {
        authenticated.add(id);
    }

    public Set<String> authenticatedSessionIds() {
        return Set.copyOf(authenticated);
    }

    public void closeAsUnresponsive(String id) {
        WebSocketSession session = sessions.get(id);
        if (session != null && session.isOpen()) {
            try {
                session.close(new CloseStatus(4001, "Client missed pong"));
            } catch (IOException ignored) {
                // The transport may already have closed.
            }
        }
    }
}