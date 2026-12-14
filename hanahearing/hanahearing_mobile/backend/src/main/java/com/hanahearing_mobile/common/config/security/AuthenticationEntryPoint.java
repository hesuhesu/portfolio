package com.hanahearing_mobile.common.config.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing_mobile.common.CommonResponse;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Component;

@Component
@Profile("!test")
@RequiredArgsConstructor
public class AuthenticationEntryPoint implements
		org.springframework.security.web.AuthenticationEntryPoint {

	private final ObjectMapper objectMapper;

	@Override
	public void commence(
			HttpServletRequest request,
			HttpServletResponse response,
			AuthenticationException authException) throws IOException, ServletException {

		CommonExceptionCode invalidToken = CommonExceptionCode.INVALID_TOKEN;
		CommonResponse<Void> body = CommonResponse.<Void>builder()
				.code(invalidToken.getCode())
				.message(invalidToken.getMessage())
				.build();

		response.setStatus(invalidToken.getHttpStatus().value());
		response.setContentType(MediaType.APPLICATION_JSON_VALUE);
		response.setCharacterEncoding("UTF-8");

		try (ServletOutputStream out = response.getOutputStream()) {
			objectMapper.writeValue(out, body);
			out.flush();
		}
	}
}
