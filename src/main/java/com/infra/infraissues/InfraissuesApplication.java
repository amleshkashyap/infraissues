package com.infra.infraissues;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class InfraissuesApplication {

    public static void main(String[] args) {
        SpringApplication.run(InfraissuesApplication.class, args);
    }

}
