package com.msme.creditsystem.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "applications")
public class Application {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    @Column(nullable = false)
    private String legalName;

    @Column(nullable = false)
    private String registrationId;

    @Column(nullable = false)
    private String industry;

    @Column(nullable = false)
    private LocalDate incorporationDate;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal annualRevenue;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private ApplicationStatus status;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private CurrentStep currentStep;

    @Column(nullable = false)
    private LocalDateTime submittedAt;

    @Column(nullable = false)
    private Integer psychometricTimeTakenSeconds = 0;

    private String psychometricDevice;

    @Column(nullable = false)
    private Integer financialScore = 0;

    @Column(nullable = false)
    private Integer psychometricScore = 0;

    @Column(nullable = false)
    private Integer alternativeDataScore = 0;

    @Column(nullable = false)
    private Integer totalScore = 0;

    @Column(nullable = false)
    private String riskGrade = "PENDING";

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal offeredAmount = BigDecimal.ZERO;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal interestRate = BigDecimal.ZERO;

    @Column(nullable = false)
    private Integer tenureMonths = 0;

    private LocalDate repaymentStart;

    @OneToMany(mappedBy = "application", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PsychometricAnswer> psychometricAnswers = new ArrayList<>();

    @OneToMany(mappedBy = "application", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<FinancialTransaction> transactions = new ArrayList<>();

    public Application() {
    }

    @PrePersist
    public void prePersist() {
        if (id == null) {
            id = UUID.randomUUID().toString();
        }
        if (submittedAt == null) {
            submittedAt = LocalDateTime.now();
        }
        if (status == null) {
            status = ApplicationStatus.DRAFT;
        }
        if (currentStep == null) {
            currentStep = CurrentStep.PSYCHOMETRIC;
        }
    }

    public void addPsychometricAnswer(PsychometricAnswer answer) {
        psychometricAnswers.add(answer);
        answer.setApplication(this);
    }

    public void clearPsychometricAnswers() {
        psychometricAnswers.forEach(answer -> answer.setApplication(null));
        psychometricAnswers.clear();
    }

    public void addTransaction(FinancialTransaction transaction) {
        transactions.add(transaction);
        transaction.setApplication(this);
    }

    public void clearTransactions() {
        transactions.forEach(transaction -> transaction.setApplication(null));
        transactions.clear();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public User getOwner() {
        return owner;
    }

    public void setOwner(User owner) {
        this.owner = owner;
    }

    public String getLegalName() {
        return legalName;
    }

    public void setLegalName(String legalName) {
        this.legalName = legalName;
    }

    public String getRegistrationId() {
        return registrationId;
    }

    public void setRegistrationId(String registrationId) {
        this.registrationId = registrationId;
    }

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public LocalDate getIncorporationDate() {
        return incorporationDate;
    }

    public void setIncorporationDate(LocalDate incorporationDate) {
        this.incorporationDate = incorporationDate;
    }

    public BigDecimal getAnnualRevenue() {
        return annualRevenue;
    }

    public void setAnnualRevenue(BigDecimal annualRevenue) {
        this.annualRevenue = annualRevenue;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }

    public CurrentStep getCurrentStep() {
        return currentStep;
    }

    public void setCurrentStep(CurrentStep currentStep) {
        this.currentStep = currentStep;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public Integer getPsychometricTimeTakenSeconds() {
        return psychometricTimeTakenSeconds;
    }

    public void setPsychometricTimeTakenSeconds(Integer psychometricTimeTakenSeconds) {
        this.psychometricTimeTakenSeconds = psychometricTimeTakenSeconds;
    }

    public String getPsychometricDevice() {
        return psychometricDevice;
    }

    public void setPsychometricDevice(String psychometricDevice) {
        this.psychometricDevice = psychometricDevice;
    }

    public Integer getFinancialScore() {
        return financialScore;
    }

    public void setFinancialScore(Integer financialScore) {
        this.financialScore = financialScore;
    }

    public Integer getPsychometricScore() {
        return psychometricScore;
    }

    public void setPsychometricScore(Integer psychometricScore) {
        this.psychometricScore = psychometricScore;
    }

    public Integer getAlternativeDataScore() {
        return alternativeDataScore;
    }

    public void setAlternativeDataScore(Integer alternativeDataScore) {
        this.alternativeDataScore = alternativeDataScore;
    }

    public Integer getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(Integer totalScore) {
        this.totalScore = totalScore;
    }

    public String getRiskGrade() {
        return riskGrade;
    }

    public void setRiskGrade(String riskGrade) {
        this.riskGrade = riskGrade;
    }

    public BigDecimal getOfferedAmount() {
        return offeredAmount;
    }

    public void setOfferedAmount(BigDecimal offeredAmount) {
        this.offeredAmount = offeredAmount;
    }

    public BigDecimal getInterestRate() {
        return interestRate;
    }

    public void setInterestRate(BigDecimal interestRate) {
        this.interestRate = interestRate;
    }

    public Integer getTenureMonths() {
        return tenureMonths;
    }

    public void setTenureMonths(Integer tenureMonths) {
        this.tenureMonths = tenureMonths;
    }

    public LocalDate getRepaymentStart() {
        return repaymentStart;
    }

    public void setRepaymentStart(LocalDate repaymentStart) {
        this.repaymentStart = repaymentStart;
    }

    public List<PsychometricAnswer> getPsychometricAnswers() {
        return psychometricAnswers;
    }

    public void setPsychometricAnswers(List<PsychometricAnswer> psychometricAnswers) {
        this.psychometricAnswers = psychometricAnswers;
    }

    public List<FinancialTransaction> getTransactions() {
        return transactions;
    }

    public void setTransactions(List<FinancialTransaction> transactions) {
        this.transactions = transactions;
    }
}
