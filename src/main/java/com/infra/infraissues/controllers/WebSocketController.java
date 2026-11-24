package com.infra.infraissues.controllers;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.Map;

@Controller
public class WebSocketController {
    private final SimpMessagingTemplate messagingTemplate;

    public WebSocketController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/ready")
    public void ready(Principal principal) {
        messagingTemplate.convertAndSendToUser(
                principal.getName(),
                "/queue/notifications",
                Map.of("type", "AUTHENTICATED", "message", "JWT accepted")
        );
    }
}