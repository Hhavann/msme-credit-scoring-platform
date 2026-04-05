package com.msme.creditsystem.dto;

public record ApplicationResultResponse(
    String applicationId,
    ScoreResponse score,
    DecisionResponse decision,
    VisualsResponse visuals
) {
}
