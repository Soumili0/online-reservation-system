package com.reservation.online_reservation_system.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reservation.online_reservation_system.entity.Cancallation;
import com.reservation.online_reservation_system.repository.CancellationReposity;

@RestController
@RequestMapping("/api/cancellations")
@CrossOrigin(origins = "http://localhost:5173")
public class CancellationController {

    private final CancellationReposity cancellationReposity;

    public CancellationController(CancellationReposity cancellationReposity) {
        this.cancellationReposity = cancellationReposity;
    }

    @GetMapping
    public List<Cancallation> getAll() {
        return cancellationReposity.findAll();
    }
}
