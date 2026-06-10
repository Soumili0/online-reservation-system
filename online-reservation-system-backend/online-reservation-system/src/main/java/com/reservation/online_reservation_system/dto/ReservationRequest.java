// BOM cleaned
package com.reservation.online_reservation_system.dto;

import lombok.Data;

@Data
public class ReservationRequest {
    private String fullName;
    private Integer age;
    private String gender;
    private String source;
    private String destination;
    private String journeyDate;
    private String classType;
}
