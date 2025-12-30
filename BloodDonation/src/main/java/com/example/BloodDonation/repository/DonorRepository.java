package com.example.BloodDonation.repository;

import com.example.BloodDonation.model.Donor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DonorRepository extends JpaRepository<Donor, Long> {
}
