package com.hanahearing.sms.template.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
@Schema(name = "sms 저장 문구 조회 req")
public class FindSmsTemplatesReq {
	/// pagenation X인 페이지

	// TODO : 만약에 전체검색이 추가되어야 한다면 -1사용 고려
	@Schema(description = "가맹점 ID, 전체 X, 본부는 0", example = "0")
	@NotNull(message = "가맹점 ID는 null일 수 없습니다.")
	private Integer franchiseId;

	@Schema(description = "SMS 타입 R : 예약확인(Reservation), D : 상담 만족도(Discussion), C : 판매 기기 점검 안내"
			+ "(Check), W : 판매 보증 만료 안내(Warranty end), C2 : 체험 기기 점검 안내(Experience Check), W2 : 체험 보증 만료 안내(Experience Warranty end), N : 신규 상담 예약(New Consultation Reservation), B : 생일 문자(Birthday), S : 만족도 조사(Satisfaction), E : T 기간 만료 안내(Experience Expiry)"
			+ "전체검색은 X(삭제가 없을 수도 있어서)",
			example = "R")
	@NotNull(message = "유형이 필요합니다.")
	@NotEmpty(message = "유형이 필요합니다.")
	@Pattern(regexp = "^(R|D|C|W|C2|W2|N|B|S|E)$",
			message = "smsType은 R or D or C or W or C2 or W2 or N or B or S or E만 가능합니다.")
	private String smsType;

	@Schema(description = "내용 디폴트는 빈 값", example = " ")
	@NotNull(message = "keyword는 null일 수 없습니다.")
	private String keyword;
}
