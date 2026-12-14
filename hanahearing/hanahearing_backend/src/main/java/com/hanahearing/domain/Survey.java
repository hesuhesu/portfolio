package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class Survey {

	@Schema(description = "설문 ID")
	private int surveyId;

	@Schema(description = "설문 제목")
	private String title;

	@Schema(description = "설문 상태/ 0.대기중, 1.진행중, 2.완료")
	private int status;

	@Schema(description = "설문 시작일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate startDate;

	@Schema(description = "설문 종료일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate endDate;

	@Schema(description = "설문 설명")
	private String description;

	@Schema(description = "질문 리스트")
	private List<SurveyQuestion> questionList;

}
