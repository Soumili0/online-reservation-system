package com.reservation.online_reservation_system.entity;

import com.reservation.online_reservation_system.enums.ReservationStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pnrNumber;

    private String fullName;

    private Integer age;

    private String gender;

    private String source;

    private String destination;

    private String journeyDate;

    private String classType;

    @Enumerated(EnumType.STRING)
    private ReservationStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
}