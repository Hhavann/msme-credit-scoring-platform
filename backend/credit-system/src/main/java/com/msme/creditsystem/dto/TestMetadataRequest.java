package com.msme.creditsystem.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record TestMetadataRequest(
    @Min(0) int timeTakenSeconds,
    @NotBlank String userDevice
) {
}
