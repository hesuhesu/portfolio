package com.healingsam.angeljournal.user.medicine.request.dto.req;

import com.healingsam.angeljournal.user.domain.MedicineRequest;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineRequestModifyReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "작성자 유저 oid")
    @NotNull(message = "유저 정보(oid)가 누락되었습니다.")
    private Integer memberOid;

    @Schema(description = "제조사")
    @NotBlank(message = "제조사 정보를 입력해주세요.")
    private String company;

    @Schema(description = "의약품 정식명")
    @NotBlank(message = "약품명을 입력해주세요.")
    private String name;

    @Schema(description = "포장단위(규격)")
    @NotBlank(message = "포장단위(규격)을 입력해주세요.")
    private String packageUnit;

    @Schema(description = "상태(0: 접수, 1: 진행, 2: 승인, 3: 반려")
    @NotNull
    @Min(0)
    @Max(3)
    private Integer state;

    @Schema(description = "비고")
    private String note;

    @Schema(description = "확인한 사이트 똔느 약국명")
    private String link;

    public MedicineRequest toEntity() {
        MedicineRequest entity = MedicineRequest.builder().oid(this.oid).memberOid(this.memberOid)
            .company(this.company).name(this.name).packageUnit(this.packageUnit).link(this.link)
            .state(this.state)
            .build();

        if (this.note != null && !this.note.isEmpty()) {
            entity.setNote(this.note);
        }

        return entity;
    }
}
