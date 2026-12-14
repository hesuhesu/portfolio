package com.ctl.member.dto.req;

import com.ctl.common.model.MemberStatus;
import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MemberListReq extends PageReq {

    @Schema(description = "회원 상태 (ACTIVE, IDLE, LOCKED). 미입력 시 전체 조회", example = "ACTIVE")
    private MemberStatus status;

    @Schema(description = "검색 키워드 (이름, 아이디, 부서, 이메일)", example = "홍길동")
    private String searchKeyword;

    @Schema(description = "직책 PK. 미입력 시 전체 조회", example = "1")
    private Long positionId;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"loginId","value":"hong"},{"key":"name","value":"홍"}]
                    허용 key: id, loginId, name, email, department, position, status
                    """,
            example = "[{\"key\":\"loginId\",\"value\":\"hong\"}]"
    )
    private String searchField;
}
