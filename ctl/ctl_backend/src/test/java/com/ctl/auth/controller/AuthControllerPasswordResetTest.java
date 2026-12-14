package com.ctl.auth.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.ctl.auth.service.AuthService;
import com.ctl.auth.service.PasswordResetService;
import com.ctl.security.JwtAuthenticationFilter;
import com.ctl.security.JwtTokenProvider;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(controllers = AuthController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("AuthController — 비밀번호 재설정 API")
class AuthControllerPasswordResetTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

    @MockBean
    private PasswordResetService passwordResetService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @MockBean
    private AuthenticationEntryPoint authenticationEntryPoint;

    @Test
    @DisplayName("POST /api/auth/password-reset/send-code — 200")
    void sendCode() throws Exception {
        doNothing().when(passwordResetService).sendVerificationCode(any());

        mockMvc.perform(post("/api/auth/password-reset/send-code")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "loginId": "hong12",
                                  "email": "hong@example.com"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        verify(passwordResetService).sendVerificationCode(any());
    }

    @Test
    @DisplayName("POST /api/auth/password-reset/verify-code — 200")
    void verifyCode() throws Exception {
        doNothing().when(passwordResetService).verifyVerificationCode(any());

        mockMvc.perform(post("/api/auth/password-reset/verify-code")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "loginId": "hong12",
                                  "code": "482910"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        verify(passwordResetService).verifyVerificationCode(any());
    }

    @Test
    @DisplayName("POST /api/auth/password-reset/confirm — 200")
    void confirmReset() throws Exception {
        doNothing().when(passwordResetService).confirmPasswordReset(any());

        mockMvc.perform(post("/api/auth/password-reset/confirm")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "loginId": "hong12",
                                  "code": "482910",
                                  "newPassword": "Pass1234!",
                                  "confirmPassword": "Pass1234!"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        verify(passwordResetService).confirmPasswordReset(any());
    }
}
