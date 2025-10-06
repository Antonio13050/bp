package com.bp.api.controller;

import com.bp.api.dto.LoginRequestDTO;
import com.bp.api.dto.LoginResponseDTO;
import com.bp.api.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginRequestDTO loginRequest) {
        LoginResponseDTO response = this.authService.login(loginRequest);
        return ResponseEntity.ok(response);
    }
}
