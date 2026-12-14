package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class CustomerExtraInfo {

	@Schema(description = "기타사항 ID")
	private Long customerExtraInfoId;



	@Schema(description = "기타사항 내용")
	private String infoValue;

}
