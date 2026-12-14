package com.hanahearing.call.history.dto.req;

import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Schema(description = "일정 우측 캘린더 내용 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetCallHistoryCalendarReq {

	@Schema(description = "가맹점 id, 0이나 null일 경우 전체조회")
    @JsonSetter(nulls = Nulls.SKIP)
	private Long franchiseId;

	@NotEmpty(message = "일자가 없습니다.")
	private String date;
}
