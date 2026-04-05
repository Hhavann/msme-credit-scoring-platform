package com.msme.creditsystem.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateApplicationRequest(
    @NotBlank String ownerId,
    @Valid @NotNull BusinessInfoRequest businessInfo
) {
}
