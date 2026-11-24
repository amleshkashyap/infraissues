package com.infra.infraissues.websocket;

import com.infra.infraissues.models.CurrentPrincipal;
import com.infra.infraissues.services.CustomUserDetailsService;
import com.infra.infraissues.services.SecurityService;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;


@Component
public class JwtStompAuthInterceptor implements ChannelInterceptor {
    private final SecurityService securityService;
    private final CustomUserDetailsService userDetailsService;

    public JwtStompAuthInterceptor(
            SecurityService securityService,
            CustomUserDetailsService userDetailsService
    ) {
        this.securityService = securityService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor =
                MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);

        if (accessor == null || accessor.getCommand() == null) {
            return message;
        }

        StompCommand command = accessor.getCommand();

        if (command == StompCommand.DISCONNECT) {
            return message;
        }

        if (command == StompCommand.CONNECT) {
            String authorization = accessor.getFirstNativeHeader("Authorization");

            if (authorization == null || !authorization.startsWith("Bearer ")) {
                throw new BadCredentialsException("Missing Bearer token");
            }

            String token = authorization.substring(7);
            String username = this.securityService.extractUsername(token);
            CurrentPrincipal currentPrincipal = this.userDetailsService.loadUserByUsername(username);
            Authentication authentication = UsernamePasswordAuthenticationToken.authenticated(
                    currentPrincipal.getEmail(),
                    null,
                    currentPrincipal.getAuthorities()
            );
            accessor.setUser(authentication);
        } else if (accessor.getUser() == null) {
            throw new BadCredentialsException("WebSocket connection is not authenticated");
        }

        return message;
    }
}