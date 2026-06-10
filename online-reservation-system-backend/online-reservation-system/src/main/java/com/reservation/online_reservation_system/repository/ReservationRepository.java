package com.reservation.online_reservation_system.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.reservation.online_reservation_system.entity.Reservation;

import java.util.Optional;
import java.util.List;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

    Optional<Reservation> findByPnrNumber(String pnrNumber);

    List<Reservation> findAllByUserEmail(String email);
}