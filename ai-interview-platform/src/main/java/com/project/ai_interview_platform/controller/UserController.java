package com.project.ai_interview_platform.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.ai_interview_platform.entity.User;
import com.project.ai_interview_platform.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;
    @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody User user) {

    User loggedInUser =
            userService.loginUser(user.getEmail(), user.getPassword());

    if (loggedInUser == null) {
        return ResponseEntity
                .badRequest()
                .body("Invalid email or password");
    }

    return ResponseEntity.ok(loggedInUser);
}
    @PostMapping("/signup")
    public ResponseEntity<?> register(@RequestBody User user) {

        if (userService.emailExists(user.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body("Email already registered");
        }

        User savedUser = userService.registerUser(user);

        return ResponseEntity.ok(savedUser);
    }
}