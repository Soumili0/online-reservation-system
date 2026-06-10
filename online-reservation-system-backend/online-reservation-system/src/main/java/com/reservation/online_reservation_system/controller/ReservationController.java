package com.reservation.online_reservation_system.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reservation.online_reservation_system.dto.ReservationRequest;
import com.reservation.online_reservation_system.dto.ReservationResponse;
import com.reservation.online_reservation_system.entity.Reservation;
import com.reservation.online_reservation_system.enums.ReservationStatus;
import com.reservation.online_reservation_system.service.ReservationService;
import com.reservation.online_reservation_system.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "http://localhost:5173")
public class ReservationController {

    private final ReservationService service;
    private final UserRepository userRepository;

    public ReservationController(ReservationService service, UserRepository userRepository) {
        this.service = service;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ReservationResponse createReservation(
            @RequestBody ReservationRequest request) {

        String userEmail = SecurityContextHolder.getContext().getAuthentication() != null
            ? SecurityContextHolder.getContext().getAuthentication().getName()
            : null;

        Reservation reservation = Reservation.builder()
            .fullName(request.getFullName())
            .age(request.getAge())
            .gender(request.getGender())
            .source(request.getSource())
            .destination(request.getDestination())
            .journeyDate(request.getJourneyDate())
            .classType(request.getClassType())
            .status(ReservationStatus.BOOKED)
            .build();

        if (userEmail != null) {
            userRepository.findByEmail(userEmail).ifPresent(reservation::setUser);
        }

        Reservation saved = service.saveReservation(reservation);

        return toResponse(saved);
    }

    @GetMapping
    public List<ReservationResponse> getAllReservations() {
        String userEmail = SecurityContextHolder.getContext().getAuthentication() != null
            ? SecurityContextHolder.getContext().getAuthentication().getName()
            : null;

        boolean isAdmin = SecurityContextHolder.getContext().getAuthentication() != null
                && SecurityContextHolder.getContext().getAuthentication().getAuthorities().stream()
                        .anyMatch(grantedAuthority -> grantedAuthority.getAuthority().equals("ROLE_ADMIN"));

        if (isAdmin) {
            return service.getAllReservations().stream()
                    .map(this::toResponse)
                    .collect(Collectors.toList());
        }

        if (userEmail != null) {
            return service.getReservationsByUserEmail(userEmail).stream()
                    .map(this::toResponse)
                    .collect(Collectors.toList());
        }

        return List.of();
    }

    @PutMapping("/cancel/{pnr}")
    public ReservationResponse cancelReservation(
            @PathVariable String pnr) {

        return toResponse(service.cancelReservation(pnr));
    }

    private ReservationResponse toResponse(Reservation reservation) {
        return ReservationResponse.builder()
                .id(reservation.getId())
                .pnrNumber(reservation.getPnrNumber())
                .fullName(reservation.getFullName())
                .age(reservation.getAge())
                .gender(reservation.getGender())
                .source(reservation.getSource())
                .destination(reservation.getDestination())
                .journeyDate(reservation.getJourneyDate())
                .classType(reservation.getClassType())
                .status(reservation.getStatus().name())
                .userEmail(reservation.getUser() != null ? reservation.getUser().getEmail() : null)
                .build();
    }
}
