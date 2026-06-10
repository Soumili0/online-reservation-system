// BOM cleaned
package com.reservation.online_reservation_system.service;

import com.reservation.online_reservation_system.dto.LoginRequest;
import com.reservation.online_reservation_system.dto.LoginResponse;
import com.reservation.online_reservation_system.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    LoginResponse login(LoginRequest request);
}