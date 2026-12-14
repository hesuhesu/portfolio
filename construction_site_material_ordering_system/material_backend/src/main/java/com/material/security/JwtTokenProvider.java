package com.material.security;

import java.security.Key;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.dto.service.KakaoAuthService;
import com.material.user.auth.mapper.AuthMapper;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JwtTokenProvider {

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private Long expiration;

    private final AuthMapper authMapper;
    private final KakaoAuthService kakaoAuthService;

    private Key getSigningKey() {
        byte[] keyBytes = secret.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String generateToken(String username) {
        Map<String, Object> claims = new HashMap<>();
        return createToken(claims, username);
    }

    private String createToken(Map<String, Object> claims, String subject) {
        Date now = new Date();
        Date expirationDate = new Date(now.getTime() + expiration);

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(now)
                .setExpiration(expirationDate)
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    public Boolean validateToken(String token, String username) {
        final String extractedUsername = extractUsername(token);
        return (extractedUsername.equals(username) && !isTokenExpired(token));
    }
    
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token);
            return true;
        } catch (Exception e) {
            //log.error("Invalid JWT token: {}", e.getMessage());
            return false;
        }
    }
    
    public Authentication getAuthentication(String token) {

    	LoginRes loginRes = new LoginRes();
    	
        String uid = getIdFromToken(token); // 🔥 String 타입 uid 그대로 사용
        
        if(uid == null) {
        	throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN);
        }
        
        loginRes = authMapper.signInWithKakao(uid);
        
        if(loginRes == null) {
        	throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN);
        }

        return new UsernamePasswordAuthenticationToken(
        		loginRes,                 // principal: 사용자 식별자
                null,                // credentials 사용 안 함
                Collections.emptyList() // 권한 필요 없으면 빈 리스트
        );
    }
    
    public String getIdFromToken(String token) {
        return extractUsername(token); // subject
    }

}
