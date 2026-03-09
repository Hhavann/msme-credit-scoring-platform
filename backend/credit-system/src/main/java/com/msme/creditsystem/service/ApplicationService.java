package com.msme.creditsystem.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.msme.creditsystem.entity.Application;
import com.msme.creditsystem.repository.ApplicationRepository;

@Service
public class ApplicationService {

    private final ApplicationRepository repository;

    public ApplicationService(ApplicationRepository repository) {
        this.repository = repository;
    }

    public Application createApplication(UUID ownerId) {

        Application app = new Application();

        app.setApplicationId(UUID.randomUUID());
        app.setOwnerId(ownerId);
        app.setStatus("DRAFT");
        app.setSubmittedAt(LocalDateTime.now());

        return repository.save(app);
    }
}