// BOM cleaned
package com.reservation.online_reservation_system.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.reservation.online_reservation_system.dto.LoginRequest;
import com.reservation.online_reservation_system.dto.LoginResponse;
import com.reservation.online_reservation_system.dto.RegisterRequest;
import com.reservation.online_reservation_system.dto.UpdateProfileRequest;
import com.reservation.online_reservation_system.dto.UserDto;
import com.reservation.online_reservation_system.entity.User;
import com.reservation.online_reservation_system.repository.UserRepository;
import com.reservation.online_reservation_system.service.AuthService;
import com.reservation.online_reservation_system.dto.ForgotPasswordRequest;
import com.reservation.online_reservation_system.dto.ResetPasswordRequest;
import com.reservation.online_reservation_system.service.PasswordResetService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;
    private final PasswordResetService passwordResetService;

    public AuthController(AuthService authService, UserRepository userRepository, PasswordResetService passwordResetService) {
        this.authService = authService;
        this.userRepository = userRepository;
        this.passwordResetService = passwordResetService;
    }

    @PostMapping("/register")
    public String register(
            @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        passwordResetService.createPasswordResetToken(request.getEmail());
        return ResponseEntity.ok().body("If the email exists, a reset link has been sent.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest request) {
        boolean ok = passwordResetService.resetPassword(request.getToken(), request.getNewPassword());
        if (!ok) return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired token");
        return ResponseEntity.ok("Password updated successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);
        if (response.getToken() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public UserDto getCurrentUser() {
        String email = getAuthenticatedEmail();
        return userRepository.findByEmail(email)
                .map(this::toDto)
                .orElse(null);
    }

    @PutMapping("/profile")
    public UserDto updateProfile(
            @RequestBody UpdateProfileRequest request) {
        String email = getAuthenticatedEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setName(request.getName());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setCity(request.getCity());
        User updated = userRepository.save(user);
        return toDto(updated);
    }

    private String getAuthenticatedEmail() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return authentication != null ? authentication.getName() : null;
    }

    private UserDto toDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phoneNumber(user.getPhoneNumber())
                .city(user.getCity())
                .role(user.getRole() != null ? user.getRole().name() : "USER")
                .build();
    }
}