package com.msme.creditsystem.dto;

public record ScoreResponse(
    int total,
    int maxPossible,
    ScoreBreakdownResponse breakdown
) {
}
