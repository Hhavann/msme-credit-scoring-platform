package com.msme.creditsystem.dto;

public record AuthResponse(
    boolean success,
    String ownerId,
    String token,
    String message,
    UserContextResponse userContext
) {
}
