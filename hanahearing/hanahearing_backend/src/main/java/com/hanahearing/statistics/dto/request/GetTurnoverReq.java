package com.hanahearing.statistics.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.Optional;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Schema(description = "매출입 통계 가맹점 별 매출입 현황 목록 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GetTurnoverReq extends PaginationReq {

	@Schema(description = "가맹점ID (전체=-1, 본부=0 또는 9999, 특정 가맹점=해당 ID)")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = -1, message = "가맹점 ID가 올바르지 않습니다.")
	private Long franchiseId;

	@Schema(description = "기간 시작 연월, 빈 문자열이나 null일 경우 기간 시작 연월 지정 안함", example = "1999-09")
	private String startDate;

	@Schema(description = "기간 종료 연월, 빈 문자열이나 null일 경우 기간 종료 연월 지정 안함", example = "1999-09")
	private String endDate;

	@Schema(hidden = true)
	public LocalDate getStartAt() {
		return Optional.ofNullable(getStartDate())
				.filter(s -> !s.isBlank())
				.map(s -> YearMonth.parse(s, DateTimeFormatter.ofPattern("yyyy-MM")))
				.map(ym -> ym.atDay(1))
				.orElse(null);
	}

	@Schema(hidden = true)
	public LocalDate getEndAt() {
		return Optional.ofNullable(getEndDate())
				.filter(s -> !s.isBlank())
				.map(s -> YearMonth.parse(s, DateTimeFormatter.ofPattern("yyyy-MM")))
				.map(YearMonth::atEndOfMonth)
				.orElse(null);
	}

	@Schema(description = "차트 데이터 파라미터", hidden = true)
	private boolean chartFlag;

	@Schema(description = "유저 role", hidden = true)
	private String role;

}
