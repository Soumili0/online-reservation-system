// BOM cleaned
package com.reservation.online_reservation_system.dto;


import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String phoneNumber;
    private String city;
    private String password;
}
