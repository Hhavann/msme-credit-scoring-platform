package com.msme.creditsystem.controller;

import com.msme.creditsystem.dto.*;
import com.msme.creditsystem.service.ApplicationService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/applications")
    public CreateApplicationResponse createApplication(@Valid @RequestBody CreateApplicationRequest request) {
        return applicationService.createApplication(request);
    }

    @PostMapping("/applications/{applicationId}/psychometric")
    public SubmissionStatusResponse submitPsychometric(
        @PathVariable String applicationId,
        @Valid @RequestBody PsychometricSubmissionRequest request
    ) {
        return applicationService.submitPsychometric(applicationId, request);
    }

    @PostMapping("/applications/{applicationId}/transactions")
    public SubmissionStatusResponse submitTransactions(
        @PathVariable String applicationId,
        @Valid @RequestBody TransactionSubmissionRequest request
    ) {
        return applicationService.submitTransactions(applicationId, request);
    }

    @GetMapping("/applications/{applicationId}/result")
    public ApplicationResultResponse getResult(@PathVariable String applicationId) {
        return applicationService.getApplicationResult(applicationId);
    }

    @GetMapping("/admin/applications")
    public AdminApplicationsResponse getAllApplications() {
        return applicationService.getAllApplications();
    }
}
