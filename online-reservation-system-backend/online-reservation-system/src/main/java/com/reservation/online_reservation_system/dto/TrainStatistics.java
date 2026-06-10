package com.reservation.online_reservation_system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TrainStatistics {
    private String trainNumber;
    private String trainName;
    private Integer totalBookings;
    private Integer cancelledBookings;
}
