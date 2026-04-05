package com.msme.creditsystem.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record PsychometricSubmissionRequest(
    @NotBlank String applicationId,
    @Valid @NotNull TestMetadataRequest testMetadata,
    @Valid @NotEmpty List<PsychometricAnswerRequest> answers
) {
}
