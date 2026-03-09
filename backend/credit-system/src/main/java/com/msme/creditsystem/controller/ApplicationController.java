package com.msme.creditsystem.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.msme.creditsystem.entity.Application;
import com.msme.creditsystem.service.ApplicationService;

@RestController
@RequestMapping("/api/v1/applications")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }

    @PostMapping
    public Map<String, Object> createApplication(@RequestBody Map<String, String> request) {

        UUID ownerId = UUID.fromString(request.get("ownerId"));

        Application app = service.createApplication(ownerId);

        Map<String, Object> response = new HashMap<>();

        response.put("success", true);
        response.put("applicationId", app.getApplicationId());
        response.put("status", app.getStatus());
        response.put("nextStep", "PSYCHOMETRIC_TEST");

        return response;
    }
}