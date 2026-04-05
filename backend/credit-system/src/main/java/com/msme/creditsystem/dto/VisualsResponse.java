package com.msme.creditsystem.dto;

import java.util.List;

public record VisualsResponse(
    List<CashFlowPointResponse> cashFlowChart
) {
}
