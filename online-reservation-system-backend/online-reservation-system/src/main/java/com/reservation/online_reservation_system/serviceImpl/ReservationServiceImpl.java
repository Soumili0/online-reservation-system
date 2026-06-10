// BOM cleaned
package com.reservation.online_reservation_system.serviceImpl;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springframework.stereotype.Service;

import com.reservation.online_reservation_system.entity.Cancallation;
import com.reservation.online_reservation_system.entity.Reservation;
import com.reservation.online_reservation_system.enums.ReservationStatus;
import com.reservation.online_reservation_system.repository.CancellationReposity;
import com.reservation.online_reservation_system.repository.ReservationRepository;
import com.reservation.online_reservation_system.service.ReservationService;

@Service
public class ReservationServiceImpl
        implements ReservationService {

    private final ReservationRepository repository;
    private final CancellationReposity cancellationReposity;
    
        private final com.reservation.online_reservation_system.repository.UserRepository userRepository;

        public ReservationServiceImpl(
                        ReservationRepository repository,
                        CancellationReposity cancellationReposity,
                        com.reservation.online_reservation_system.repository.UserRepository userRepository) {
                this.repository = repository;
                this.cancellationReposity = cancellationReposity;
                this.userRepository = userRepository;
        }

    @Override
    public Reservation saveReservation(
            Reservation reservation) {

        reservation.setPnrNumber(
                "PNR" + System.currentTimeMillis());

        reservation.setStatus(ReservationStatus.BOOKED);

        return repository.save(reservation);
    }

    @Override
    public List<Reservation> getAllReservations() {
        return repository.findAll();
    }

        @Override
        public List<Reservation> getReservationsByUserEmail(String email) {
                return repository.findAllByUserEmail(email);
        }

    @Override
    public Reservation cancelReservation(String pnrNumber) {

        Reservation reservation = repository.findByPnrNumber(pnrNumber)
                .orElseThrow(() ->
                        new RuntimeException("Reservation Not Found"));

        reservation.setStatus(ReservationStatus.CANCELLED);
        Reservation cancelled = repository.save(reservation);

        Cancallation record = Cancallation.builder()
                .pnrNumber(cancelled.getPnrNumber())
                .reason("User requested cancellation")
                .cancelledBy(cancelled.getFullName())
                .cancellationDate(LocalDateTime.now()
                        .format(DateTimeFormatter.ISO_DATE_TIME))
                .build();

        cancellationReposity.save(record);
        return cancelled;
    }
}