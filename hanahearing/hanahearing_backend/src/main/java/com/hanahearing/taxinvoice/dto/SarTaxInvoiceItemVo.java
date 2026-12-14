package com.hanahearing.taxinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SarTaxInvoiceItemVo {

	private int id;

	@Schema(description = "1: 매출 / 2: 매입", example = "0")
	private int type;

	@Schema(description = "예상 금액")
	private BigDecimal expectPrice;

	@Schema(description = "국세청 승인번호")
	private String ntssendKey;

	@Schema(description = "공급일자 (YYYYMMDD 형식)")
	private String purchaseExpiry;

	@Schema(description = "품목")
	private String name;

	@Schema(description = "규격")
	private String information;

	@Schema(description = "수량 (소수점 2자리 허용)")
	private String chargeableUnit;

	@Schema(description = "단가 (소수점 2자리 허용)")
	private String unitPrice;

	@Schema(description = "공급가액 (소수점 불가)")
	private String amount;

	@Schema(description = "세액 (소수점 불가)")
	private String tax;

	@Schema(description = "비고")
	private String description;

	@Schema(description = "프로젝트 id", example = "0")
	private int projectId;

	@Schema(description = "프로젝트명")
	private String projectName;

	@Schema(description = "상대 측 회사명")
	private String opponentBname;

	@Schema(description = "상대 측 사업자등록번호")
	private String opponentBno;

	@Schema(description = "커스텀 데이터 여부")
	private boolean newFlag;

	@Schema(description = "데이터 삭제 여부")
	private boolean deleteFlag;

}
