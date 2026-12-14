package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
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
@Schema(description = "본부 처리 내역")
public class HqProcessHistory {

	@Schema(description = "본부 처리 내역 ID(PK)")
	private Integer hqProcessHistoryId;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "구분 / 1.주문처리, 2.반품처리, 3.계정승인, 4.1:1문의, 5. 청구서처리")
	private String type;

	@Schema(description = "담당자 id")
	private Integer chargeId;

	@Schema(description = "처리 대상 PK")
	private Long typePk;

	@Schema(description = "생성 일자")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime createdAt;

	@Schema(description = "센터명",hidden = true)
	private String centerName;

	@Schema(description = "구분명", hidden = true)
	private String typeName;

	@Schema(description = "담당자명",hidden = true)
	private String chargeName;






}
