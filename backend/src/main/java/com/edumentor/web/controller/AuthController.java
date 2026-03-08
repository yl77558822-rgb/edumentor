package com.edumentor.web.controller;

import com.edumentor.domain.dto.ApiResponse;
import com.edumentor.domain.dto.auth.LoginRequest;
import com.edumentor.domain.dto.auth.LoginResponse;
import com.edumentor.domain.dto.auth.RegisterRequest;
import com.edumentor.domain.dto.auth.RegisterResponse;
import com.edumentor.service.auth.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ApiResponse<LoginResponse> login(@RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ApiResponse.success("登录成功", response);
    }

    @PostMapping("/register")
    public ApiResponse<RegisterResponse> register(@RequestBody RegisterRequest request) {
        RegisterResponse response = authService.register(request);
        return ApiResponse.success("注册成功", response);
    }
}
