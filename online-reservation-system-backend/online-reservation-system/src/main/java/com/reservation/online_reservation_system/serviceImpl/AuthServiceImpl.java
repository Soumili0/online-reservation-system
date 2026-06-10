// BOM cleaned
package com.reservation.online_reservation_system.serviceImpl;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.reservation.online_reservation_system.security.JwtService;

import com.reservation.online_reservation_system.dto.LoginRequest;
import com.reservation.online_reservation_system.dto.LoginResponse;
import com.reservation.online_reservation_system.dto.RegisterRequest;
import com.reservation.online_reservation_system.dto.UserDto;
import com.reservation.online_reservation_system.entity.User;
import com.reservation.online_reservation_system.enums.Role;
import com.reservation.online_reservation_system.repository.UserRepository;
import com.reservation.online_reservation_system.service.AuthService;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final JwtService jwtService;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthServiceImpl(UserRepository userRepository, JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    @Override
    public String register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already exists";
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .city(request.getCity())
                .password(encoder.encode(request.getPassword()))
                .role(isAdminEmail(request.getEmail()) ? Role.ADMIN : Role.USER)
                .build();

        userRepository.save(user);

        return "Registration Successful";
    }

    private boolean isAdminEmail(String email) {
        return email != null && email.toLowerCase().endsWith("@admin.com");
    }

    @Override
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            return LoginResponse.builder()
                    .token(null)
                    .user(null)
                    .message("User not found")
                    .build();
        }

        if (!encoder.matches(request.getPassword(), user.getPassword())) {
            return LoginResponse.builder()
                    .token(null)
                    .user(null)
                    .message("Invalid password")
                    .build();
        }

        String token = jwtService.generateToken(user);
        return LoginResponse.builder()
                .token(token)
                .user(toUserDto(user))
                .message("Login successful")
                .build();
    }

    private UserDto toUserDto(User user) {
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
