package com.healingsam.angeljournal.user.treatment.log.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentDetailReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentInfoRes {

    @Schema(description = "처치 기록 oid")
    private Integer treatmentLogOid;

    @Schema(description = "의약품 oid", example = "1234567")
    private String medicineOid;

    @Schema(description = "처치 code", example = "A")
    private String treatmentCode;

    @Schema(description = "처치 내용(드레싱, 타이레놀, 직접 입력한 내용 등등)", example = "드레싱")
    private String treatment;

    @Schema(description = "처치 상세 내용(통증척도, VS 등의 경우")
    private TreatmentDetailRes treatmentDetail;

    @Schema(hidden = true)
    @JsonIgnore
    private String treatmentDetailJson;

    @Schema(description = "수기 입력 여부(Y/N)")
    private YN treatmentHandwritingYn;

    public void setDetail() {
        if (treatmentDetailJson != null && !treatmentDetailJson.isEmpty()) {
            this.treatmentDetail = MapperUtils.toObject(treatmentDetailJson,
                TreatmentDetailRes.class);
        }
    }
}
