package com.hanahearing_mobile.myhearing.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** PC `Audiogram` 엔티티와 동일 JSON — GET audiogram/default */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AudiogramResponse {

	private Long audiogramId;
	private Long customerId;
	private LocalDateTime createdAt;
	private LocalDateTime updatedAt;

	@JsonProperty("rSrt")
	private Double rSrt;
	@JsonProperty("rMcl")
	private Double rMcl;
	@JsonProperty("rUcl")
	private Double rUcl;
	@JsonProperty("rWrsSpeechLv")
	private Double rWrsSpeechLv;
	@JsonProperty("rWrsSpeechScore")
	private Double rWrsSpeechScore;
	@JsonProperty("rWrsNoiseLv")
	private Double rWrsNoiseLv;
	@JsonProperty("rWrsNoiseScore")
	private Double rWrsNoiseScore;
	@JsonProperty("rSrsSpeechLv")
	private Double rSrsSpeechLv;
	@JsonProperty("rSrs")
	private Double rSrs;
	@JsonProperty("rSrsNoiseLv")
	private Double rSrsNoiseLv;
	@JsonProperty("rSrsNoiseScore")
	private Double rSrsNoiseScore;

	@JsonProperty("lSrt")
	private Double lSrt;
	@JsonProperty("lMcl")
	private Double lMcl;
	@JsonProperty("lUcl")
	private Double lUcl;
	@JsonProperty("lWrsSpeechLv")
	private Double lWrsSpeechLv;
	@JsonProperty("lWrsSpeechScore")
	private Double lWrsSpeechScore;
	@JsonProperty("lWrsNoiseLv")
	private Double lWrsNoiseLv;
	@JsonProperty("lWrsNoiseScore")
	private Double lWrsNoiseScore;
	@JsonProperty("lSrsSpeechLv")
	private Double lSrsSpeechLv;
	@JsonProperty("lSrs")
	private Double lSrs;
	@JsonProperty("lSrsNoiseLv")
	private Double lSrsNoiseLv;
	@JsonProperty("lSrsNoiseScore")
	private Double lSrsNoiseScore;

	@JsonProperty("auWrsSpeechLv")
	private Double auWrsSpeechLv;
	@JsonProperty("auWrsSpeechScore")
	private Double auWrsSpeechScore;
	@JsonProperty("auWrsNoiseLv")
	private Double auWrsNoiseLv;
	@JsonProperty("auWrsNoiseScore")
	private Double auWrsNoiseScore;
	@JsonProperty("auSrsSpeechLv")
	private Double auSrsSpeechLv;
	@JsonProperty("auSrs")
	private Double auSrs;
	@JsonProperty("auSrsNoiseLv")
	private Double auSrsNoiseLv;
	@JsonProperty("auSrsNoiseScore")
	private Double auSrsNoiseScore;

	@JsonProperty("rAidedWrsSpeechLv")
	private Double rAidedWrsSpeechLv;
	@JsonProperty("lAidedWrsSpeechLv")
	private Double lAidedWrsSpeechLv;
	@JsonProperty("rAidedWrsSpeechScore")
	private Double rAidedWrsSpeechScore;
	@JsonProperty("lAidedWrsSpeechScore")
	private Double lAidedWrsSpeechScore;
	@JsonProperty("rAidedWrsNoiseLv")
	private Double rAidedWrsNoiseLv;
	@JsonProperty("lAidedWrsNoiseLv")
	private Double lAidedWrsNoiseLv;
	@JsonProperty("rAidedWrsNoiseScore")
	private Double rAidedWrsNoiseScore;
	@JsonProperty("lAidedWrsNoiseScore")
	private Double lAidedWrsNoiseScore;
	@JsonProperty("rAidedSrsSpeechLv")
	private Double rAidedSrsSpeechLv;
	@JsonProperty("lAidedSrsSpeechLv")
	private Double lAidedSrsSpeechLv;
	@JsonProperty("rAidedSrs")
	private Double rAidedSrs;
	@JsonProperty("lAidedSrs")
	private Double lAidedSrs;
	@JsonProperty("rAidedSrsNoiseLv")
	private Double rAidedSrsNoiseLv;
	@JsonProperty("lAidedSrsNoiseLv")
	private Double lAidedSrsNoiseLv;
	@JsonProperty("rAidedSrsNoiseScore")
	private Double rAidedSrsNoiseScore;
	@JsonProperty("lAidedSrsNoiseScore")
	private Double lAidedSrsNoiseScore;

	@JsonProperty("auAidedWrsSpeechLv")
	private Double auAidedWrsSpeechLv;
	@JsonProperty("auAidedWrsSpeechScore")
	private Double auAidedWrsSpeechScore;
	@JsonProperty("auAidedWrsNoiseLv")
	private Double auAidedWrsNoiseLv;
	@JsonProperty("auAidedWrsNoiseScore")
	private Double auAidedWrsNoiseScore;
	@JsonProperty("auAidedSrsSpeechLv")
	private Double auAidedSrsSpeechLv;
	@JsonProperty("auAidedSrs")
	private Double auAidedSrs;
	@JsonProperty("auAidedSrsNoiseLv")
	private Double auAidedSrsNoiseLv;
	@JsonProperty("auAidedSrsNoiseScore")
	private Double auAidedSrsNoiseScore;

	private LocalDate inspectDt;
	private String remark;

	@JsonProperty("rClick")
	private String rClick;
	@JsonProperty("rShiftClick")
	private String rShiftClick;
	@JsonProperty("rUclClick")
	private String rUclClick;
	@JsonProperty("rMclClick")
	private String rMclClick;
	@JsonProperty("rClickMasking")
	private String rClickMasking;
	@JsonProperty("rShiftClickMasking")
	private String rShiftClickMasking;
	@JsonProperty("rUclClickMasking")
	private String rUclClickMasking;
	@JsonProperty("rFf")
	private String rFf;

	@JsonProperty("lClick")
	private String lClick;
	@JsonProperty("lShiftClick")
	private String lShiftClick;
	@JsonProperty("lUclClick")
	private String lUclClick;
	@JsonProperty("lMclClick")
	private String lMclClick;
	@JsonProperty("lClickMasking")
	private String lClickMasking;
	@JsonProperty("lShiftClickMasking")
	private String lShiftClickMasking;
	@JsonProperty("lUclClickMasking")
	private String lUclClickMasking;
	@JsonProperty("lFf")
	private String lFf;
}
