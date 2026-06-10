package com.reservation.online_reservation_system.service;

public interface PasswordResetService {
    String createPasswordResetToken(String email);
    boolean resetPassword(String token, String newPassword);
}
