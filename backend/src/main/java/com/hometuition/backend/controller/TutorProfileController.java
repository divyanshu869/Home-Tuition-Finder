
package com.hometuition.backend.controller;

import com.hometuition.backend.entity.TutorProfile;
import com.hometuition.backend.entity.User;
import com.hometuition.backend.repository.TutorProfileRepository;
import com.hometuition.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/tutor-profiles")
@CrossOrigin(origins = "http://localhost:4200")
public class TutorProfileController {

    private final TutorProfileRepository tutorProfileRepository;
    private final UserRepository userRepository;

    public TutorProfileController(
            TutorProfileRepository tutorProfileRepository,
            UserRepository userRepository) {
        this.tutorProfileRepository = tutorProfileRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<Map<String, Object>> getAllProfiles() {
        return tutorProfileRepository.findAll().stream()
                .map(profile -> {
                    Map<String, Object> data = new HashMap<>();

                    data.put("id", profile.getId());
                    data.put("userId", profile.getUser().getId());
                    data.put("name", profile.getUser().getName());
                    data.put("phone", profile.getPhone());
                    data.put("subject", profile.getSubject());
                    data.put("classes", profile.getClasses());
                    data.put("medium", profile.getMedium());
                    data.put("experience", profile.getExperience());
                    data.put("location", profile.getLocation());
                    data.put("about", profile.getAbout());

                    return data;
                })
                .toList();
    }

    @PostMapping("/{userId}")
    public ResponseEntity<?> createProfile(
            @PathVariable Integer userId,
            @RequestBody Map<String, String> data) {

        User user = userRepository.findById(userId).orElse(null);

        if (user == null || !"teacher".equalsIgnoreCase(user.getRole())) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "Teacher account not found"));
        }

        TutorProfile profile = tutorProfileRepository
                .findByUser_Id(userId)
                .orElse(new TutorProfile());

        profile.setUser(user);
        profile.setPhone(data.get("phone"));
        profile.setSubject(data.get("subject"));
        profile.setClasses(data.get("classes"));
        profile.setMedium(data.get("medium"));
        profile.setExperience(data.get("experience"));
        profile.setLocation(data.get("location"));
        profile.setAbout(data.get("about"));

        TutorProfile saved = tutorProfileRepository.save(profile);

        return ResponseEntity.ok(Map.of(
                "message", "Tutor profile saved successfully",
                "tutorId", saved.getId()
        ));
    }
}
