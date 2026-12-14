package com.hanahearing.hqinvoice.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HqInvoiceReq {

	@Schema(description = "본부 청구 ID(PK)")
	private Integer hqInvoiceId;


	@Schema(description = "가맹점 ID", required = true)
	private Integer franchiseId;

	@Schema(description = "청구 타입 / 1.주문, 2.수리, 3.기타", required = true)
	private String type;

	@Schema(description = "브랜드")
	private String brand;

	@Schema(description = "청구 내용", required = true)
	private String content;

	@Schema(description = "수량", example = "0")
	private Integer quantity;

	@Schema(description = "금액", example = "0")
	private Long amount;

	@Schema(description = "청구 기준 일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate invoiceDate;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "주문 ID")
	private Long ordersId;

	private Long ordersItemId;

	@Schema(description = "수리 ID")
	private Long repairId;

	@Schema(description = "세금계산서 고유키(관리키)")
	private String mgtKey;

	@Schema(description = "세금 유형(1:과세, 2:영세)")
	private Integer taxType;

	@Schema(description = "유저 id", hidden = true)
	private Integer userId;

	@Schema(description = "직접 등록 여부", hidden = true)
	private boolean directInsertFlag = true;

	@Schema(hidden = true)
	@JsonIgnore
	private Boolean payAvailableFlag = true;
}
