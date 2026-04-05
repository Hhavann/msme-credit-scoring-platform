package com.msme.creditsystem.config;

import com.msme.creditsystem.dto.LoginRequest;
import com.msme.creditsystem.dto.RegisterRequest;
import com.msme.creditsystem.service.ApplicationService;
import com.msme.creditsystem.service.AuthService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SeedDataConfig {

    @Bean
    CommandLineRunner seedDemoData(AuthService authService, ApplicationService applicationService) {
        return args -> {
            try {
                authService.register(new RegisterRequest("Demo Founder", "demo@kreditkaro.in", "password123", "Founder"));
            } catch (Exception ignored) {
                // Demo user already exists.
            }
            applicationService.seedDemoApplication(authService.getUserById(
                authService.login(new LoginRequest("demo@kreditkaro.in", "password123")).ownerId()
            ));
        };
    }
}
