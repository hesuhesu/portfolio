package com.healingsam.angeljournal.user.authentication.security;

import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.TokenException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import io.jsonwebtoken.*;
import io.jsonwebtoken.SignatureAlgorithm;
import jakarta.annotation.PostConstruct;
import java.security.KeyFactory;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class TokenProvider {


    @Value("${jwt.base-key}")
    private String baseKey;

    @Value("${jwt.base-private-key}")
    private String base64PrivateKey;

    @Value("${jwt.base-public-key}")
    private String base64PublicKey;

    private PrivateKey privateKey;
    private PublicKey publicKey;

    @PostConstruct
    public void init() {
        try {
            byte[] privateKeyBytes = Base64.getDecoder().decode(base64PrivateKey);
            PKCS8EncodedKeySpec privateKeySpec = new PKCS8EncodedKeySpec(privateKeyBytes);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            this.privateKey = keyFactory.generatePrivate(privateKeySpec);

            byte[] publicKeyBytes = Base64.getDecoder().decode(base64PublicKey);
            X509EncodedKeySpec publicKeySpec = new X509EncodedKeySpec(publicKeyBytes);
            this.publicKey = keyFactory.generatePublic(publicKeySpec);
        } catch (Exception e) {
            throw new TokenException(
                ExceptionCode.GENERATE_TOKEN_FAILED, null); /// 토큰 생성해주는 기본 키 생성 관련 실패
        }
    }

    public String generateToken(Member ilgMember, G5Member bang1004Member,
        long expirationInSeconds) {
        Date now = new Date();

        Date expiryDate = new Date(now.getTime() + expirationInSeconds * 1000);

        Long iat = now.getTime() / 1000;
        Long exp = iat + expirationInSeconds;

        Map<String, Object> headers = new HashMap<>();
        headers.put("alg", "RS256");

        Map<String, Object> subClaims = new HashMap<>();
        subClaims.put("1004IlgUserOid", ilgMember.getOid());
        subClaims.put("1004bangUserOid", bang1004Member.getMbNo());
        subClaims.put("loginId", bang1004Member.getMbId());
        subClaims.put("schoolOid", ilgMember.getSchoolOid());
        subClaims.put("email", bang1004Member.getMbEmail());
        subClaims.put("level", bang1004Member.getMbLevel());
        subClaims.put("mobilePhone", bang1004Member.getMbHp());
        subClaims.put("name", bang1004Member.getMbName());

        Claims claims = Jwts.claims();
        claims.put("claims", subClaims);
        claims.put("exp", exp);
        claims.put("iat", iat);

        return Jwts.builder()
            .setHeader(headers)
            .setClaims(claims)
            .setExpiration(expiryDate)
            .setIssuedAt(now)
            .signWith(privateKey, SignatureAlgorithm.RS256) /// RSA 키 사용
            .compact();
    }

    public String generateToken(Member ilgMember, G5Member bang1004Member, SignInRes signInRes,
        Long expirationInSeconds, boolean isMaster) {

        Date now = new Date();

        Map<String, Object> headers = new HashMap<>();
        headers.put("alg", "RS256");

        Map<String, Object> subClaims = new HashMap<>();
        subClaims.put("1004IlgUserOid", ilgMember.getOid());
        subClaims.put("1004bangUserOid", bang1004Member.getMbNo());
        subClaims.put("loginId", bang1004Member.getMbId());
        subClaims.put("email", bang1004Member.getMbEmail());
        subClaims.put("level", bang1004Member.getMbLevel());
        subClaims.put("mobilePhone", bang1004Member.getMbHp());
        subClaims.put("name", bang1004Member.getMbName());
        subClaims.put("schoolList", signInRes.getSchoolList());
        subClaims.put("authLevel", signInRes.getAuthLevel());
        subClaims.put("adminYn", ilgMember.getAdminYn());
        subClaims.put("masterYn", isMaster ? "Y" : "N");

        List<String> adminList = signInRes.getSchoolList().stream().map(SchoolInfoRes::getAdminYn)
            .toList();

        subClaims.put("role", ilgMember.getAdminYn().equals("Y") ? "owner"
            : adminList.contains("Y") ? "admin" : "user");

        Claims claims = Jwts.claims();
        claims.put("claims", subClaims);

        JwtBuilder jwtBuilder = Jwts.builder();

        jwtBuilder
            .setHeader(headers)
            .setClaims(claims)
            .setIssuedAt(now)
            .setId(UUID.randomUUID().toString())
            .signWith(privateKey, SignatureAlgorithm.RS256); /// RSA 키 사용

        if (expirationInSeconds != null) {
            Date expiryDate = new Date(now.getTime() + expirationInSeconds);

            Long iat = now.getTime() / 1000;
            Long exp = iat + expirationInSeconds;

            subClaims.put("exp", exp);
            claims.put("exp", exp);
            claims.put("iat", iat);

            jwtBuilder.setExpiration(expiryDate);
        }

        return jwtBuilder.compact();
    }

    public Map<String, Object> getClaimsFromToken(String token, TokenType type) {
        try {
            Claims claims = Jwts.parserBuilder()
                .setSigningKey(publicKey)
                .setAllowedClockSkewSeconds(5)
                .build()
                .parseClaimsJws(token)
                .getBody();

            Map<String, Object> extractedClaims = (Map<String, Object>) claims.get("claims");

            if (extractedClaims == null) {
                throw new TokenException(ExceptionCode.MISSING_CLAIMS, type);
            }

            return extractedClaims;

        } catch (ExpiredJwtException e) {
            throw new TokenException(ExceptionCode.EXPIRED_TOKEN, type);
        } catch (Exception e) {
            throw new TokenException(ExceptionCode.INVALID_TOKEN, type);
        }
    }

    public boolean validateToken(String token, TokenType type) {
        try {
            // 토큰 파싱 (서명 검증 자동 수행)
            Jwts.parserBuilder()
                .setSigningKey(publicKey)
                .build()
                .parseClaimsJws(token);

            // 파싱이 성공했다면 유효한 토큰
            return true;
        } catch (ExpiredJwtException e) {
            throw new TokenException(ExceptionCode.TOKEN_EXPIRED, type);
        } catch (UnsupportedJwtException e) {
            throw new TokenException(ExceptionCode.TOKEN_UNSUPPORTED, type);
        } catch (MalformedJwtException e) {
            throw new TokenException(ExceptionCode.TOKEN_MALFORMED, type);
        } catch (SignatureException e) {
            throw new TokenException(ExceptionCode.TOKEN_SIGNATURE_INVALID, type);
        } catch (IllegalArgumentException e) {
            throw new TokenException(ExceptionCode.TOKEN_EMPTY, type);
        } catch (Exception e) {
            throw new TokenException(ExceptionCode.TOKEN_UNKNOWN, type);
        }
    }

    // 임시용 토큰 (비번 변경 등
    public String generateTmpToken(Map<String, Object> claims, long expirationInSeconds) {
        Date now = new Date();

        Date expiryDate = new Date(now.getTime() + expirationInSeconds);

        long iat = now.getTime() / 1000;
        Long exp = iat + expirationInSeconds;

        Map<String, Object> headers = new HashMap<>();
        headers.put("alg", "RS256");

        Map<String, Object> subClaims = new HashMap<>();
        subClaims.put("claims", claims);
        claims.put("exp", exp);
        claims.put("iat", iat);

        return Jwts.builder()
            .setHeader(headers)
            .setClaims(subClaims)
            .setExpiration(expiryDate)
            .setIssuedAt(now)
            .signWith(privateKey, SignatureAlgorithm.RS256) /// RSA 키 사용
            .compact();
    }
}
