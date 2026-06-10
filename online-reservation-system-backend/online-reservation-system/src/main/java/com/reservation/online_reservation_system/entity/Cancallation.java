// BOM cleaned
package com.reservation.online_reservation_system.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cancellations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Cancallation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pnrNumber;

    private String reason;

    private String cancelledBy;

    private String cancellationDate;
}
