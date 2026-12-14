package com.healingsam.angeljournal.user.worker.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkerExcelReq {

    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "학년도")
    @Pattern(regexp = RegexPatterns.YEAR)
    @NotBlank
    private String year;

    @Schema(hidden = true)
    private MultipartFile file;
}
