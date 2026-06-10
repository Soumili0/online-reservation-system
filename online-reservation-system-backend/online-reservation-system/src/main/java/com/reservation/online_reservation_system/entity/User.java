// BOM cleaned
package com.reservation.online_reservation_system.entity;

import com.reservation.online_reservation_system.enums.Role;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String phoneNumber;

    private String city;

    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;
}
