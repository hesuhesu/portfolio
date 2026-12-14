package com.healingsam.angeljournal.user.admin.health.management.method.dto.req;

import com.healingsam.angeljournal.user.domain.AdminHealthManagementMethod;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthMethodSaveReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "주증상")
    @NotBlank(message = "주증상 정보를 입력해주세요.")
    private String mainSymptom;

    @Schema(description = "제목")
    @NotBlank(message = "제목을 입력해주세요.")
    private String title;

    @Schema(description = "내용")
    @NotBlank(message = "내용을 입력해주세요.")
    private String content;

    @Schema(description = "유저 oid")
    @NotNull(message = "수정자 정보(oid)가 누락되었습니다.")
    private Integer memberOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    public AdminHealthManagementMethod toEntity() {
        return AdminHealthManagementMethod.builder().mainSymptom(this.mainSymptom).title(this.title)
            .content(this.content).memberOid(this.memberOid).schoolOid(this.schoolOid).build();
    }

}
