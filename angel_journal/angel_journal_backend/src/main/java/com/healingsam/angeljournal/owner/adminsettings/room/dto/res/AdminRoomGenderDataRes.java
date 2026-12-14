package com.healingsam.angeljournal.owner.adminsettings.room.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보건실 이용현황 성별별 데이터")
public class AdminRoomGenderDataRes {

    @Schema(description = "성별 (M: 남, F: 여, 계: 전체, 빈 문자열: 기타)", example = "M")
    private String gender;

    @Schema(description = "A 증상 건수", example = "16")
    @JsonProperty("A")
    private Integer A;

    @Schema(description = "B 증상 건수", example = "8")
    @JsonProperty("B")
    private Integer B;

    @Schema(description = "C 증상 건수", example = "5")
    @JsonProperty("C")
    private Integer C;

    @Schema(description = "D 증상 건수", example = "2")
    @JsonProperty("D")
    private Integer D;

    @Schema(description = "E 증상 건수", example = "2")
    @JsonProperty("E")
    private Integer E;

    @Schema(description = "F 증상 건수", example = "2")
    @JsonProperty("F")
    private Integer F;

    @Schema(description = "G 증상 건수", example = "5")
    @JsonProperty("G")
    private Integer G;

    @Schema(description = "H 증상 건수", example = "5")
    @JsonProperty("H")
    private Integer H;

    @Schema(description = "I 증상 건수", example = "2")
    @JsonProperty("I")
    private Integer I;

    @Schema(description = "J 증상 건수", example = "4")
    @JsonProperty("J")
    private Integer J;

    @Schema(description = "K 증상 건수", example = "3")
    @JsonProperty("K")
    private Integer K;

    @Schema(description = "L 증상 건수", example = "1")
    @JsonProperty("L")
    private Integer L;

    @Schema(description = "M 증상 건수", example = "10")
    @JsonProperty("M")
    private Integer M;

    @Schema(description = "N 증상 건수", example = "1")
    @JsonProperty("N")
    private Integer N;

    @Schema(description = "O 증상 건수", example = "0")
    @JsonProperty("O")
    private Integer O;

    @Schema(description = "P 증상 건수", example = "0")
    @JsonProperty("P")
    private Integer P;

    // HOSPITAL: 병원이송 컬럼 제거
    // @Schema(description = "병원이송 건수", example = "2")
    // private Integer HOSPITAL;

    @Schema(description = "전체 합계", example = "68")
    private Integer total;
}
