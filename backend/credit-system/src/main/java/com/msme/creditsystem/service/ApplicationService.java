package com.msme.creditsystem.service;

import com.msme.creditsystem.dto.*;
import com.msme.creditsystem.entity.*;
import com.msme.creditsystem.repository.ApplicationRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;

@Service
@Transactional
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final AuthService authService;

    public ApplicationService(ApplicationRepository applicationRepository, AuthService authService) {
        this.applicationRepository = applicationRepository;
        this.authService = authService;
    }

    public CreateApplicationResponse createApplication(CreateApplicationRequest request) {
        User owner = authService.getUserById(request.ownerId());

        Application application = new Application();
        application.setOwner(owner);
        application.setLegalName(request.businessInfo().legalName().trim());
        application.setRegistrationId(request.businessInfo().registrationId().trim());
        application.setIndustry(request.businessInfo().industry().trim());
        application.setIncorporationDate(request.businessInfo().incorporationDate());
        application.setAnnualRevenue(request.businessInfo().annualRevenue());
        application.setStatus(ApplicationStatus.DRAFT);
        application.setCurrentStep(CurrentStep.PSYCHOMETRIC);
        application.setFinancialScore(calculateFinancialScore(application));
        applicationRepository.save(application);

        return new CreateApplicationResponse(
            application.getId(),
            owner.getId(),
            application.getStatus().name(),
            application.getCurrentStep().name(),
            new BusinessInfoResponse(
                application.getLegalName(),
                application.getRegistrationId(),
                application.getIndustry(),
                application.getIncorporationDate().toString(),
                application.getAnnualRevenue()
            )
        );
    }

    public SubmissionStatusResponse submitPsychometric(String applicationId, PsychometricSubmissionRequest request) {
        Application application = getApplication(applicationId);
        application.clearPsychometricAnswers();
        request.answers().forEach(answerRequest -> {
            PsychometricAnswer answer = new PsychometricAnswer();
            answer.setQuestionId(answerRequest.questionId());
            answer.setValue(answerRequest.value());
            application.addPsychometricAnswer(answer);
        });

        application.setPsychometricTimeTakenSeconds(request.testMetadata().timeTakenSeconds());
        application.setPsychometricDevice(request.testMetadata().userDevice());
        application.setPsychometricScore(calculatePsychometricScore(request.answers()));
        application.setStatus(ApplicationStatus.PSYCHOMETRIC_COMPLETED);
        application.setCurrentStep(CurrentStep.TRANSACTION_UPLOAD);
        applicationRepository.save(application);

        return new SubmissionStatusResponse("success", application.getId(), application.getCurrentStep().name(), "Psychometric profile submitted.");
    }

    public SubmissionStatusResponse submitTransactions(String applicationId, TransactionSubmissionRequest request) {
        Application application = getApplication(applicationId);
        application.clearTransactions();
        request.transactions().forEach(transactionRequest -> {
            FinancialTransaction transaction = new FinancialTransaction();
            transaction.setTxId(transactionRequest.txId());
            transaction.setDate(transactionRequest.date());
            transaction.setAmount(transactionRequest.amount());
            transaction.setType(transactionRequest.type().toUpperCase(Locale.ENGLISH));
            transaction.setCategory(transactionRequest.category().trim());
            application.addTransaction(transaction);
        });

        finalizeScoring(application);
        application.setCurrentStep(CurrentStep.DASHBOARD);
        applicationRepository.save(application);

        return new SubmissionStatusResponse("success", application.getId(), application.getCurrentStep().name(), "Transactions uploaded and score generated.");
    }

    @Transactional(readOnly = true)
    public ApplicationResultResponse getApplicationResult(String applicationId) {
        Application application = getApplication(applicationId);
        return mapResult(application);
    }

    @Transactional(readOnly = true)
    public AdminApplicationsResponse getAllApplications() {
        List<AdminApplicationResponse> applications = applicationRepository.findAllByOrderBySubmittedAtDesc().stream()
            .map(application -> new AdminApplicationResponse(
                application.getId(),
                application.getLegalName(),
                application.getTotalScore(),
                application.getStatus().name(),
                application.getSubmittedAt().toString()
            ))
            .toList();

        return new AdminApplicationsResponse(applications);
    }

    @Transactional(readOnly = true)
    public Application getApplication(String applicationId) {
        return applicationRepository.findById(applicationId)
            .orElseThrow(() -> new EntityNotFoundException("Application not found."));
    }

    public void seedDemoApplication(User user) {
        if (applicationRepository.findTopByOwnerIdOrderBySubmittedAtDesc(user.getId()).isPresent()) {
            return;
        }

        Application application = new Application();
        application.setOwner(user);
        application.setLegalName("Aarohan Fabrication Works");
        application.setRegistrationId("UDYAM-DL-22-0099911");
        application.setIndustry("Manufacturing");
        application.setIncorporationDate(LocalDate.now().minusYears(6));
        application.setAnnualRevenue(new BigDecimal("3200000"));
        application.setFinancialScore(calculateFinancialScore(application));
        application.setPsychometricScore(182);
        application.setAlternativeDataScore(132);
        application.setTotalScore(734);
        application.setRiskGrade("B+");
        application.setStatus(ApplicationStatus.APPROVED);
        application.setCurrentStep(CurrentStep.RESULT);
        application.setOfferedAmount(new BigDecimal("960000"));
        application.setInterestRate(new BigDecimal("10.25"));
        application.setTenureMonths(18);
        application.setRepaymentStart(LocalDate.now().plusMonths(1).withDayOfMonth(5));
        applicationRepository.save(application);
    }

    private void finalizeScoring(Application application) {
        int financialScore = calculateFinancialScore(application);
        int psychometricScore = application.getPsychometricScore();
        int alternativeScore = calculateAlternativeDataScore(application.getTransactions());
        int total = Math.min(850, financialScore + psychometricScore + alternativeScore);

        application.setFinancialScore(financialScore);
        application.setAlternativeDataScore(alternativeScore);
        application.setTotalScore(total);

        if (total >= 720) {
            application.setStatus(ApplicationStatus.APPROVED);
            application.setRiskGrade("A-");
            application.setInterestRate(new BigDecimal("9.20"));
            application.setTenureMonths(24);
        } else if (total >= 660) {
            application.setStatus(ApplicationStatus.APPROVED);
            application.setRiskGrade("B+");
            application.setInterestRate(new BigDecimal("10.40"));
            application.setTenureMonths(18);
        } else if (total >= 580) {
            application.setStatus(ApplicationStatus.APPROVED);
            application.setRiskGrade("C");
            application.setInterestRate(new BigDecimal("12.75"));
            application.setTenureMonths(12);
        } else {
            application.setStatus(ApplicationStatus.REJECTED);
            application.setRiskGrade("D");
            application.setInterestRate(new BigDecimal("0.00"));
            application.setTenureMonths(0);
        }

        BigDecimal baseOffer = application.getAnnualRevenue().multiply(new BigDecimal("0.30"));
        BigDecimal scoreMultiplier = BigDecimal.valueOf(Math.max(total - 500, 0))
            .divide(BigDecimal.valueOf(350), 4, RoundingMode.HALF_UP);
        BigDecimal offeredAmount = application.getStatus() == ApplicationStatus.APPROVED
            ? baseOffer.multiply(scoreMultiplier).setScale(2, RoundingMode.HALF_UP)
            : BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);

        application.setOfferedAmount(offeredAmount.max(new BigDecimal("50000.00")).setScale(2, RoundingMode.HALF_UP));
        if (application.getStatus() == ApplicationStatus.REJECTED) {
            application.setOfferedAmount(BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP));
        }
        application.setRepaymentStart(application.getStatus() == ApplicationStatus.APPROVED ? LocalDate.now().plusMonths(1).withDayOfMonth(5) : null);
    }

    private int calculateFinancialScore(Application application) {
        BigDecimal revenue = application.getAnnualRevenue();
        int revenueScore = revenue.min(new BigDecimal("5000000"))
            .divide(new BigDecimal("5000000"), 4, RoundingMode.HALF_UP)
            .multiply(new BigDecimal("280"))
            .intValue();

        long yearsOperating = Math.max(1, application.getIncorporationDate().until(LocalDate.now()).getYears());
        int longevityScore = (int) Math.min(120, yearsOperating * 18L);

        return Math.min(400, 60 + revenueScore + longevityScore);
    }

    private int calculatePsychometricScore(List<PsychometricAnswerRequest> answers) {
        int totalAnswerScore = answers.stream().mapToInt(PsychometricAnswerRequest::value).sum();
        int maxPossible = answers.size() * 5;
        return Math.min(200, BigDecimal.valueOf(totalAnswerScore)
            .divide(BigDecimal.valueOf(maxPossible), 4, RoundingMode.HALF_UP)
            .multiply(BigDecimal.valueOf(200))
            .intValue());
    }

    private int calculateAlternativeDataScore(List<FinancialTransaction> transactions) {
        if (transactions.isEmpty()) {
            return 40;
        }

        BigDecimal inflow = transactions.stream()
            .filter(tx -> "CREDIT".equalsIgnoreCase(tx.getType()))
            .map(FinancialTransaction::getAmount)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal outflow = transactions.stream()
            .filter(tx -> "DEBIT".equalsIgnoreCase(tx.getType()))
            .map(FinancialTransaction::getAmount)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal turnover = inflow.add(outflow);
        BigDecimal activityScore = turnover.min(new BigDecimal("1000000"))
            .divide(new BigDecimal("1000000"), 4, RoundingMode.HALF_UP)
            .multiply(new BigDecimal("90"));

        BigDecimal net = inflow.subtract(outflow);
        BigDecimal stabilityRatio = inflow.compareTo(BigDecimal.ZERO) > 0
            ? net.max(BigDecimal.ZERO).divide(inflow, 4, RoundingMode.HALF_UP)
            : BigDecimal.ZERO;

        int stabilityScore = stabilityRatio.multiply(new BigDecimal("52")).intValue();
        int diversityBonus = Math.min(15, (int) transactions.stream().map(FinancialTransaction::getCategory).distinct().count() * 3);

        return Math.min(142, 35 + activityScore.intValue() + stabilityScore + diversityBonus);
    }

    private ApplicationResultResponse mapResult(Application application) {
        List<CashFlowPointResponse> cashFlowPoints = application.getTransactions().stream()
            .sorted(Comparator.comparing(FinancialTransaction::getDate))
            .map(transaction -> new CashFlowPointResponse(
                transaction.getDate().getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH),
                transaction.getAmount().longValue()
            ))
            .toList();

        LoanTermsResponse loanTerms = new LoanTermsResponse(
            application.getOfferedAmount(),
            application.getInterestRate(),
            application.getTenureMonths(),
            application.getRepaymentStart() == null ? null : application.getRepaymentStart().toString()
        );

        return new ApplicationResultResponse(
            application.getId(),
            new ScoreResponse(
                application.getTotalScore(),
                850,
                new ScoreBreakdownResponse(
                    application.getFinancialScore(),
                    application.getPsychometricScore(),
                    application.getAlternativeDataScore()
                )
            ),
            new DecisionResponse(application.getStatus().name(), application.getRiskGrade(), loanTerms),
            new VisualsResponse(cashFlowPoints)
        );
    }
}
