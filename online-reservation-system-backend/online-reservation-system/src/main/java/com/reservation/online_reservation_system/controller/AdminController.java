package com.reservation.online_reservation_system.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reservation.online_reservation_system.dto.DailyBookingReport;
import com.reservation.online_reservation_system.dto.ReservationResponse;
import com.reservation.online_reservation_system.dto.ReservationStatusRequest;
import com.reservation.online_reservation_system.dto.TrainStatistics;
import com.reservation.online_reservation_system.dto.UserDto;
import com.reservation.online_reservation_system.entity.Cancallation;
import com.reservation.online_reservation_system.entity.Reservation;
import com.reservation.online_reservation_system.entity.Train;
import com.reservation.online_reservation_system.entity.User;
import com.reservation.online_reservation_system.enums.ReservationStatus;
import com.reservation.online_reservation_system.repository.CancellationReposity;
import com.reservation.online_reservation_system.repository.ReservationRepository;
import com.reservation.online_reservation_system.repository.TrainRepository;
import com.reservation.online_reservation_system.repository.UserRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final UserRepository userRepository;
    private final ReservationRepository reservationRepository;
    private final CancellationReposity cancellationReposity;
    private final TrainRepository trainRepository;

    public AdminController(UserRepository userRepository,
            ReservationRepository reservationRepository,
            CancellationReposity cancellationReposity,
            TrainRepository trainRepository) {
        this.userRepository = userRepository;
        this.reservationRepository = reservationRepository;
        this.cancellationReposity = cancellationReposity;
        this.trainRepository = trainRepository;
    }

    @GetMapping("/users")
    public List<UserDto> getUsers() {
        return userRepository.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return ResponseEntity.ok("User deleted successfully.");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
    }

    @GetMapping("/reservations")
    public List<ReservationResponse> getReservations() {
        return reservationRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PutMapping("/reservations/status")
    public ResponseEntity<ReservationResponse> updateReservationStatus(
            @RequestBody ReservationStatusRequest request) {
        Reservation reservation = reservationRepository.findByPnrNumber(request.getPnrNumber())
                .orElse(null);

        if (reservation == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        try {
            reservation.setStatus(ReservationStatus.valueOf(request.getStatus()));
            Reservation updated = reservationRepository.save(reservation);
            return ResponseEntity.ok(toResponse(updated));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/cancellations")
    public List<Cancallation> getCancellations() {
        return cancellationReposity.findAll();
    }

    @GetMapping("/trains")
    public List<Train> getTrains() {
        return trainRepository.findAll();
    }

    @GetMapping("/reports/daily")
    public List<DailyBookingReport> getDailyReports() {
        List<Reservation> reservations = reservationRepository.findAll();
        Map<String, DailyBookingReport> reportMap = new HashMap<>();

        for (Reservation reservation : reservations) {
            String date = reservation.getJourneyDate();
            reportMap.putIfAbsent(date, DailyBookingReport.builder()
                    .date(date)
                    .totalBookings(0)
                    .totalCancellations(0)
                    .build());

            DailyBookingReport report = reportMap.get(date);
            if (reservation.getStatus() == ReservationStatus.CANCELLED) {
                report.setTotalCancellations(report.getTotalCancellations() + 1);
            } else {
                report.setTotalBookings(report.getTotalBookings() + 1);
            }
        }

        return reportMap.values().stream().sorted((a, b) -> b.getDate().compareTo(a.getDate()))
                .collect(Collectors.toList());
    }

    @GetMapping("/reports/trains")
    public List<TrainStatistics> getTrainStatistics() {
        return trainRepository.findAll().stream()
                .map(train -> {
                    List<Reservation> reservations = reservationRepository.findAll().stream()
                            .filter(r -> r.getJourneyDate() != null)
                            .collect(Collectors.toList());
                    
                    long booked = reservations.stream()
                            .filter(r -> r.getStatus() != ReservationStatus.CANCELLED)
                            .count();
                    
                    long cancelled = reservations.stream()
                            .filter(r -> r.getStatus() == ReservationStatus.CANCELLED)
                            .count();

                    return TrainStatistics.builder()
                            .trainNumber(train.getTrainNumber())
                            .trainName(train.getTrainName())
                            .totalBookings((int) booked)
                            .cancelledBookings((int) cancelled)
                            .build();
                })
                .sorted((a, b) -> b.getTotalBookings().compareTo(a.getTotalBookings()))
                .collect(Collectors.toList());
    }

    private UserDto toDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phoneNumber(user.getPhoneNumber())
                .city(user.getCity())
                .role(user.getRole() != null ? user.getRole().name() : "USER")
                .build();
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
