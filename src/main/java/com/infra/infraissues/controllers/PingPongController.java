package com.infra.infraissues.controllers;

import com.infra.infraissues.websocket.PingTracker;
import com.infra.infraissues.websocket.WebSocketSessionRegistry;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.time.Instant;

@Controller
public class PingPongController {
    private final PingTracker pingTracker;

    public PingPongController(
            PingTracker pingTracker
    ) {
        this.pingTracker = pingTracker;
    }

    @MessageMapping("/pong")
    public void receivePong(
            @Payload PongMessage pong,
            Principal principal,
            @Header(SimpMessageHeaderAccessor.SESSION_ID_HEADER) String sessionId) {
        pingTracker.recordPong(
                sessionId,
                principal.getName(),
                pong.pingId(),
                Instant.now()
        );
    }

    public record PongMessage(String pingId) {}
}