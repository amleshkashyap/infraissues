package com.infra.infraissues.configs;

import com.infra.infraissues.models.IssueEvents;
import com.infra.infraissues.models.IssueStates;
import org.springframework.context.annotation.Configuration;
import org.springframework.statemachine.config.EnableStateMachine;
import org.springframework.statemachine.config.EnableStateMachineFactory;
import org.springframework.statemachine.config.EnumStateMachineConfigurerAdapter;
import org.springframework.statemachine.config.builders.StateMachineStateConfigurer;
import org.springframework.statemachine.config.builders.StateMachineTransitionConfigurer;

import java.util.EnumSet;

@Configuration
@EnableStateMachineFactory
public class ActionStateMachineConfig extends EnumStateMachineConfigurerAdapter<IssueStates, IssueEvents> {
    @Override
    public void configure(StateMachineStateConfigurer<IssueStates, IssueEvents> states) throws Exception {
        states.withStates()
                .initial(IssueStates.CREATED)
                .end(IssueStates.CLOSED)
                .states(EnumSet.allOf(IssueStates.class));
    }

    @Override
    public void configure(StateMachineTransitionConfigurer<IssueStates, IssueEvents> transitions) throws Exception {
        transitions
                .withExternal().source(IssueStates.CREATED).target(IssueStates.ASSIGNED).event(IssueEvents.MANUAL_ASSIGN)
                .and()
                .withExternal().source(IssueStates.CREATED).target(IssueStates.ASSIGNED).event(IssueEvents.AUTO_ASSIGN)
                .and()
                .withExternal().source(IssueStates.ASSIGNED).target(IssueStates.PROCESSING).event(IssueEvents.ACCEPT)
                .and()
                .withExternal().source(IssueStates.ASSIGNED).target(IssueStates.CREATED).event(IssueEvents.REJECT)
                .and()
                .withExternal().source(IssueStates.PROCESSING).target(IssueStates.CREATED).event(IssueEvents.MANUAL_REASSIGN)
                .and()
                .withExternal().source(IssueStates.PROCESSING).target(IssueStates.DONE).event(IssueEvents.COMPLETED)
                .and()
                .withExternal().source(IssueStates.DONE).target(IssueStates.CLOSED).event(IssueEvents.ACK)
                .and()
                .withExternal().source(IssueStates.DONE).target(IssueStates.HOLD).event(IssueEvents.NACK)
                .and()
                .withExternal().source(IssueStates.HOLD).target(IssueStates.DONE).event(IssueEvents.MANUAL_UPDATE)
                .and()
                .withExternal().source(IssueStates.HOLD).target(IssueStates.PROCESSING).event(IssueEvents.MANUAL_UPDATE);
    }
}
