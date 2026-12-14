package com.hanahearing.experience.dto.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 동의서 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ExperienceAcceptanceData {

	@Schema(description = "체험 동의서 ID")
	private Long experienceAcceptanceId;

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "사용자 이름")
	private String name;

	@Schema(description = "사용자 성별")
	private String gender;

	@Schema(description = "사용자 생년월일")
	private LocalDate birth;

	@Schema(description = "사용자 연락처")
	private String userTel;

	@Schema(description = "사용자 주소")
	private String address;

	@Schema(description = "가족 연락처")
	private String familyTel;

	@Schema(description = "가족 관계")
	private String familyType;

	@Schema(description = "체험 시작일시")
	private LocalDate experienceStartAt;

	@Schema(description = "체험 종료일시")
	private LocalDate experienceEndAt;

	@Schema(description = "보청기 좌측 모델명")
	private String hearingAidModelLeft;

	@Schema(description = "보청기 좌측 시리얼번호")
	private String hearingAidModelLeftSerial;

	@Schema(description = "보청기 우측 시리얼번호")
	private String hearingAidModelRight;

	@Schema(description = "보청기 우측 모델명")
	private String hearingAidModelRightSerial;

	@Schema(description = "동의자 서명")
	private ExperienceFileData signature;

	@Schema(description = "동의 여부")
	private Boolean acceptFlag;

	@Schema(description = "법정대리인 이름")
	private String agentName;

	@Schema(description = "법정대리인 연락처")
	private String agentTel;

	@Schema(description = "법정대리인 관계")
	private String agentType;

	@Schema(description = "법정대리인 서명")
	private ExperienceFileData agentSignature;

	@Schema(description = "생성일자")
	private LocalDateTime createdAt;

	@Schema(description = "수정일자")
	private LocalDateTime updatedAt;

	@Schema(description = "동의자")
	private String consenter;

	@Schema(description = "작성일자")
	private LocalDate writtenAt;

	@JsonIgnore
	@Schema(hidden = true)
	private Long customerId;
}
