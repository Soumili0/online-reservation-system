// BOM cleaned
package com.reservation.online_reservation_system.security;

import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Override
    public org.springframework.security.core.userdetails.UserDetails loadUserByUsername(
            String username) {
        throw new UnsupportedOperationException("User details support is not enabled yet.");
    }
}
