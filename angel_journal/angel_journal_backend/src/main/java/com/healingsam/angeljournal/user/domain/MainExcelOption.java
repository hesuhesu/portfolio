package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 메인페이지 엑셀 출력 옵션 (main_excel_option)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@Schema(description = "메인페이지 엑셀출력 옵션")
public class MainExcelOption {

    @Schema(description = "PK")
    private Integer id;

    @Schema(description = "회원 oid (member.oid)")
    private Integer memberOid;

    @Schema(description = "출력 인원 (CUSTOM, 20, 30, 60)")
    private String personnel;

    @Schema(description = "입실시간 표시 여부")
    private YN entryTimeYn;

    @Schema(description = "처치자 표시 여부")
    private YN treaterYn;

    @Schema(description = "교직원 포함 여부")
    private YN workerYn;

    @Schema(description = "결재란 칸 수 (0, 2, 3)")
    private String approvalCount;

    @Schema(description = "결재자 1")
    private String approvalFirst;

    @Schema(description = "결재자 2")
    private String approvalSecond;

    @Schema(description = "결재자 3")
    private String approvalThird;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}
