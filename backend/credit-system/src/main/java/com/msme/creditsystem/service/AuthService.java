package com.msme.creditsystem.service;

import com.msme.creditsystem.dto.*;
import com.msme.creditsystem.entity.Application;
import com.msme.creditsystem.entity.CurrentStep;
import com.msme.creditsystem.entity.User;
import com.msme.creditsystem.repository.ApplicationRepository;
import com.msme.creditsystem.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
@Transactional
public class AuthService {

    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;

    public AuthService(UserRepository userRepository, ApplicationRepository applicationRepository) {
        this.userRepository = userRepository;
        this.applicationRepository = applicationRepository;
    }

    public AuthResponse register(RegisterRequest request) {
        userRepository.findByEmailIgnoreCase(request.email()).ifPresent(existing -> {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        });

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(request.email().trim().toLowerCase());
        user.setPassword(request.password());
        user.setBusinessRole(request.businessRole().trim());
        userRepository.save(user);

        return new AuthResponse(
            true,
            user.getId(),
            generateToken(),
            "Account created successfully.",
            new UserContextResponse(false, null, CurrentStep.APPLY.name())
        );
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials."));

        if (!user.getPassword().equals(request.password())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials.");
        }

        Application latestApplication = applicationRepository.findTopByOwnerIdOrderBySubmittedAtDesc(user.getId()).orElse(null);
        UserContextResponse userContext = latestApplication == null
            ? new UserContextResponse(false, null, CurrentStep.APPLY.name())
            : new UserContextResponse(true, latestApplication.getId(), latestApplication.getCurrentStep().name());

        return new AuthResponse(true, user.getId(), generateToken(), "Login successful.", userContext);
    }

    @Transactional(readOnly = true)
    public User getUserById(String userId) {
        return userRepository.findById(userId)
            .orElseThrow(() -> new EntityNotFoundException("User not found."));
    }

    private String generateToken() {
        return UUID.randomUUID().toString().replace("-", "") + UUID.randomUUID().toString().replace("-", "");
    }
}
