package com.msme.creditsystem.dto;

import java.math.BigDecimal;

public record LoanTermsResponse(
    BigDecimal offeredAmount,
    BigDecimal interestRate,
    int tenureMonths,
    String repaymentStart
) {
}
