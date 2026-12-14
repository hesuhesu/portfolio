package com.ctl.member.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.excel.ExcelDownloadSupport;
import com.ctl.common.model.Department;
import com.ctl.common.model.Position;
import com.ctl.common.page.res.PageRes;
import com.ctl.member.dto.req.MemberCreateReq;
import com.ctl.member.dto.req.MemberDetailReq;
import com.ctl.member.dto.req.MemberListReq;
import com.ctl.member.dto.req.MemberUpdateReq;
import com.ctl.member.dto.res.MemberCreateRes;
import com.ctl.member.dto.res.MemberDetailRes;
import com.ctl.member.dto.res.MemberListItemRes;
import com.ctl.member.support.MemberListExcelColumns;
import com.ctl.member.service.MemberManagementService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/member")
@RequiredArgsConstructor
@Tag(name = "사용자 관리 API")
@PreAuthorize("hasRole('2')")
public class MemberManagementController {

    private final MemberManagementService memberManagementService;

    @Operation(
            summary = "부서 조회",
            description = "부서 목록을 조회합니다. 내정보·사용자 관리 셀렉트용으로 로그인 사용자 전원 조회 가능합니다."
    )
    @GetMapping("/departments")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<DefaultRes.ApiResponse<List<Department>>> getDepartments() {
        return DefaultRes.build(memberManagementService.getDepartments());
    }

    @Operation(
            summary = "직책 조회",
            description = "직책 목록을 조회합니다. 내정보·사용자 관리 셀렉트용으로 로그인 사용자 전원 조회 가능합니다."
    )
    @GetMapping("/positions")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<DefaultRes.ApiResponse<List<Position>>> getPositions() {
        return DefaultRes.build(memberManagementService.getPositions());
    }

    @Operation(
            summary = "사용자 목록 조회",
            description = """
                    회원 상태별 사용자 목록을 페이징 조회합니다.
                    status 미입력 시 전체 조회, searchKeyword로 이름/아이디/부서/이메일 검색이 가능합니다.
                    positionId로 직책 필터가 가능합니다.
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"loginId","value":"hong"},{"key":"name","value":"홍"}]
                      허용 key: id, loginId, name, email, department, position, status
                    sortBy: id, loginId, name, email, department, position, status (기본 id)
                    sortDirection: ASC, DESC (기본 DESC)
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.USER_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<MemberListItemRes>>> getMembers(
            @ModelAttribute MemberListReq req
    ) {
        return DefaultRes.build(memberManagementService.getMembers(req));
    }

    @Operation(
            summary = "사용자 목록 엑셀 추출",
            description = """
                    사용자 목록 조회와 동일한 필터(status, searchKeyword, positionId, sortBy, sortDirection)로 전체 데이터를 엑셀 파일로 다운로드합니다.
                    page, size는 사용하지 않습니다.
                    """
    )
    @GetMapping("/export")
    @RequireMenuPermission(menuId = MenuId.USER_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<byte[]> exportMembers(@ModelAttribute MemberListReq req) {
        byte[] content = memberManagementService.exportMembers(req);
        return ExcelDownloadSupport.asAttachment(content, MemberListExcelColumns.FILE_NAME);
    }

    @Operation(summary = "사용자 세부정보 조회", description = "회원 PK와 UUID로 사용자 상세 정보 및 메뉴별 권한을 조회합니다.")
    @GetMapping("/detail")
    @RequireMenuPermission(menuId = MenuId.USER_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<MemberDetailRes>> getMemberDetail(
            @Valid @ModelAttribute MemberDetailReq req
    ) {
        return DefaultRes.build(memberManagementService.getMemberDetail(req));
    }

    @Operation(summary = "사용자 세부정보 수정", description = "사용자 상세 정보와 메뉴별 권한을 수정합니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.USER_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<MemberDetailRes>> updateMember(
            @Valid @RequestBody MemberUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(memberManagementService.updateMember(req));
    }

    @Operation(summary = "비밀번호 초기화", description = "회원 PK와 UUID로 해당 사용자 비밀번호를 1234로 초기화합니다.")
    @PatchMapping("/password")
    @RequireMenuPermission(menuId = MenuId.USER_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> resetMemberPassword(
            @Valid @RequestBody MemberDetailReq req
    ) {
        memberManagementService.resetMemberPassword(req);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "사용자 추가", description = "member, member_info 테이블에 사용자를 등록합니다. 초기 비밀번호는 1234입니다.")
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.USER_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<MemberCreateRes>> createMember(
            @Valid @RequestBody MemberCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(memberManagementService.createMember(req));
    }
}
