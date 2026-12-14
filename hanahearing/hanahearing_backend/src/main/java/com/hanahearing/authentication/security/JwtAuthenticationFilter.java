package com.hanahearing.authentication.security;

import com.hanahearing.domain.User;
import com.hanahearing.exception.TokenException;
import com.hanahearing.exception.enums.ExceptionCode;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.ContentCachingRequestWrapper;
import org.springframework.web.util.ContentCachingResponseWrapper;

@Slf4j
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

	private final TokenProvider tokenProvider;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
			FilterChain filterChain)
			throws ServletException, IOException {
		logRequest(request, response, filterChain);

		if (hasAccessToken(request)) { // 헤더에 토큰이 존재하는 경우
			String token = request.getHeader("Authorization").substring(7);

			if (!(token.equals("null") || token.isEmpty())) {
				Map<String, Object> tokenClaims = null;
				try {
					tokenClaims = tokenProvider.getClaimsFromToken(token);

				} catch (TokenException e) {
					filterChain.doFilter(request, response);
					return;
				} catch (Exception e) {
					filterChain.doFilter(request, response);
					return;
				}
//                Map<String, Object> tokenClaims = tokenProvider.getClaimsFromToken(token);

				if (tokenClaims == null) {
					throw new TokenException(ExceptionCode.INVALID_TOKEN);
				}

				User user = new User();
				user.setUserId(Integer.parseInt(tokenClaims.get("userId").toString()));
				user.setLoginId(tokenClaims.get("loginId").toString());
				user.setName(tokenClaims.get("name").toString());
				user.setEmail(tokenClaims.get("email").toString());
				user.setMobilePhone(tokenClaims.get("mobilePhone").toString());
				user.setRole(tokenClaims.get("role").toString());
				user.setStatus(tokenClaims.get("status").toString());
				user.setIsBoardExcluded(Boolean.valueOf(tokenClaims.get("isBoardExcluded").toString()));
				if (!"".equals(tokenClaims.get("franchiseIds"))) {
					user.setFranchiseIds(
							Arrays.asList(tokenClaims.get("franchiseIds").toString().split(",")).stream()
									.map(Integer::parseInt)
									.collect(Collectors.toList()));
				}

				// 제조사 ID 목록 설정 (여러 제조사 지원)
				if (tokenClaims.get("manufacturerIds") != null && !"".equals(
						tokenClaims.get("manufacturerIds").toString())) {
					user.setManufacturerIds(
							Arrays.asList(tokenClaims.get("manufacturerIds").toString().split(",")).stream()
									.map(Integer::parseInt)
									.collect(Collectors.toList()));
				}

				// 제조사명 목록 설정 (여러 제조사 지원)
				if (tokenClaims.get("manufacturerNames") != null && !"".equals(
						tokenClaims.get("manufacturerNames").toString())) {
					user.setManufacturerNames(
							Arrays.asList(tokenClaims.get("manufacturerNames").toString().split(",")));
				}

				UsernamePasswordAuthenticationToken authToken
						= new UsernamePasswordAuthenticationToken(user, null,
						null);

				SecurityContextHolder.getContext().setAuthentication(authToken);
			}
		}
		filterChain.doFilter(request, response);
	}

	@Override
	protected boolean shouldNotFilter(HttpServletRequest request) {
		String servletPath = request.getServletPath();
		String method = request.getMethod();

		// 가맹점 불러오는 api 필터 제외
		if ("GET".equalsIgnoreCase(method) && "/api/franchise".equals(servletPath)) {
			return true;
		}
		// login/reissue 등 — 액세스 JWT 검사 없음 (refresh는 AuthenticationService에서만 검증)
		if (servletPath != null && servletPath.startsWith("/api/auth/")) {
			return true;
		}
		// STT WebSocket 업그레이드 — 토큰 없이 허용 (SecurityConfig /ws/** permitAll과 동기)
		return servletPath != null && servletPath.startsWith("/ws/");
	}

	private boolean hasAccessToken(HttpServletRequest request) {
		String header = request.getHeader("Authorization");
		return header != null && header.startsWith("Bearer ");
	}

	private void logRequest(HttpServletRequest request,
			HttpServletResponse response,
			FilterChain filterChain) throws ServletException, IOException {
		ContentCachingRequestWrapper requestWrapper =
				new ContentCachingRequestWrapper(request);
		ContentCachingResponseWrapper responseWrapper =
				new ContentCachingResponseWrapper(response);

		long start = System.currentTimeMillis();
		long duration = System.currentTimeMillis() - start;

		String requestBody = new String(
				requestWrapper.getContentAsByteArray(),
				StandardCharsets.UTF_8
		);

		String responseBody = new String(
				responseWrapper.getContentAsByteArray(),
				StandardCharsets.UTF_8
		);

		log.info("[API LOG] {} {} status={} duration={}ms",
				request.getMethod(),
				request.getRequestURI(),
				response.getStatus(),
				duration
		);

		responseWrapper.copyBodyToResponse();
	}
}


