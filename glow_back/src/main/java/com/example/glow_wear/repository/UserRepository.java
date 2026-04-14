package com.example.glow_wear.repository;

import com.example.glow_wear.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Login ke waqt check karne ke liye ki ye email database mein hai ya nahi
    Optional<User> findByEmail(String email);
}