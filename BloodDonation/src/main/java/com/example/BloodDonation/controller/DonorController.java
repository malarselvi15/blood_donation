package com.example.BloodDonation.controller;

import com.example.BloodDonation.model.Donor;
import com.example.BloodDonation.repository.DonorRepository;
import com.example.BloodDonation.service.DonorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/donors")
@CrossOrigin(origins = "http://localhost:3000")
public class DonorController {

    private final DonorService donorService;

    @Autowired
    private DonorRepository donorRepository;

    public DonorController(DonorService donorService) {
        this.donorService = donorService;
    }

    // Register Donor
    @PostMapping
    public Donor registerDonor(@RequestBody Donor donor) {
        return donorService.saveDonor(donor);
    }

    // Get Donor List
    @GetMapping
    public List<Donor> getDonors() {
        return donorService.getAllDonors();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDonor(@PathVariable Long id) {
        donorRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Donor> updateDonor(@PathVariable Long id, @RequestBody Donor donorDetails) {
        Donor donor = donorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donor not found with id " + id));

        donor.setName(donorDetails.getName());
        donor.setPhone(donorDetails.getPhone());
        donor.setEmail(donorDetails.getEmail());
        donor.setAge(donorDetails.getAge());
        donor.setGender(donorDetails.getGender());
        donor.setBloodGroup(donorDetails.getBloodGroup());
        donor.setCity(donorDetails.getCity());
        donor.setAvailability(donorDetails.getAvailability());

        Donor updatedDonor = donorRepository.save(donor);
        return ResponseEntity.ok(updatedDonor);
    }

}
