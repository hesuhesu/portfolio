package com.hanahearing.authentication.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.exception.TokenException;
import com.hanahearing.exception.enums.ExceptionCode;
import jakarta.servlet.ServletOutputStream;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Component;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class AuthenticationEntryPoint implements
    org.springframework.security.web.AuthenticationEntryPoint {

  @Override
  public void commence(HttpServletRequest request, HttpServletResponse response,
      AuthenticationException authException) throws IOException, ServletException {
    ObjectMapper objectMapper = new ObjectMapper();

    TokenException tokenException = new TokenException(ExceptionCode.INVALID_TOKEN);

    Map<String, Object> resultMap = new HashMap<>();
    resultMap.put("code", tokenException.getCode());
    resultMap.put("message", tokenException.getMessage());

    final String ACCESS_TOKEN = "accessToken";
    if (request.getAttribute(ACCESS_TOKEN) != null) {
      resultMap.put(ACCESS_TOKEN, request.getAttribute(ACCESS_TOKEN));
    }

    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
    response.setContentType(MediaType.APPLICATION_JSON_VALUE);
    response.setCharacterEncoding("UTF-8");

    try (ServletOutputStream out = response.getOutputStream()) {
      objectMapper.writeValue(out, resultMap);
      out.flush();
    }
  }
}
