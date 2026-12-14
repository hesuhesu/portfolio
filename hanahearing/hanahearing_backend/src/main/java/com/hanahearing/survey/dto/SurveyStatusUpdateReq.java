package com.hanahearing.survey.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class SurveyStatusUpdateReq {


	@Schema(description = "설문 상태/ 0.대기중, 1.진행중, 2.완료")
	private int status;

}
