package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import com.healingsam.angeljournal.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@EqualsAndHashCode(callSuper = true)
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class AdminUserSearchReq extends PaginationReq {

    @Schema(description = "통합 검색어 (아이디/이름/학교명/사업자번호/전화번호/관리자메모)", example = "홍길동")
    private String keyword;

    @Schema(hidden = true)
    private List<String> wordList;

    @Schema(description = "사용여부 (null=전체, A=사용중, D=사용해지)", example = "A")
    @Pattern(regexp = "^[AD]$", message = "사용여부는 A 또는 D만 가능합니다.")
    private String dbsts;

    @Schema(hidden = true)
    private List<Integer> nameHpFiltered = new ArrayList<>();

    @Schema(description = "정렬 컬럼 (sort1=학교명, sort3=레벨, sort4=로그인, sort5=등록일, sort6=접속상태)")
    @Pattern(regexp = "^(sort1|sort3|sort4|sort5|sort6)?$", message = "정렬 컬럼이 올바르지 않습니다.")
    private String sortColumn;

    @Schema(description = "정렬 방향 (up=오름차순, down=내림차순)")
    @Pattern(regexp = "^(up|down)?$", message = "정렬 방향은 up 또는 down만 가능합니다.")
    private String sortDirection;
}
