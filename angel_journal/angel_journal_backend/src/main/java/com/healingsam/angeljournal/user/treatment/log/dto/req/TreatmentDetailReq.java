package com.healingsam.angeljournal.user.treatment.log.dto.req;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentDetailRes;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;
import org.hibernate.validator.constraints.Length;

@Data
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class TreatmentDetailReq {

    // 🩺 보건지도
    @Schema(description = "보건지도 내용")
    @Length(max = 200, message = "보건지도 내용은 최대 200자 까지 가능합니다.")
    private String healthGuide;

    // 🛏 침상안정
    @Schema(description = "침상안정 시작 시간 (HH:mm 형식)")
    @Pattern(regexp = RegexPatterns.HOUR_MINUTE, message = "시간은 HH:MM 형식이어야 합니다.")
    private String bedRestStartTime;

    @Schema(description = "침상안정 종료 시간 (HH:mm 형식)")
    @Pattern(regexp = RegexPatterns.HOUR_MINUTE, message = "시간은 HH:MM 형식이어야 합니다.")
    private String bedRestEndTime;


    // 💢 통증척도
    @Schema(description = "통증척도 (0~10 범위의 정수)")
    @Min(value = 0, message = "통증척도는 0~10 범위만 가능합니다.")
    @Max(value = 10, message = "통증척도는 0~10 범위만 가능합니다.")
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

    public TreatmentDetailRes toRes() {
        TreatmentDetailRes res = new TreatmentDetailRes();

        res.setHealthGuide(this.healthGuide);
        res.setBedRestStartTime(this.bedRestStartTime);
        res.setBedRestEndTime(this.bedRestEndTime);
        res.setPainScale(this.painScale);
        res.setTTemperature(this.tTemperature);
        res.setPPressure(this.pPressure);
        res.setBpShrink(this.bpShrink);
        res.setBpRelax(this.bpRelax);
        res.setBreath(this.breath);

        return res;
    }

}
