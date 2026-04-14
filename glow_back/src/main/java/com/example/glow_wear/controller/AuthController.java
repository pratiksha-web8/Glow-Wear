package com.example.glow_wear.controller;

import com.example.glow_wear.model.User;
import com.example.glow_wear.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Ye line React aur Backend ko connect karne ke liye sabse zaroori hai
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // 1. SIGNUP API: Naya user register karne ke liye
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        try {
            // Check karein agar email pehle se database mein hai
            if (userRepository.findByEmail(user.getEmail()).isPresent()) {
                return ResponseEntity.badRequest().body("Galti: Ye Email pehle se registered hai!");
            }
            
            // User ko database mein save karein
            User savedUser = userRepository.save(user);
            return ResponseEntity.ok(savedUser);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Server error: " + e.getMessage());
        }
    }

    // 2. LOGIN API: User login check karne ke liye
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        try {
            // Database mein user ko email se dhundhein
            Optional<User> user = userRepository.findByEmail(loginRequest.getEmail());

            if (user.isPresent()) {
                // Password match karein (Abhi ke liye simple text match)
                if (user.get().getPassword().equals(loginRequest.getPassword())) {
                    return ResponseEntity.ok(user.get()); // Login successful, user ka data bhej dein
                } else {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Galti: Password galat hai!");
                }
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Galti: Ye Email registered nahi hai!");
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Server error: " + e.getMessage());
        }
    }
}