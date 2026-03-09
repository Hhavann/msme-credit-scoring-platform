package com.msme.creditsystem.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.msme.creditsystem.entity.Application;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, UUID> {

}