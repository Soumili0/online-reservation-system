// BOM cleaned
package com.reservation.online_reservation_system.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.reservation.online_reservation_system.dto.TrainSearchRequest;
import com.reservation.online_reservation_system.entity.Train;
import com.reservation.online_reservation_system.repository.TrainRepository;

@RestController
@RequestMapping("/api/trains")
@CrossOrigin(origins = "http://localhost:5173")
public class TrainController {

    private final TrainRepository trainRepository;

    public TrainController(TrainRepository trainRepository) {
        this.trainRepository = trainRepository;
    }

    @GetMapping
    public List<Train> getAllTrains() {
        return trainRepository.findAll();
    }

    @GetMapping("/search")
    public List<Train> searchTrains(
            @RequestParam(required = false) String source,
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) String classType) {
        
        List<Train> trains = trainRepository.findAll();
        
        return trains.stream()
            .filter(t -> source == null || t.getSource().equalsIgnoreCase(source))
            .filter(t -> destination == null || t.getDestination().equalsIgnoreCase(destination))
            .filter(t -> classType == null || t.getClassType().equalsIgnoreCase(classType))
            .collect(Collectors.toList());
    }

    @PostMapping
    public Train addTrain(@RequestBody Train train) {
        return trainRepository.save(train);
    }
}
