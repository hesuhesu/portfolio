package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class UnmappedHearingAid {


	private Long unmappedHearingAidId;

	@Schema(description = "고객명")
	private String customerName;
	@Schema(description = "가맹점 id")
	private Integer franchiseId;
	@Schema(description = "모델명")
	private String modelName;
	@Schema(description = "발생일")
	private LocalDate occurredAt;
	@Schema(description = "방향")
	private String earSide;

	@Schema(description = "센터명",hidden = true)
	private String centerName;

}
