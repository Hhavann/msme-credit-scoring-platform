package com.msme.creditsystem.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
    @NotBlank String txId,
    @NotNull LocalDate date,
    @NotNull @DecimalMin("0.0") BigDecimal amount,
    @NotBlank String type,
    @NotBlank String category
) {
}
