package com.hometuition.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hometuition.backend.entity.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByEmail(String email);
}