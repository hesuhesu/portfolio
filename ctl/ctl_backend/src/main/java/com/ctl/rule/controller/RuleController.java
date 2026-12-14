package com.ctl.rule.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.DangerDegreeUpsertReq;
import com.ctl.company.dto.req.RuleCreateReq;
import com.ctl.company.dto.req.RuleRiskWeightBatchUpdateReq;
import com.ctl.company.dto.req.RuleUpdateReq;
import com.ctl.company.dto.res.DangerDegreeRes;
import com.ctl.company.dto.res.RuleDetailRes;
import com.ctl.company.dto.res.RuleListItemRes;
import com.ctl.company.service.DangerDegreeService;
import com.ctl.rule.dto.req.CommonRuleListReq;
import com.ctl.rule.service.RuleService;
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
@RequestMapping("/api/rules")
@RequiredArgsConstructor
@Tag(name = "공통 룰 관리")
@PreAuthorize("hasRole('2')")
public class RuleController {

    private final RuleService ruleService;
    private final DangerDegreeService dangerDegreeService;

    @Operation(
            summary = "공통룰 목록 조회",
            description = """
                    공통룰(company_id IS NULL) 목록을 페이징 조회합니다.
                    검색어로 검증조건·상세·목적 검색, 정렬을 지원합니다.
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"condition","value":"수량"},{"key":"ruleId","value":"R-001"}]
                      허용 key: id, ruleId, condition, riskScore, weight, detail, purpose
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<RuleListItemRes>>> getCommonRules(
            @ParameterObject @ModelAttribute CommonRuleListReq req
    ) {
        return DefaultRes.build(ruleService.getCommonRules(req));
    }

    @Operation(summary = "공통룰 단일 등록", description = "공통룰을 등록합니다. ruleId는 유니크해야 합니다.")
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<RuleDetailRes>> createCommonRule(
            @Valid @RequestBody RuleCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(ruleService.createCommonRule(req));
    }

    @Operation(summary = "공통룰 단일 수정", description = "공통룰 정보를 수정합니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<RuleDetailRes>> updateCommonRule(
            @Valid @RequestBody RuleUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(ruleService.updateCommonRule(req));
    }

    @Operation(summary = "공통룰 단일 삭제", description = "공통룰을 삭제합니다.")
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteCommonRule(
            @PathVariable Long id
    ) {
        ruleService.deleteCommonRule(id);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "공통룰 Risk Score·가중치 일괄 수정", description = "수정 대상 목록의 Risk Score와 가중치만 일괄 수정합니다.")
    @PutMapping("/risk-weights")
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateCommonRuleRiskWeights(
            @Valid @RequestBody RuleRiskWeightBatchUpdateReq req
    ) {
        ruleService.updateCommonRuleRiskWeights(req);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "공통 위험도 등급 조회", description = "공통 위험도 등급(D0~D3)을 조회합니다. 없는 등급은 기본값으로 자동 등록됩니다.")
    @GetMapping("/danger-degrees")
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<List<DangerDegreeRes>>> getCommonDangerDegrees() {
        return DefaultRes.build(dangerDegreeService.getCommonDangerDegrees());
    }

    @Operation(
            summary = "공통 위험도 등급 저장",
            description = "공통 위험도 등급(D0~D3)을 일괄 저장합니다. 등급별로 없으면 등록, 있으면 수정합니다."
    )
    @PutMapping("/danger-degrees")
    @RequireMenuPermission(menuId = MenuId.RULE_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<List<DangerDegreeRes>>> upsertCommonDangerDegrees(
            @Valid @RequestBody DangerDegreeUpsertReq req
    ) {
        return DefaultRes.buildUpdateMsg(dangerDegreeService.upsertCommonDangerDegrees(req));
    }
}
