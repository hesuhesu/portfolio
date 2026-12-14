package com.hanahearing.account.postpaid.dto.response;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class SearchPostPaidData {

	@Schema(description = "본부 청구 ID(PK)")
	private Integer hqInvoiceId;
	@Schema(description = "센터 이름")
	private String centerName;
	@Schema(description = "타입명")
	private String typeName;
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
	@Schema(description = "미수금/납부완료")
	private String paidFlagName;
	@Schema(description = "비고")
	private String remark;

	private Boolean payAvailableFlag;


}
