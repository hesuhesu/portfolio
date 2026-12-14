package com.hanahearing.domain;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "본부 청구")
public class HqInvoice {

	@Schema(description = "본부 청구 ID(PK)")
	private Integer hqInvoiceId;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "청구 타입")
	private String type;

	@Schema(description = "브랜드")
	private String brand;

	@Schema(description = "청구 내용")
	private String content;

	@Schema(description = "수량")
	private Integer quantity;

	@Schema(description = "금액")
	private Long amount;

	@Schema(description = "청구 기준 일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate invoiceDate;

	@Schema(description = "발행 여부")
	private Boolean issuedFlag;

	@Schema(description = "납부 여부")
	private Boolean paidFlag;

	@Schema(description = "발행일")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime issuedAt;

	@Schema(description = "납부일")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime paidAt;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "주문 ID")
	private Long ordersId;

	private Long ordersItemId;

	@Schema(description = "수리 ID")
	private Long repairId;

	@Schema(description = "생성일자")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime createdAt;

	@Schema(description = "수정일자")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime updatedAt;

	@Schema(description = "세금계산서 고유키(관리키)")
	private String mgtKey;

	@Schema(description = "세금 유형(1:과세, 2:영세)")
	private Integer taxType;

	@Schema(description = "센터 이름", hidden = true)
	private String centerName;
	@Schema(description = "타입명", hidden = true)
	private String typeName;

	@Schema(description = "유저 id", hidden = true)
	private Integer userId;

	@Schema(description = "담당자 ID")
	private Integer managerId;

	@Schema(hidden = true)
	@JsonIgnore
	private Boolean monthChanged = false;

	private Boolean payAvailableFlag;
}
