package com.hanahearing.experience.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.Optional;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 등록 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetExperienceCalendarReq {

	@Schema(description = "연월(필수)", example = "1999-09")
	@NotNull(message = "연월이 없습니다.")
	@NotEmpty(message = "연월이 없습니다.")
	private String month;

	@Schema(hidden = true)
	public LocalDate getStartAt() {
		return Optional.ofNullable(getMonth())
				.map(s -> YearMonth.parse(s, DateTimeFormatter.ofPattern("yyyy-MM")))
				.map(ym -> ym.atDay(1))
				.orElse(null);
	}

	@Schema(hidden = true)
	public LocalDate getEndAt() {
		return Optional.ofNullable(getMonth())
				.map(s -> YearMonth.parse(s, DateTimeFormatter.ofPattern("yyyy-MM")))
				.map(YearMonth::atEndOfMonth)
				.orElse(null);
	}

	@Schema(description = "가맹점 ID, 0이나 null일 경우 전체 검색")
	private Long franchiseId;
}
