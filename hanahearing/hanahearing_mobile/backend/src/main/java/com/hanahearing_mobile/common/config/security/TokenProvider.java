package com.hanahearing_mobile.common.config.security;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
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
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/** 모바일 앱 JWT 발급·검증 (RS256) */
@Slf4j
@Component
@Profile("!test")
public class TokenProvider {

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
			log.error("JWT key initialization failed", e);
			throw new CommonException(CommonExceptionCode.GENERATE_TOKEN_FAILED);
		}
	}

	public String generateToken(MobileAppPrincipal principal, long expirationInSeconds) {
		Date now = new Date();

		Map<String, Object> subClaims = new HashMap<>();
		subClaims.put("code", principal.getCode());

		Claims claims = Jwts.claims();
		claims.put("claims", subClaims);
		claims.put("sub", principal.getCode());

		var builder = Jwts.builder()
				.setClaims(claims)
				.setIssuedAt(now);
		// expirationInSeconds <= 0 이면 exp 클레임 없음 = 만료 없음
		if (expirationInSeconds > 0) {
			builder.setExpiration(new Date(now.getTime() + expirationInSeconds * 1000));
		}
		return builder.signWith(privateKey, SignatureAlgorithm.RS256).compact();
	}

	public Map<String, Object> getClaimsFromToken(String token) {
		try {
			Claims claims = Jwts.parserBuilder()
					.setSigningKey(publicKey)
					.setAllowedClockSkewSeconds(5)
					.build()
					.parseClaimsJws(token)
					.getBody();

			@SuppressWarnings("unchecked")
			Map<String, Object> extractedClaims = (Map<String, Object>) claims.get("claims");
			if (extractedClaims == null) {
				throw new CommonException(CommonExceptionCode.MISSING_CLAIMS);
			}
			return extractedClaims;
		} catch (ExpiredJwtException e) {
			throw new CommonException(CommonExceptionCode.EXPIRED_TOKEN);
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
	}
}
