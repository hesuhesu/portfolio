package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.DangerDegreeUpsertReq;
import com.ctl.company.dto.req.RuleCreateReq;
import com.ctl.company.dto.req.RuleListReq;
import com.ctl.company.dto.req.RuleUpdateReq;
import com.ctl.company.dto.res.DangerDegreeRes;
import com.ctl.company.dto.res.RuleDetailRes;
import com.ctl.company.dto.res.RuleListItemRes;
import com.ctl.company.service.CompanyRuleService;
import com.ctl.company.service.DangerDegreeService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/company/{companyId}/rules")
@RequiredArgsConstructor
@Tag(name = "룰 관리")
@PreAuthorize("hasRole('2')")
public class CompanyRuleController {

    private final CompanyRuleService companyRuleService;
    private final DangerDegreeService dangerDegreeService;

    @Operation(
            summary = "룰 목록 조회",
            description = """
                    공통룰 + 업체룰 목록을 페이징 조회합니다.
                    생성일(created_at) 기준 기간 필터, 검색어(검증조건/상세/목적), 정렬을 지원합니다.
                    공통룰이 먼저 내려갑니다.
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"condition","value":"수량"},{"key":"ruleId","value":"R-001"}]
                      허용 key: id, ruleId, condition, riskScore, weight, detail, purpose
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<RuleListItemRes>>> getRules(
            @PathVariable Long companyId,
            @ParameterObject @ModelAttribute RuleListReq req
    ) {
        return DefaultRes.build(companyRuleService.getRules(companyId, req));
    }

    @Operation(summary = "룰 단일 상세 조회", description = "룰 PK로 단일 상세 정보를 조회합니다.")
    @GetMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<RuleDetailRes>> getRuleDetail(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        return DefaultRes.build(companyRuleService.getRuleDetail(companyId, id));
    }

    @Operation(summary = "룰 단일 등록", description = "업체 전용 룰을 등록합니다. ruleId는 유니크해야 합니다.")
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<RuleDetailRes>> createRule(
            @PathVariable Long companyId,
            @Valid @RequestBody RuleCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyRuleService.createRule(companyId, req));
    }

    @Operation(summary = "룰 단일 수정", description = "업체 전용 룰을 수정합니다. 공통룰은 수정할 수 없습니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<RuleDetailRes>> updateRule(
            @PathVariable Long companyId,
            @Valid @RequestBody RuleUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyRuleService.updateRule(companyId, req));
    }

    @Operation(summary = "룰 단일 삭제", description = "업체 전용 룰을 삭제합니다. 공통룰은 삭제할 수 없습니다.")
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteRule(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        companyRuleService.deleteRule(companyId, id);
        return DefaultRes.buildDeleteMsg();
    }

//    @Operation(summary = "룰 Risk Score·가중치 일괄 수정", description = "업체 전용 룰의 Risk Score와 가중치만 일괄 수정합니다.")
//    @PutMapping("/risk-weights")
//    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateRuleRiskWeights(
//            @PathVariable Long companyId,
//            @Valid @RequestBody RuleRiskWeightBatchUpdateReq req
//    ) {
//        companyRuleService.updateRuleRiskWeights(companyId, req);
//        return DefaultRes.buildUpdateMsg();
//    }

    @Operation(summary = "업체 위험도 등급 조회", description = "업체별 위험도 등급(D0~D3)을 조회합니다. 없는 등급은 기본값으로 자동 등록됩니다.")
    @GetMapping("/danger-degrees")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<List<DangerDegreeRes>>> getCompanyDangerDegrees(
            @PathVariable Long companyId
    ) {
        return DefaultRes.build(dangerDegreeService.getCompanyDangerDegrees(companyId));
    }

    @Operation(
            summary = "업체 위험도 등급 저장",
            description = "업체별 위험도 등급(D0~D3)을 일괄 저장합니다. 등급별로 없으면 등록, 있으면 수정합니다."
    )
    @PutMapping("/danger-degrees")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<List<DangerDegreeRes>>> upsertCompanyDangerDegrees(
            @PathVariable Long companyId,
            @Valid @RequestBody DangerDegreeUpsertReq req
    ) {
        return DefaultRes.buildUpdateMsg(dangerDegreeService.upsertCompanyDangerDegrees(companyId, req));
    }

}
