package com.healingsam.angeljournal.user.treatment.log.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentInfoReq {

    @Schema(hidden = true)
    private Integer treatmentLogOid;

    @Schema(hidden = true)
    private Integer diaryLogOid;

    @Schema(description = "의약품 oid(처치 목록 데이터의 codeInfoList.code 값. 의약품일 때만 입력)", example = "1234567")
    private String medicineOid;

    @Schema(description = "치료 code(처치 목록 데이터의 codeInfoList.code값. 일반 처치 데이터(의약품X)일 경우만 입력), 직접 입력한 치료 내용일 경우, 'Z'", example = "A")
    private String treatmentCode;

    @Schema(description = "치료 내용(드레싱, 타이레놀, 직접 입력한 내용 등등)", example = "드레싱")
    @NotBlank(message = "처치 내용을 선택(또는 입력) 해주세요.")
    private String treatment;

    @Schema(description = "처치 상세 정보(V/S측정, 보건지도 등의 같은 경우)")
    @Valid
    private TreatmentDetailReq treatmentDetail;

    @Schema(hidden = true)
    private String treatmentDetailJson;

    @Schema(description = "수기 입력 여(Y/N)")
    @NotNull
    private YN handwritingYn;

    @Schema(hidden = true)
    private Integer updateMemoid;

    @Schema(hidden = true)
    private Integer registMemoid;
}
