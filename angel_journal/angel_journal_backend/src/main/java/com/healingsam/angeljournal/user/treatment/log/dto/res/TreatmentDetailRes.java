package com.healingsam.angeljournal.user.treatment.log.dto.res;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class TreatmentDetailRes {

    // 🩺 보건지도
    @Schema(description = "보건지도 내용")
    private String healthGuide;

    // 🛏 침상안정
    @Schema(description = "침상안정 시작 시간 (HH:mm 형식)")
    private String bedRestStartTime;

    @Schema(description = "침상안정 종료 시간 (HH:mm 형식)")
    private String bedRestEndTime;

    // 💢 통증척도
    @Schema(description = "통증척도 (1~10 범위의 정수)")
    private Integer painScale;

    // 🌡 V/S 측정
    @Schema(description = "VS - T 체온 (Temperature, °C)", example = "36.5")
    @JsonProperty(value = "tTemperature")
    private String tTemperature;

    @Schema(description = "VS - P 맥박")
    @JsonProperty(value = "pPressure")
    private String pPressure;

    @Schema(description = "VS - BP 혈압 수축")
    private String bpShrink;

    @Schema(description = "VS - BP 혈압 이완")
    private String bpRelax;

    @Schema(description = "VS - R 호흡")
    private String breath;

}
