
package com.hometuition.backend.repository;

import com.hometuition.backend.entity.TutorProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TutorProfileRepository extends JpaRepository<TutorProfile, Integer> {

    Optional<TutorProfile> findByUser_Id(Integer userId);

    void deleteByUser_Id(Integer userId);
}
