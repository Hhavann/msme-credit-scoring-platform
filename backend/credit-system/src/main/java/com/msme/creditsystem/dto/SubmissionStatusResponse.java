package com.msme.creditsystem.dto;

public record SubmissionStatusResponse(
    String status,
    String applicationId,
    String currentStep,
    String message
) {
}
