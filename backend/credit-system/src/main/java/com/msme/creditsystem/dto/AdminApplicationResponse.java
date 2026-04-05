package com.msme.creditsystem.dto;

public record AdminApplicationResponse(
    String appId,
    String businessName,
    int score,
    String status,
    String submittedAt
) {
}
