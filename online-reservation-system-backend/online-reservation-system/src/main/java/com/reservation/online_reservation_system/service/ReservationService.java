// BOM cleaned
package com.reservation.online_reservation_system.service;


import com.reservation.online_reservation_system.entity.Reservation;
import java.util.List;

public interface ReservationService {

    Reservation saveReservation(Reservation reservation);

    List<Reservation> getAllReservations();

    List<Reservation> getReservationsByUserEmail(String email);

    Reservation cancelReservation(String pnrNumber);
}