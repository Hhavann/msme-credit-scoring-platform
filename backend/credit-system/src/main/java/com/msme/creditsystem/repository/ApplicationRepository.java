package com.msme.creditsystem.repository;

import com.msme.creditsystem.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, String> {
    List<Application> findAllByOrderBySubmittedAtDesc();
    Optional<Application> findTopByOwnerIdOrderBySubmittedAtDesc(String ownerId);
}
