package com.msme.creditsystem.dto;

import java.util.List;

public record AdminApplicationsResponse(
    List<AdminApplicationResponse> applications
) {
}
