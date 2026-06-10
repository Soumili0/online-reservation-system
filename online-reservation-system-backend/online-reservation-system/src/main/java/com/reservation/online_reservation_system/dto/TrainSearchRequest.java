package com.reservation.online_reservation_system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TrainSearchRequest {
    private String source;
    private String destination;
    private String date;
    private String classType;
}
