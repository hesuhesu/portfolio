package com.healingsam.angeljournal.user.treatment.log.dto.res;

import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentInfoReq;
import io.swagger.v3.oas.annotations.media.Schema;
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
public class TreatmentRes {

    @Schema(description = "일지 기록 oid")
    private Integer diaryLogOid;

    @Schema(description = "증상 정보 리스트")
    private List<TreatmentInfoRes> treatmentInfoList = new ArrayList<>();

}
