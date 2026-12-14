package com.hanahearing.board.dto.req;

import com.hanahearing.board.enums.NoticeCategory;
import com.hanahearing.board.enums.NoticeTargetBrand;
import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class FindBoardReq extends PaginationReq {

	@Schema(description = "작성자", example = " ")
	@NotNull(message = "")
	private String keyword;

	@Schema(description = "제목 + 내용", example = " ")
	@NotNull(message = "")
	private String keyword2;

//    @Schema(description = "시작기간", example = "2010-01-01")
//    @NotEmpty(message = "")
//    @Pattern(
//            regexp = "^(19|20)\\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$",
//            message = "날짜는 YYYY-MM-DD 형식이어야 합니다."
//    )
//    private String startAt;
//
//    @Schema(description = "종료기간", example = "2025-12-31")
//    @NotEmpty(message = "")
//    @Pattern(
//            regexp = "^(19|20)\\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$",
//            message = "날짜는 YYYY-MM-DD 형식이어야 합니다."
//    )
//    private String endAt;

	@Schema(description = "시작기간 예 : 2010-01-01T00:00:00.000Z", example = "2010-01-01T00:00:00.000Z")
	private LocalDateTime startAt;

	@Schema(description = "종료기간 예 2025-12-31T23:59:59.999Z", example = "2025-12-31T23:59:59.999Z")
	private LocalDateTime endAt;

	@Schema(description = "요청 사용자의 role (1: 본부, 2: 가맹점주, 3: 가맹점 직원)", example = "1")
	private String userRole;

	@Schema(description = "목록 가시성용 조회자 userId (가맹 role 시 target_brand 필터)")
	private Integer viewerUserId;

	@Schema(description = "구분 필터")
	private NoticeCategory category;

	@Schema(description = "대상 가맹구분 필터 (목록 탭). null·ALL이면 전체. HANA/CARE만 exact match")
	private NoticeTargetBrand targetBrand;

	@Schema(description = "가맹 사용자 전체 탭용 — 선택 가맹 브랜드(HANA/CARE). null이면 소속 전체 브랜드 EXISTS")
	private String viewerFranchiseBrand;
}
