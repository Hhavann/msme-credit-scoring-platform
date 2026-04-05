package com.msme.creditsystem.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record PsychometricAnswerRequest(
    @JsonProperty("qId") @NotBlank String questionId,
    @JsonProperty("val") @Min(1) @Max(5) int value
) {
}
