package com.msme.creditsystem.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record TransactionSubmissionRequest(
    @NotBlank String applicationId,
    @NotBlank String dataSource,
    @Valid @NotEmpty List<TransactionRequest> transactions
) {
}
