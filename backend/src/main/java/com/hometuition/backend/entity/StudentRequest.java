package com.hometuition.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "student_requests")
public class StudentRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "request_id")
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @ManyToOne
    @JoinColumn(name = "tutor_id", nullable = false)
    private TutorProfile teacher;

    @Column(nullable = false)
    private String status = "PENDING";

    public StudentRequest() {
    }

    public StudentRequest(User student, TutorProfile teacher) {
        this.student = student;
        this.teacher = teacher;
        this.status = "PENDING";
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }

    public TutorProfile getTeacher() {
        return teacher;
    }

    public void setTeacher(TutorProfile teacher) {
        this.teacher = teacher;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}