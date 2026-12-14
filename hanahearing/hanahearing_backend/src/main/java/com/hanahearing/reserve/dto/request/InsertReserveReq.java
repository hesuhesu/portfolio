package com.hanahearing.reserve.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "예약 등록 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertReserveReq {

	@Schema(description = "예약 ID", hidden = true)
	private Long reserveId;

	@Schema(description = "고객 ID")
	@NotNull(message = "고객 ID가 없습니다.")
	@Min(value = 1, message = "고객 ID가 없습니다.")
	private Long customerId;

	@Schema(description = "담당자 ID")
	@NotNull(message = "담당자 ID가 없습니다.")
	@Min(value = 1, message = "담당자 ID가 없습니다.")
	private Long managerId;

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@Schema(description = "예약 일시")
	@NotNull(message = "예약 일시가 없습니다.")
	private LocalDateTime reserveAt;

	@Schema(description = "예약 종료 일시")
	@NotNull(message = "예약 종료 일시가 없습니다.")
	private LocalDateTime reserveEndAt;

	@Schema(
			description =
					"예약 목적 / 1-일반-일반, 2-일반-신규상담, 3-착용, 4-착용검사, 5-수리, 6-출장, 7-구매, 8-기록상담, 9-실이측정, 10-정기관리, 11-소리조절")
	@NotNull(message = "예약 목적이 없습니다.")
	@Min(value = 1, message = "예약 목적이 올바르지 않습니다.")
	@Max(value = 11, message = "예약 목적이 올바르지 않습니다.")
	private Long purpose;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "선택한 보유 보청기 ID")
	private List<Long> hearingAidIdList;

	Boolean isSkipSend = false;
}
