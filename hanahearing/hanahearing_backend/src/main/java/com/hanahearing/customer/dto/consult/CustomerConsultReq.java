package com.hanahearing.customer.dto.consult;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class CustomerConsultReq {



	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "검사일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate examDate;

	@Schema(description = "고객 연령대")
    @NotEmpty(message = "고객 연령대를 입력해 주세요")
	private String customerAge;
    
	@Schema(description = "고객 성별")
    @NotEmpty(message = "고객 성별")
	private String customerGender;

    @Schema(description = "주 호소사항")
    @NotEmpty(message = "주 호소사항을 입력해 주세요")
    private String mainComplaint;

    @Schema(description = "직업/근무환경")
    @NotEmpty(message = "직업/근무환경을 입력해 주세요")
    private String occupationEnvironment;

    @Schema(description = "과거 착용 경험")
    @NotEmpty(message = "과거 착용 경험을 입력해 주세요")
    private String previousExperience;

    @Schema(description = "특이사항")
    @NotEmpty(message = "특이사항을 입력해 주세요")
    private String specialNotes;

    @Schema(description = "청력 검사 결과")
    @NotEmpty(message = "청력 검사 결과를 입력해 주세요")
    private String hearingFindings;

}
