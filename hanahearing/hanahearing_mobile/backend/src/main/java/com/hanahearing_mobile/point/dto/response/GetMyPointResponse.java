package com.hanahearing_mobile.point.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 내 포인트 조회 응답 — 필드 확장 예정 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GetMyPointResponse {

	private Long balance;
}
