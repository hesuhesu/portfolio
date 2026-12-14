package com.hanahearing.franchise.dto;


import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SmsTemplateUpsert {

	private String smsType;     // R/D/C/W
	private String content;     // 기본 문구
	private Integer franchiseId;
	private String title;       // 기본 제목
	private Boolean isEnable;   // 기본 활성 여부(필요시 정책대로)

}
