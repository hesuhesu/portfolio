package com.hanahearing.board.dto.req;

import com.hanahearing.board.enums.NoticeCategory;
import com.hanahearing.board.enums.NoticeTargetBrand;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateBoardReq {
    @Schema(description = "제목", example = "")
    @NotEmpty(message = "제목을 입력해주세요")
    private String title;

    @Schema(description = "내용", example = "")
    @NotEmpty(message = "내용을 입력해주세요")
    private String content;

    @Schema(description = "첨부파일 목록", example = "")
    private List<MultipartFile> fileList;

    @Schema(description = "가맹점 직원(role=3) 제외 여부", example = "false")
    private Boolean excludeStaff = false;

    @Schema(description = "가맹점 ID (본부용 계정일 때는 null로 해도 됨)", example = "1")
    private Integer franchiseId;

    @Schema(description = "구분 필드")
    private NoticeCategory category;

    @Schema(description = "공지 대상 가맹구분: HANA / CARE / ALL", example = "ALL")
    private NoticeTargetBrand targetBrand = NoticeTargetBrand.ALL;
}
