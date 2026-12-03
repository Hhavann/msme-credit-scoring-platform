package com.msme.creditsystem.service;

import org.springframework.stereotype.Service;
import com.msme.creditsystem.entity.Application;
import com.msme.creditsystem.repository.ApplicationRepository;

import java.time.LocalDateTime;

@Service
public class ApplicationService {

    private final ApplicationRepository repository;

    public ApplicationService(ApplicationRepository repository) {
        this.repository = repository;
    }

    public Application createApplication(Application application) {

        application.setSubmittedAt(LocalDateTime.now());

        return repository.save(application);
    }
}