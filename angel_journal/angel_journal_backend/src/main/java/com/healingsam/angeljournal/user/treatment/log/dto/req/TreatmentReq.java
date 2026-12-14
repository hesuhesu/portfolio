package com.healingsam.angeljournal.user.treatment.log.dto.req;

import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentRes;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentReq {

    @Schema(description = "일지 기록 oid")
    @NotNull(message = "일지 기록 정보(oid)가 누락되었습니다.")
    private Integer diaryLogOid;

    @Schema(description = "처치 정보 리스트")
    @Valid
//    @NotEmpty
    private List<TreatmentInfoReq> treatmentInfoList = new ArrayList<>();

    public TreatmentRes toRes() {

        TreatmentRes res = new TreatmentRes();

        res.setDiaryLogOid(this.diaryLogOid);

        List<TreatmentInfoRes> treatmentInfoResList = new ArrayList<>();
        for (TreatmentInfoReq treatmentInfoReq : this.treatmentInfoList) {
            TreatmentInfoRes infoRes = TreatmentInfoRes.builder()
                .treatment(treatmentInfoReq.getTreatment())
                .treatmentCode(treatmentInfoReq.getTreatmentCode())
                .medicineOid(treatmentInfoReq.getMedicineOid())
                .treatmentLogOid(treatmentInfoReq.getTreatmentLogOid())
                .treatmentDetail(treatmentInfoReq.getTreatmentDetail().toRes()).build();
            treatmentInfoResList.add(infoRes);
        }

        res.setTreatmentInfoList(treatmentInfoResList);

        return res;
    }
}
