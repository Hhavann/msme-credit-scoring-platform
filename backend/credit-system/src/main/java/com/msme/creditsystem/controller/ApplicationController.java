package com.msme.creditsystem.controller;

import org.springframework.web.bind.annotation.*;
import com.msme.creditsystem.entity.Application;
import com.msme.creditsystem.service.ApplicationService;

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }

    @PostMapping("/submit")
    public Application submitApplication(@RequestBody Application application) {
        return service.createApplication(application);
    }
}