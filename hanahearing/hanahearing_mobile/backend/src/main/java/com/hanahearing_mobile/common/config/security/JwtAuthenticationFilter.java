package com.hanahearing_mobile.common.config.security;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/** Bearer JWT → MobileAppPrincipal SecurityContext 설정 */
@Component
@Profile("!test")
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

	private final TokenProvider tokenProvider;

	@Override
	protected void doFilterInternal(
			HttpServletRequest request,
			HttpServletResponse response,
			FilterChain filterChain) throws ServletException, IOException {

		if (hasAccessToken(request)) {
			String token = request.getHeader("Authorization").substring(7);
			if (!token.isEmpty() && !"null".equals(token)) {
				try {
					Map<String, Object> claims = tokenProvider.getClaimsFromToken(token);
					MobileAppPrincipal principal = fromClaims(claims);
					UsernamePasswordAuthenticationToken authToken =
							new UsernamePasswordAuthenticationToken(principal, null, null);
					// getContext()는 deferred context 해석 중 재귀(StackOverflow) 유발 가능
					SecurityContext context = SecurityContextHolder.createEmptyContext();
					context.setAuthentication(authToken);
					SecurityContextHolder.setContext(context);
				} catch (CommonException e) {
					filterChain.doFilter(request, response);
					return;
				} catch (Exception e) {
					filterChain.doFilter(request, response);
					return;
				}
			}
		}
		filterChain.doFilter(request, response);
	}

	@Override
	protected boolean shouldNotFilter(HttpServletRequest request) {
		String servletPath = request.getServletPath();
		if (servletPath == null) {
			return false;
		}
		if (servletPath.startsWith("/api/auth/") || servletPath.startsWith("/ws/")) {
			return true;
		}
		// SPA·정적 HTML(/splash 등) — Bearer 헤더가 있어도 JWT 필터 생략(페이지 로드용)
		return !servletPath.startsWith("/api/");
	}

	private boolean hasAccessToken(HttpServletRequest request) {
		String header = request.getHeader("Authorization");
		return header != null && header.startsWith("Bearer ");
	}

	private MobileAppPrincipal fromClaims(Map<String, Object> claims) {
		if (claims.get("code") == null || claims.get("code").toString().isBlank()) {
			throw new CommonException(CommonExceptionCode.MISSING_CLAIMS);
		}
		return MobileAppPrincipal.builder()
				.code(claims.get("code").toString())
				.build();
	}
}
