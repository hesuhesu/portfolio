package com.hanahearing.authentication.security;

import com.hanahearing.domain.User;
import com.hanahearing.exception.TokenException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchiseprintauthority.dto.response.GetFranchisePrintAuthorityRes;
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
import java.util.List;
import java.util.Map;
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
			throw new TokenException(ExceptionCode.GENERATE_TOKEN_FAILED); /// 토큰 생성해주는 기본 키 생성 관련 실패
		}
	}

	public String generateToken(User user, long expirationInSeconds) {
		Date now = new Date();

		Date expiryDate = new Date(now.getTime() + expirationInSeconds * 1000);

		Long iat = now.getTime() / 1000;
		Long exp = iat + expirationInSeconds;

		Map<String, Object> headers = new HashMap<>();
		headers.put("alg", "RS256");

		Map<String, Object> subClaims = new HashMap<>();
		subClaims.put("userId", user.getUserId());
		subClaims.put("loginId", user.getLoginId());
		subClaims.put("name", user.getName());
		subClaims.put("email", user.getEmail());
		subClaims.put("mobilePhone", user.getMobilePhone());
		subClaims.put("role", user.getRole());
		subClaims.put("status", user.getStatus());
		subClaims.put("isBoardExcluded", user.getIsBoardExcluded() != null && user.getIsBoardExcluded());
		subClaims.put("franchiseIds",
				String.join(",", user.getFranchiseIds().stream().map(String::valueOf).toList()));
		// 제조사 ID 목록 추가 (여러 제조사 지원)
		if (user.getManufacturerIds() != null && !user.getManufacturerIds().isEmpty()) {
			subClaims.put("manufacturerIds",
					String.join(",", user.getManufacturerIds().stream().map(String::valueOf).toList()));
		}
		// 제조사명 목록 추가
		if (user.getManufacturerNames() != null && !user.getManufacturerNames().isEmpty()) {
			subClaims.put("manufacturerNames",
					String.join(",", user.getManufacturerNames()));
		}

		Claims claims = Jwts.claims();
		claims.put("aud",
				"https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit");
		claims.put("claims", subClaims);
		claims.put("exp", exp);
		claims.put("iat", iat);
		claims.put("iss", user.getUserId());
		claims.put("sub", user.getUserId());
		claims.put("uid", user.getUserId());

		return Jwts.builder()
				.setHeader(headers)
				.setClaims(claims)
				.setExpiration(expiryDate)
				.setIssuedAt(now)
				.signWith(privateKey, SignatureAlgorithm.RS256) /// RSA 키 사용
				.compact();
	}

	public String generateToken(User user, long expirationInSeconds,
			List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList) {
		Date now = new Date();

		Date expiryDate = new Date(now.getTime() + expirationInSeconds * 1000);

		Long iat = now.getTime() / 1000;
		Long exp = iat + expirationInSeconds;

		Map<String, Object> headers = new HashMap<>();
		headers.put("alg", "RS256");

		Map<String, Object> subClaims = new HashMap<>();
		subClaims.put("userId", user.getUserId());
		subClaims.put("loginId", user.getLoginId());
		subClaims.put("name", user.getName());
		subClaims.put("email", user.getEmail());
		subClaims.put("mobilePhone", user.getMobilePhone());
		subClaims.put("role", user.getRole());
		subClaims.put("status", user.getStatus());
		subClaims.put("isBoardExcluded", user.getIsBoardExcluded() != null && user.getIsBoardExcluded());
		subClaims.put("franchiseIds",
				String.join(",", user.getFranchiseIds().stream().map(String::valueOf).toList()));
		// 제조사 ID 목록 추가 (여러 제조사 지원)
		if (user.getManufacturerIds() != null && !user.getManufacturerIds().isEmpty()) {
			subClaims.put("manufacturerIds",
					String.join(",", user.getManufacturerIds().stream().map(String::valueOf).toList()));
		}
		// 제조사명 목록 추가
		if (user.getManufacturerNames() != null && !user.getManufacturerNames().isEmpty()) {
			subClaims.put("manufacturerNames",
					String.join(",", user.getManufacturerNames()));
		}

		Claims claims = Jwts.claims();
		claims.put("aud",
				"https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit");
		claims.put("claims", subClaims);
		claims.put("exp", exp);
		claims.put("iat", iat);
		claims.put("iss", user.getUserId());
		claims.put("sub", user.getUserId());
		claims.put("uid", user.getUserId());
		claims.put("printAuthorityList", getFranchisePrintAuthorityResList);

		return Jwts.builder()
				.setHeader(headers)
				.setClaims(claims)
				.setExpiration(expiryDate)
				.setIssuedAt(now)
				.signWith(privateKey, SignatureAlgorithm.RS256) /// RSA 키 사용
				.compact();
	}

	public Map<String, Object> getClaimsFromToken(String token) {
		try {
			Claims claims = Jwts.parserBuilder()
					.setSigningKey(publicKey) /// 공개키를 사용하여 토큰 검증,
					.setAllowedClockSkewSeconds(5)
					.build()
					.parseClaimsJws(token)
					.getBody();

			Map<String, Object> extractedClaims = (Map<String, Object>) claims.get("claims");

			if (extractedClaims == null) {
				throw new TokenException(ExceptionCode.MISSING_CLAIMS);
			}

			return extractedClaims;

		} catch (ExpiredJwtException e) {
			throw new TokenException(ExceptionCode.EXPIRED_TOKEN);
		} catch (Exception e) {
			throw new TokenException(ExceptionCode.INVALID_TOKEN);
		}
	}
}
