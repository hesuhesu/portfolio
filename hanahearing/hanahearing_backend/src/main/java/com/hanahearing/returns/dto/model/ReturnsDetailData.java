package com.hanahearing.returns.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.Objects;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "반품 상세 Data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ReturnsDetailData {

	@Schema(description = "반품 ID")
	private Long returnsId;

	@Schema(description = "반품 번호")
	private String returnsCode;

	@Schema(description = "담당자 ID")
	private Long managerId;

	@Schema(description = "담당자명")
	private String managerName;

	@Schema(description = "판매 ID, 공장 반품으로 반품 등록 되었을 경우에만 있음")
	private Long saleId;

	private Long experienceId;

	@Schema(description = "가맹점 ID, saleId가 있을 경우(공장 반품 된 건일 경우) sale Data에서 세팅됨")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "고객ID, 공장 반품일 때만 있음")
	private Long customerId;

	@Schema(description = "고객명, 공장 반품일 때만 있음")
	private String customerName;

	@Schema(description = "판매 번호, 공장 반품일 때만 있음")
	private String saleCode;

	@Schema(description = "판매일, 공장 반품일 때만 있음")
	private String saleDate;

	@Schema(description = "처리자 ID")
	private Long handlerId;

	@Schema(description = "처리자명")
	private String handlerName;

	@Schema(description = "반품 등록일시")
	private LocalDateTime returnsAt;

	@Schema(description = "반품 승인일시")
	private LocalDateTime returnsAcceptAt;

	@Schema(description = "반품 거절일시")
	private LocalDateTime returnsRejectAt;

	@Schema(description = "반품 후입금 처리일시")
	private LocalDateTime returnsDonePostpaidAt;

	@Schema(description = "반품 취소 일시")
	private LocalDateTime returnsCancelAt;

	@Schema(description = "반품 상태")
	public String getReturnsStatus() {
		if (returnsCancelAt != null) {
			return "취소";
		} else if (returnsDonePostpaidAt != null) {
			return "처리 완료";
		} else if (returnsRejectAt != null) {
			return "거절";
		} else if (returnsAcceptAt != null) {
			return "승인";
		} else if (returnsAt != null) {
			return "대기";
		} else {
			return "";
		}
	}

	@Schema(description = "반품 유형")
	private String returnsType;

	@Schema(description = "반품 유형명")
	public String getReturnsType() {
		if (Objects.equals(returnsType, "N")) {
			// NOTE: 일반반품이라는 표현 없애고 공장반품으로 통일(250919)
//			return "일반반품";
			return "공장반품";
		} else if (Objects.equals(returnsType, "F")) {
			return "공장반품";
		} else if (Objects.equals(returnsType, "M")) {
			return "제조사 취소";
		} else {
			return "";
		}
	}
}
