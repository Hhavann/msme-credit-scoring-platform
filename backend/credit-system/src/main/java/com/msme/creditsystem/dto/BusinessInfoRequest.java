package com.msme.creditsystem.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public record BusinessInfoRequest(
    @NotBlank String legalName,
    @NotBlank String registrationId,
    @NotBlank String industry,
    @NotNull LocalDate incorporationDate,
    @NotNull @DecimalMin("0.0") BigDecimal annualRevenue
) {
}
