package com.hanahearing.customer.dto.middle;

import io.swagger.v3.oas.annotations.media.Schema;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Objects;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "고객관리 상담, 판매, 수리 예약 등 카드 검색 req(일정관리에서도 사용)")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetCustomerMiddleCardReq {

	@Schema(description = "가맹점 id, 일정관리(필수X)에서만 사용")
	private Long franchiseId;

	@Schema(description = "고객 id, 고객관리에서만 필수적으로 사용")
	private Long customerId;

	@Schema(description = "직원 id, 일정관리에서만 필수적으로 사용")
	private Long userId;

	@Schema(description = """
			선택한 메뉴,
			0-고객관리 전체, 1-예약, 2-상담,
			3-판매(sale 카드 + sale_at 있는 체험 카드), 4-수리, 5-체험, 6-전화,
			7-일정관리 전체, 8-일정관리 판매+체험(sale_at 체험 포함), 9-메모, 10-청취기록
			""")
	private String tab;

	@Schema(description = "검색어\nplaceholder = 제목, 내용, 담당자")
	private String keyword;

	@Schema(description = "지정 일자(YYYY-MM-DD), 일정관리에서만 필수적으로 사용")
	private String date;
	private String startDate;
	private String endDate;

	public String getKeyword() {
		return URLDecoder.decode(Objects.requireNonNullElse(keyword, ""), StandardCharsets.UTF_8);
	}
}
