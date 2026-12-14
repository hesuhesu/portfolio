package com.hanahearing_mobile.point.controller;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.authentication;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.common.exception.GlobalExceptionHandler;
import com.hanahearing_mobile.point.dto.response.GetMyPointResponse;
import com.hanahearing_mobile.point.service.PointService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

@WebMvcTest(controllers = PointController.class)
@Import(GlobalExceptionHandler.class)
@AutoConfigureMockMvc(addFilters = false)
class PointControllerTest {

	private static final String APP_CODE = "ABC";

	@Autowired
	private WebApplicationContext context;

	private MockMvc securedMockMvc;

	@MockitoBean
	private PointService pointService;

	@BeforeEach
	void setUp() {
		securedMockMvc = MockMvcBuilders.webAppContextSetup(context)
				.apply(springSecurity())
				.build();
	}

	@Test
	void getMyPoint_withMobileAppPrincipal_returnsBalance() throws Exception {
		MobileAppPrincipal principal = MobileAppPrincipal.builder()
				.code(APP_CODE)
				.build();
		when(pointService.getMyPoint(APP_CODE))
				.thenReturn(GetMyPointResponse.builder().balance(1200L).build());

		securedMockMvc.perform(get("/api/point/my")
						.with(authentication(new UsernamePasswordAuthenticationToken(principal, null, null))))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.balance").value(1200));

		verify(pointService).getMyPoint(APP_CODE);
	}
}
