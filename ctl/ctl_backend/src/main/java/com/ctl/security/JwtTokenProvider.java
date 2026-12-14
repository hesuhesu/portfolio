package com.ctl.security;

import com.ctl.auth.mapper.AuthMapper;
import com.ctl.auth.support.MemberAccountStatusValidator;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import com.ctl.common.model.Member;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.security.Key;
import java.util.Date;
import java.util.List;
import java.util.function.Function;

@Component
@RequiredArgsConstructor
public class JwtTokenProvider {

    private static final String TOKEN_TYPE_CLAIM = "type";
    private static final String TOKEN_TYPE_ACCESS = "access";
    private static final String TOKEN_TYPE_REFRESH = "refresh";

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private Long expiration;

    /** refresh 전용 secret — 미설정 시 access secret + suffix */
    @Value("${jwt.refresh-secret:}")
    private String refreshSecret;

    /** refresh 만료(ms) — 기본 7일 */
    @Value("${jwt.refresh-expiration:604800000}")
    private Long refreshExpiration;

    private final AuthMapper authMapper;
    private final MemberAccountStatusValidator memberAccountStatusValidator;

    private Key signingKey;
    private Key refreshSigningKey;

    @PostConstruct
    void initSigningKeys() {
        signingKey = Keys.hmacShaKeyFor(secret.getBytes());
        String resolvedRefreshSecret = StringUtils.hasText(refreshSecret)
                ? refreshSecret
                : secret + "-refresh";
        refreshSigningKey = Keys.hmacShaKeyFor(resolvedRefreshSecret.getBytes());
    }

    private Key getSigningKey() {
        return signingKey;
    }

    private Key getRefreshSigningKey() {
        return refreshSigningKey;
    }

    public String generateToken(
            String userId,
            String role,
            String identifyKey,
            String name
    ) {
        Date now = new Date();
        Date expirationDate = new Date(now.getTime() + expiration);

        return Jwts.builder()
                .setSubject(userId)
                .claim("role", role != null ? role : "0")
                .claim("identifyKey", identifyKey != null ? identifyKey : "")
                .claim("name", name != null ? name : "")
                .claim(TOKEN_TYPE_CLAIM, TOKEN_TYPE_ACCESS)
                .setIssuedAt(now)
                .setExpiration(expirationDate)
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public String generateRefreshToken(
            String userId,
            String role,
            String identifyKey,
            String name
    ) {
        Date now = new Date();
        Date expirationDate = new Date(now.getTime() + refreshExpiration);

        return Jwts.builder()
                .setSubject(userId)
                .claim("role", role != null ? role : "0")
                .claim("identifyKey", identifyKey != null ? identifyKey : "")
                .claim("name", name != null ? name : "")
                .claim(TOKEN_TYPE_CLAIM, TOKEN_TYPE_REFRESH)
                .setIssuedAt(now)
                .setExpiration(expirationDate)
                .signWith(getRefreshSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    /** refreshToken 검증 후 loginId(subject) 반환 */
    public String extractLoginIdFromRefreshToken(String token) {
        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(getRefreshSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();

            if (!TOKEN_TYPE_REFRESH.equals(claims.get(TOKEN_TYPE_CLAIM, String.class))) {
                throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
            }

            String loginId = claims.getSubject();
            if (loginId == null || loginId.isBlank()) {
                throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
            }
            return loginId;
        } catch (ExpiredJwtException e) {
            throw new CommonExceptions(ExceptionEnum.TOKEN_EXPIRED, HttpStatus.UNAUTHORIZED);
        } catch (CommonExceptions e) {
            throw e;
        } catch (Exception e) {
            throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
        }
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

    public Claims getClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public Authentication getAuthentication(String token) {
        Claims claims = getClaims(token);
        Member loginRes = new Member();

        String uid = getIdFromToken(token); // 🔥 String 타입 uid 그대로 사용
        String role = claims.get("role", String.class);

        List<GrantedAuthority> authorities = List.of(
                new SimpleGrantedAuthority("ROLE_" + role)
        );
        if(uid == null) {
            throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN);
        }

        loginRes = authMapper.signIn(uid)
                .orElseThrow(() -> new CommonExceptions(ExceptionEnum.INVALID_TOKEN));

        memberAccountStatusValidator.validateActive(loginRes);

        return new UsernamePasswordAuthenticationToken(
                loginRes,                 // principal: 사용자 식별자
                null,                // credentials 사용 안 함
                authorities // 권한 필요 없으면 빈 리스트
        );
    }

    public String getIdFromToken(String token) {
        return extractUsername(token); // subject
    }
}
