package com.hanahearing.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Audiogram {
    private Long audiogramId; // pk autoincrement
    private Long customerId; // fk
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();

    // 참고사항입력 : 오른쪽
    @JsonProperty("rSrt")
    private double rSrt = 0;
    @JsonProperty("rMcl")
    private double rMcl = 0;
    @JsonProperty("rUcl")
    private double rUcl = 0;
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

    // 참고사항입력 : 왼쪽
    @JsonProperty("lSrt")
    private double lSrt = 0;
    @JsonProperty("lMcl")
    private double lMcl = 0;
    @JsonProperty("lUcl")
    private double lUcl = 0;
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

    // 어음청력 AU(양이) — Unaided(전)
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

    // 어음청력 Aided(후) — R/L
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

    // 어음청력 AU(양이) — Aided(후)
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

    private LocalDate inspectDt; // 청력검사일
    private String remark = ""; // 비고

    // 그래프 값은 11개까지 갖는다
    // 그래프 값 : 오른쪽
    @JsonProperty("rClick")
    private String rClick = ",,,,,,,,,,"; // 기도
    @JsonProperty("rShiftClick")
    private String rShiftClick = ",,,,,,,,,,"; // 골도
    @JsonProperty("rUclClick")
    private String rUclClick = ",,,,,,,,,,"; // ucl
    @JsonProperty("rMclClick")
    private String rMclClick = ",,,,,,,,,,"; // mcl (오디오차트, 어음검사 rMcl과 무관)
    @JsonProperty("rClickMasking")
    private String rClickMasking = ",,,,,,,,,,"; // 기도(마스킹)
    @JsonProperty("rShiftClickMasking")
    private String rShiftClickMasking = ",,,,,,,,,,"; // 골도(마스킹)
    @JsonProperty("rUclClickMasking")
    private String rUclClickMasking = ",,,,,,,,,,"; // ucl(마스킹)
    @JsonProperty("rFf")
    private String rFf = ",,,,,,,,,,"; // ff(aided)

    // 그래프 값 : 왼쪽
    @JsonProperty("lClick")
    private String lClick = ",,,,,,,,,,"; // 기도
    @JsonProperty("lShiftClick")
    private String lShiftClick = ",,,,,,,,,,"; // 골도
    @JsonProperty("lUclClick")
    private String lUclClick = ",,,,,,,,,,"; // ucl
    @JsonProperty("lMclClick")
    private String lMclClick = ",,,,,,,,,,"; // mcl (오디오차트, 어음검사 lMcl과 무관)
    @JsonProperty("lClickMasking")
    private String lClickMasking = ",,,,,,,,,,"; // 기도(마스킹)
    @JsonProperty("lShiftClickMasking")
    private String lShiftClickMasking = ",,,,,,,,,,"; // 골도(마스킹)
    @JsonProperty("lUclClickMasking")
    private String lUclClickMasking = ",,,,,,,,,,"; // ucl(마스킹)
    @JsonProperty("lFf")
    private String lFf = ",,,,,,,,,,"; // ff(unaided)

    /**
     * 그래프 문자열 위생 처리. 숫자·쉼표·x/X(NR)만 남긴다.
     */
    public void cleanupGraphData() {
        rClick = sanitizeGraphField(rClick);
        rShiftClick = sanitizeGraphField(rShiftClick);
        rUclClick = sanitizeGraphField(rUclClick);
        rMclClick = sanitizeGraphField(rMclClick);
        rClickMasking = sanitizeGraphField(rClickMasking);
        rShiftClickMasking = sanitizeGraphField(rShiftClickMasking);
        rUclClickMasking = sanitizeGraphField(rUclClickMasking);
        rFf = sanitizeGraphField(rFf);

        lClick = sanitizeGraphField(lClick);
        lShiftClick = sanitizeGraphField(lShiftClick);
        lUclClick = sanitizeGraphField(lUclClick);
        lMclClick = sanitizeGraphField(lMclClick);
        lClickMasking = sanitizeGraphField(lClickMasking);
        lShiftClickMasking = sanitizeGraphField(lShiftClickMasking);
        lUclClickMasking = sanitizeGraphField(lUclClickMasking);
        lFf = sanitizeGraphField(lFf);
    }

    /** 허용: 숫자, 쉼표, NR 마커 x/X */
    private static String sanitizeGraphField(String value) {
        return Optional.ofNullable(value).orElse(",,,,,,,,,,").replaceAll("[^,0-9xX]", "");
    }
}
