package com.hanahearing.sms.scheduled.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(name = "sms 예약 발송 목록 조회 req")
public class GetSmsScheduledReq extends PaginationReq {

	@Schema(description = "가맹점ID", example = "1")
	@NotNull(message = "가맹점ID는 필수입니다.")
	@Min(value = 1, message = "가맹점ID는 필수입니다.")
	private Integer franchiseId;

	@Schema(description = "SMS 타입 R : 예약확인(Reservation), D : 상담 만족도(Discussion), C : 판매 기기 점검 안내"
			+ "(Check), W : 판매 보증 만료 안내(Warranty end), C2 : 체험 기기 점검 안내(Experience Check), W2 : 체험 보증 만료 안내(Experience Warranty end), N : 신규 상담 예약(New Consultation Reservation), B : 생일 문자(Birthday), S : 만족도 조사(Satisfaction), E : T 기간 만료 안내(Experience Expiry)"
			+ "전체검색은 X(삭제가 없을 수도 있어서)",
			example = "R")
	@NotNull(message = "유형이 필요합니다.")
	@NotEmpty(message = "유형이 필요합니다.")
	@Pattern(regexp = "^(R|D|C|W|C2|W2|N|B|S|E)$",
			message = "smsType은 R or D or C or W or C2 or W2 or N or B or S or E만 가능합니다.")
	private String type;

	@Schema(description = "발송예정일자 시작일")
	private String startAt;

	@Schema(description = "발송예정일자 종료일")
	private String endAt;

	@Schema(description = "검색어")
	private String keyword;
}
