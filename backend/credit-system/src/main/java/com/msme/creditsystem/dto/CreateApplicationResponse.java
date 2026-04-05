package com.msme.creditsystem.dto;

public record CreateApplicationResponse(
    String applicationId,
    String ownerId,
    String status,
    String currentStep,
    BusinessInfoResponse businessInfo
) {
}
