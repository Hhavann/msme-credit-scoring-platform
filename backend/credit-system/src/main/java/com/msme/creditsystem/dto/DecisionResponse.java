package com.msme.creditsystem.dto;

public record DecisionResponse(
    String status,
    String grade,
    LoanTermsResponse loanTerms
) {
}
