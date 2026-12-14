package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.user.diary.log.enums.OtherInst;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TransferReq {

    @NotNull
    private Integer schoolOid;

    @NotNull
    private SchoolSubType schoolSub;

    @Schema(description = "타사 종류", allowableValues = {"GYUTAE", "DOCTOR_SCHOOL", "YOON", "SMILE"})
    @NotNull
    private OtherInst type;

    @Schema(description = "규태맘 출력 인원(20, 30, 40)")
    private Integer gyutaeCount;

    @Schema(description = "스마일보건 시간 표시 여부")
    private Boolean hasSmileTime;

    @Schema(hidden = true)
    private MultipartFile file;
}
