package com.material.security;

import java.util.ArrayList;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.mapper.AuthMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final AuthMapper authMapper;

    @Override
    public UserDetails loadUserByUsername(String userId) throws UsernameNotFoundException {

        LoginRes user = authMapper.signInWithKakao(userId);

        if (user == null) {
            throw new UsernameNotFoundException("User not found: " + userId);
        }

        return User.builder()
                .username(String.valueOf(user.getUid()))
                .password("")  // JWT 기반이라 비밀번호는 사용 안 함
                .authorities(new ArrayList<>()) 
                .build();
    }
}
