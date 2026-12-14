package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.PartMasterColumnCreateReq;
import com.ctl.company.dto.req.PartMasterColumnUpdateReq;
import com.ctl.company.dto.req.PartMasterRowCreateReq;
import com.ctl.company.dto.req.PartMasterRowListReq;
import com.ctl.company.dto.res.PartMasterColumnNonNullCountRes;
import com.ctl.company.dto.res.PartMasterColumnRes;
import com.ctl.company.dto.res.PartMasterRowRes;
import com.ctl.company.dto.res.PartMasterUploadRes;
import com.ctl.company.service.CompanyPartMasterService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.FILE_UPLOAD_FAILED;

@RestController
@RequestMapping("/api/company/{companyId}/part-master")
@RequiredArgsConstructor
@Tag(name = "파트마스터")
@PreAuthorize("hasRole('2')")
@Slf4j
public class CompanyPartMasterController {

    private final CompanyPartMasterService companyPartMasterService;

    @Operation(
            summary = "파트마스터 컬럼 정의 목록 조회",
            description = """
                    companyId로 업체의 파트마스터 컬럼 정의(part_master_column_def) 목록을 조회합니다.
                    - id: part_master_column_def PK
                    - label, dataType(STRING|NUMBER) 포함
                    """
    )
    @GetMapping("/columns")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<List<PartMasterColumnRes>>> getColumns(
            @PathVariable Long companyId
    ) {
        return DefaultRes.build(companyPartMasterService.getColumns(companyId));
    }

    @Operation(
            summary = "파트마스터 컬럼 정의 추가",
            description = """
                    업체의 파트마스터에 컬럼 정의를 일괄 추가합니다.
                    - companyId로 part_master를 조회한 뒤 part_master_column_def에 저장합니다.
                    - label: 화면/엑셀 헤더 (필수)
                    - dataType: STRING, NUMBER (미입력 시 STRING)
                    """
    )
    @PostMapping("/columns")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<List<PartMasterColumnRes>>> createColumns(
            @PathVariable Long companyId,
            @Valid @RequestBody PartMasterColumnCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyPartMasterService.createColumns(companyId, req));
    }

    @Operation(
            summary = "파트마스터 컬럼 정의 라벨 수정",
            description = """
                    파트마스터 컬럼 정의의 라벨(화면/엑셀 헤더)을 수정합니다.
                    - dataType은 변경하지 않습니다.
                    - 동일 파트마스터 내 라벨 중복은 허용되지 않습니다.
                    """
    )
    @PutMapping("/columns/{columnDefId}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<PartMasterColumnRes>> updateColumn(
            @PathVariable Long companyId,
            @PathVariable Long columnDefId,
            @Valid @RequestBody PartMasterColumnUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(
                companyPartMasterService.updateColumn(companyId, columnDefId, req)
        );
    }

    @Operation(
            summary = "파트마스터 컬럼 non-null 값 개수 조회",
            description = """
                    해당 컬럼에 null이 아닌 값이 몇 건인지 조회합니다.
                    공백만 있는 값도 데이터로 포함합니다.
                    컬럼 삭제 전 영향 범위를 확인할 때 사용합니다.
                    """
    )
    @GetMapping("/columns/{columnDefId}/non-null-count")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PartMasterColumnNonNullCountRes>> getColumnNonNullCount(
            @PathVariable Long companyId,
            @PathVariable Long columnDefId
    ) {
        return DefaultRes.build(companyPartMasterService.getColumnNonNullCount(companyId, columnDefId));
    }

    @Operation(
            summary = "파트마스터 컬럼 정의 삭제",
            description = """
                    파트마스터 컬럼 정의를 삭제합니다.
                    - 해당 컬럼의 part_master_value 데이터가 있어도 일괄 삭제됩니다.
                    - 삭제 전 non-null-count API로 영향 건수를 확인할 수 있습니다.
                    """
    )
    @DeleteMapping("/columns/{columnDefId}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteColumn(
            @PathVariable Long companyId,
            @PathVariable Long columnDefId
    ) {
        companyPartMasterService.deleteColumn(companyId, columnDefId);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "파트마스터 데이터 목록 조회",
            description = """
                    업체 파트마스터 데이터 행 목록을 페이징 조회합니다.
                    - searchKeyword: 셀 값(value) 부분 일치 검색
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"updatedAt","value":"2026"},{"key":"column-12","value":"MAT"}]
                      허용 key: updatedAt, column-{columnDefId}
                    - 각 행은 컬럼 정의 순서대로 values 목록을 포함합니다.
                    """
    )
    @GetMapping("/rows")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<PartMasterRowRes>>> getRows(
            @PathVariable Long companyId,
            @ParameterObject @ModelAttribute PartMasterRowListReq req
    ) {
        return DefaultRes.build(companyPartMasterService.getRows(companyId, req));
    }

    @Operation(
            summary = "파트마스터 단일 행 등록",
            description = """
                    엑셀 없이 파트마스터 데이터 1행을 등록합니다.
                    - values[].columnDefId: part_master_column_def PK (필수)
                    - values[].value: 셀 값 (선택, 빈 값은 null 저장)
                    - 기존 데이터는 유지하고 새 행을 누적 저장합니다.
                    """
    )
    @PostMapping("/rows")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<PartMasterRowRes>> createRow(
            @PathVariable Long companyId,
            @AuthenticationPrincipal Member member,
            @Valid @RequestBody PartMasterRowCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyPartMasterService.createRow(companyId, req, member));
    }

    @Operation(
            summary = "파트마스터 단일 행 수정",
            description = """
                    파트마스터 데이터 1행의 셀 값을 수정합니다.
                    - values[].columnDefId: part_master_column_def PK (필수)
                    - values[].value: 셀 값 (선택, 빈 값은 null 저장)
                    - 요청에 포함된 컬럼만 갱신되며, 나머지 컬럼 값은 유지됩니다.
                    """
    )
    @PutMapping("/rows/{rowId}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<PartMasterRowRes>> updateRow(
            @PathVariable Long companyId,
            @PathVariable Long rowId,
            @AuthenticationPrincipal Member member,
            @Valid @RequestBody PartMasterRowCreateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyPartMasterService.updateRow(companyId, rowId, req, member));
    }

    @Operation(
            summary = "파트마스터 단일 행 삭제",
            description = """
                    파트마스터 데이터 1행을 삭제합니다.
                    - part_master_row 삭제 시 연결된 part_master_value는 함께 삭제됩니다.
                    """
    )
    @DeleteMapping("/rows/{rowId}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteRow(
            @PathVariable Long companyId,
            @PathVariable Long rowId
    ) {
        companyPartMasterService.deleteRow(companyId, rowId);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "파트마스터 엑셀 업로드",
            description = """
                    엑셀 파일로 파트마스터 데이터를 업로드합니다.
                    - 1행: 헤더 (part_master_column_def.label 과 매핑)
                    - 2행~: 데이터 → part_master_row / part_master_value 저장
                    - 엑셀 헤더 중 컬럼 정의에 없는 값이 하나라도 있으면 PART_MASTER_COLUMN_HEADER_MISMATCH 에러
                    - 기존 데이터는 유지하고 새 행을 누적 저장합니다.
                    """
    )
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<PartMasterUploadRes>> upload(
            @PathVariable Long companyId,
            @AuthenticationPrincipal Member member,
            @RequestPart("file") MultipartFile file
    ) {
        try {
            return DefaultRes.buildCreateMsg(companyPartMasterService.upload(companyId, file, member));
        } catch (CommonExceptions e) {
            throw e;
        } catch (Exception e) {
            log.error("파트마스터 업로드 에러 - companyId={}, member={}, message={}",
                    companyId, member != null ? member.getId() : null, e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }
}
