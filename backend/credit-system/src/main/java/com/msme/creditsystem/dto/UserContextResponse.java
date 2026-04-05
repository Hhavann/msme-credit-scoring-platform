package com.msme.creditsystem.dto;

public record UserContextResponse(
    boolean hasActiveApplication,
    String lastApplicationId,
    String currentStep
) {
}
