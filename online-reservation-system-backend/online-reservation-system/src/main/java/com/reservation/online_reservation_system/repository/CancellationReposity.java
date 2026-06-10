// BOM cleaned
package com.reservation.online_reservation_system.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.reservation.online_reservation_system.entity.Cancallation;

public interface CancellationReposity extends JpaRepository<Cancallation, Long> {
}
