package com.msme.creditsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.msme.creditsystem.entity.Application;

import java.util.UUID;

public interface ApplicationRepository extends JpaRepository<Application, UUID> {

}