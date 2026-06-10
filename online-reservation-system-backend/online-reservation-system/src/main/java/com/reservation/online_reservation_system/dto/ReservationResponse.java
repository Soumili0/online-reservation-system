// BOM cleaned
package com.reservation.online_reservation_system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReservationResponse {
    private Long id;
    private String pnrNumber;
    private String fullName;
    private Integer age;
    private String gender;
    private String source;
    private String destination;
    private String journeyDate;
    private String classType;
    private String status;
    private String userEmail;
}
