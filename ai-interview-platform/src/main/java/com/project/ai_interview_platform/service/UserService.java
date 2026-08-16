package com.project.ai_interview_platform.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.project.ai_interview_platform.entity.User;
import com.project.ai_interview_platform.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;


    // Check email exists
    public boolean emailExists(String email) {

        return userRepository.findByEmail(email).isPresent();
    }


    // LOGIN
    public User loginUser(String email, String password) {

        return userRepository
                .findByEmailAndPassword(email, password)
                .orElse(null);
    }


    // SIGNUP
    public User registerUser(User user) {

        return userRepository.save(user);
    }
}