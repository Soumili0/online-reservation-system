package com.reservation.online_reservation_system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DailyBookingReport {
    private String date;
    private Integer totalBookings;
    private Integer totalCancellations;
}
