package com.hometuition.backend.repository;

import com.hometuition.backend.entity.StudentRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRequestRepository
        extends JpaRepository<StudentRequest, Integer> {
                List<StudentRequest> findByTeacher_Id(Integer teacherId);
                List<StudentRequest> findByStudent_Id(Integer studentId);

    
}