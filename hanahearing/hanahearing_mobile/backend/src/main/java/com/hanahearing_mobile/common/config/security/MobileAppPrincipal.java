package com.hanahearing_mobile.common.config.security;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 모바일 JWT SecurityContext principal — 앱코드(code)만 식별 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MobileAppPrincipal {

	private String code;
}
