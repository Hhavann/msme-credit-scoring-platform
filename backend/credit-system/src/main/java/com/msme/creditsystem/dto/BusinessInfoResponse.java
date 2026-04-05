package com.msme.creditsystem.dto;

import java.math.BigDecimal;

public record BusinessInfoResponse(
    String legalName,
    String registrationId,
    String industry,
    String incorporationDate,
    BigDecimal annualRevenue
) {
}
