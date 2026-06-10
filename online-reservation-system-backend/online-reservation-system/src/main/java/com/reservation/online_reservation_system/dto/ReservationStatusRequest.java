package com.reservation.online_reservation_system.dto;

import lombok.Data;

@Data
public class ReservationStatusRequest {
    private String pnrNumber;
    private String status;
    private String remarks;
}
