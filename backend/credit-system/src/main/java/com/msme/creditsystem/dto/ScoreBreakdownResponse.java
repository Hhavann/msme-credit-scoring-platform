package com.msme.creditsystem.dto;

public record ScoreBreakdownResponse(
    int financials,
    int psychometric,
    int alternativeData
) {
}
