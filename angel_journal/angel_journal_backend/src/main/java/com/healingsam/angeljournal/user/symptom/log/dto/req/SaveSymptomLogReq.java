package com.healingsam.angeljournal.user.symptom.log.dto.req;

import com.healingsam.angeljournal.user.symptom.dto.req.SymptomInfoReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import javax.swing.JSpinner.DateEditor;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaveSymptomLogReq {

    @Schema(hidden = true)
    private Integer symptomLogOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "일지 로그 OID", example = "1234")
    @NotNull(message = "일지 로그 정보(oid)가 누락되었습니다.")
    private Integer diaryLogOid;

    @Schema(description = "증상 목록")
    @NotEmpty(message = "증상 목록을 선택해주세요.")
    @Valid
    private List<SymptomInfoReq> symptomList;
}
