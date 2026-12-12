
package com.hometuition.backend.controller;

import com.hometuition.backend.entity.StudentRequest;
import com.hometuition.backend.entity.User;
import com.hometuition.backend.entity.TutorProfile;

import com.hometuition.backend.repository.StudentRequestRepository;
import com.hometuition.backend.repository.UserRepository;
import com.hometuition.backend.repository.TutorProfileRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.List;
import java.util.HashMap;

@RestController
@RequestMapping("/api/student-requests")
@CrossOrigin(origins = {
    "http://localhost:4200",
    "http://localhost:61691"
})
public class StudentRequestController {

    private final StudentRequestRepository requestRepository;
    private final UserRepository userRepository;
    private final TutorProfileRepository tutorProfileRepository;

    public StudentRequestController(
            StudentRequestRepository requestRepository,
            UserRepository userRepository,
            TutorProfileRepository tutorProfileRepository) {

        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
        this.tutorProfileRepository = tutorProfileRepository;
    }

    // Student sends request to teacher
    @PostMapping
    public ResponseEntity<Map<String, String>> sendRequest(
            @RequestBody Map<String, Integer> data) {

        Integer studentId = data.get("studentId");
        Integer teacherId = data.get("teacherId");

        if (studentId == null || teacherId == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Student or Teacher ID missing"));
        }

        User student = userRepository.findById(studentId).orElse(null);

        TutorProfile teacher = tutorProfileRepository
                .findById(teacherId).orElse(null);

        if (student == null || teacher == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "Student or Teacher not found"));
        }

        if (!"student".equalsIgnoreCase(student.getRole())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Only students can send requests"));
        }

        StudentRequest request = new StudentRequest(student, teacher);

        requestRepository.save(request);

        return ResponseEntity.ok(
                Map.of("message", "Request sent successfully"));
    }


    // Get all requests received by a particular teacher
    @GetMapping("/teacher/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getTeacherRequests(
            @PathVariable Integer userId) {

        User teacherUser = userRepository.findById(userId).orElse(null);

        if (teacherUser == null) {
            return ResponseEntity.notFound().build();
        }

        if (!"teacher".equalsIgnoreCase(teacherUser.getRole())) {
            return ResponseEntity.badRequest().build();
        }

        TutorProfile tutor = tutorProfileRepository
                .findByUser_Id(userId)
                .orElse(null);

        if (tutor == null) {
            return ResponseEntity.notFound().build();
        }

        List<Map<String, Object>> requests =
                requestRepository.findByTeacher_Id(tutor.getId())
                        .stream()
                        .map(request -> Map.<String, Object>of(
                                "requestId", request.getId(),
                                "studentId", request.getStudent().getId(),
                                "studentName", request.getStudent().getName(),
                                "studentEmail", request.getStudent().getEmail(),
                                "status", request.getStatus()
                        ))
                        .toList();

        return ResponseEntity.ok(requests);
    }


    // Get all requests sent by a particular student
    @GetMapping("/student/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getStudentRequests(
            @PathVariable Integer userId) {

        User student = userRepository.findById(userId).orElse(null);

        if (student == null) {
            return ResponseEntity.notFound().build();
        }

        if (!"student".equalsIgnoreCase(student.getRole())) {
            return ResponseEntity.badRequest().build();
        }

        List<Map<String, Object>> requests =
                requestRepository.findByStudent_Id(userId)
                        .stream()
                        .map(request -> {

                            TutorProfile tutor = request.getTeacher();
                            User teacherUser = tutor.getUser();

                            Map<String, Object> data = new HashMap<>();

                            data.put("requestId", request.getId());
                            data.put("teacherId", tutor.getId());
                            data.put("tutorName", teacherUser.getName());
                            data.put("subject", tutor.getSubject());
                            data.put("classes", tutor.getClasses());
                            data.put("medium", tutor.getMedium());
                            data.put("experience", tutor.getExperience());
                            data.put("location", tutor.getLocation());
                            data.put("status", request.getStatus());

                            return data;
                        })
                        .toList();

        return ResponseEntity.ok(requests);
    }


    // Teacher accepts or rejects a student request
    @PutMapping("/{requestId}/status")
    public ResponseEntity<Map<String, String>> updateRequestStatus(
            @PathVariable Integer requestId,
            @RequestParam Integer teacherId,
            @RequestBody Map<String, String> data) {

        StudentRequest request = requestRepository
                .findById(requestId).orElse(null);

        if (request == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "Request not found"));
        }

        User teacherUser = userRepository
                .findById(teacherId).orElse(null);

        if (teacherUser == null ||
                !"teacher".equalsIgnoreCase(teacherUser.getRole())) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid teacher"));
        }

        // Check whether this request belongs to this teacher
        Integer requestOwnerId = request.getTeacher().getUser().getId();

        if (!requestOwnerId.equals(teacherId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", "You cannot update this request"));
        }

        String status = data.get("status");

        if (status == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Status is missing"));
        }

        status = status.trim().toUpperCase();

        if (!status.equals("ACCEPTED") &&
                !status.equals("REJECTED")) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid request status"));
        }

        // Only pending requests can be processed
        if (!"PENDING".equalsIgnoreCase(request.getStatus())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "Request already processed"));
        }

        request.setStatus(status);

        requestRepository.save(request);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Request " + status.toLowerCase() + " successfully",
                        "status", request.getStatus()
                )
        );
    }

}
