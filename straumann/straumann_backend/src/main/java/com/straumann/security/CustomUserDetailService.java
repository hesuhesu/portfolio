package com.straumann.security;

import com.straumann.user.auth.mapper.AuthMapper;
import com.straumann.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
@RequiredArgsConstructor
public class CustomUserDetailService implements UserDetailsService {

    private final AuthMapper authMapper;

    @Override
    public UserDetails loadUserByUsername(String userId) throws UsernameNotFoundException {

        LoginRes user = authMapper.signIn(userId).orElseThrow(
                () -> new UsernameNotFoundException("User not found: " + userId)
        );

        return User.builder()
                .username(String.valueOf(user.getUid()))
                .password("")  // JWT 기반이라 비밀번호는 사용 안 함
                .authorities(new ArrayList<>())
                .build();
    }
}