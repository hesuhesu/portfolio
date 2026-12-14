package com.hanahearing.sale.dto.model;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 등록 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertSaleBasicData {

	@Schema(description = "고객ID")
	@NotNull(message = "고객을 선택해주세요.")
	@Min(value = 1, message = "고객을 선택해주세요.")
	private Long customerId;

	@Schema(description = "가맹점ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@Schema(description = "판매일")
	@NotNull(message = "판매일을 입력해주세요.")
	private LocalDateTime saleDate;

	@Schema(description = "인도예정일")
	private LocalDate deliveryDate;

	@Schema(description = "코멘트")
	private String comment;

	@Schema(description = "판매ID", hidden = true)
	private Long saleId; // DB insert 후 useGeneratedKeys로 가져옴

	@Schema(description = "판매 상태", hidden = true)
	private String saleStatus = "PENDING";

	@Schema(description = "인도 완료 여부", hidden = true)
	private boolean isDelivered = false;

	@Schema(description = "담당자", hidden = true)
	private Long managerId; // user 정보에서 가져옴
}
