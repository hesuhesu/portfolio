package com.ctl.progress.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.model.Member;
import com.ctl.progress.dto.req.BlPlPiecesCompareReq;
import com.ctl.progress.dto.req.CompanyNameLookupReq;
import com.ctl.progress.dto.req.DeclDrCompareReq;
import com.ctl.progress.dto.req.DeclPmHsCompareReq;
import com.ctl.progress.dto.req.InvDeclCompareReq;
import com.ctl.progress.dto.req.InvDrCompareReq;
import com.ctl.progress.dto.req.InvDrHtsCompareReq;
// import com.ctl.progress.dto.req.InvPmHsCompareReq;
import com.ctl.progress.dto.req.MaterialNoExistenceReq;
import com.ctl.progress.dto.req.OrderNoPrefixCheckReq;
import com.ctl.progress.dto.req.RuleToolSelfNotificationReq;
import com.ctl.progress.dto.res.BlPlPiecesCompareRes;
import com.ctl.progress.dto.res.CompanyNameLookupRes;
import com.ctl.progress.dto.res.DeclDrCompareRes;
import com.ctl.progress.dto.res.DeclPmHsCompareRes;
import com.ctl.progress.dto.res.InvDeclCompareRes;
import com.ctl.progress.dto.res.InvDrCompareRes;
import com.ctl.progress.dto.res.InvDrHtsCompareRes;
// import com.ctl.progress.dto.res.InvPmHsCompareRes;
import com.ctl.progress.dto.res.MaterialNoExistenceRes;
import com.ctl.progress.dto.res.OrderNoPrefixCheckRes;
import com.ctl.progress.service.RuleToolService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/progress/rule-tools")
@RequiredArgsConstructor
@Tag(name = "룰 검증 Function Tool API")
public class RuleToolController {

    private final RuleToolService ruleToolService;

    @Operation(
            summary = "SSE 자기 자신 알림 전송",
            description = "검증 API 호출자의 memberId를 receiverUserId로 사용해 SseService.send를 호출합니다."
    )
    @PostMapping("/notify-self")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> notifySelf(
            @AuthenticationPrincipal Member member,
            @Valid @RequestBody RuleToolSelfNotificationReq req
    ) {
        ruleToolService.notifySelf(member, req);
        return DefaultRes.buildSuccess();
    }

    @Operation(
            summary = "INV와 DR 비교",
            description = """
                    Invoice No 기준으로 INV OCR과 Daily Report를 매칭해 비교합니다.
                    - INV: invoice_no = invoiceNo
                    - DR: delivery_no = invoiceNo
                    - Material No: INV (invoiceNo, ITEM No) ↔ DR (deliveryNo, lineNo) 매핑 후 값 비교
                    - 수량/UOM/COO/단가/extended_price: INV (invoiceNo, ITEM No, materialNo)
                      ↔ DR (deliveryNo, lineNo, materialNo) 매핑 후 비교
                    - 숫자 필드는 일치 여부 + 차이값·차이율(절댓값) 반환 (+ invoiceTotal)
                    """
    )
    @PostMapping("/inv-dr-compare")
    public ResponseEntity<DefaultRes.ApiResponse<InvDrCompareRes>> compareInvDr(
            @Valid @RequestBody InvDrCompareReq req
    ) {
        return DefaultRes.build(ruleToolService.compareInvDr(req));
    }

    // TODO: 신규 EAV part_master 스키마 전환 후 재구현
    // @Operation(
    //         summary = "INV와 파트마스터 세번 비교",
    //         description = """
    //                 companyId + invoiceNo 기준으로 INV OCR과 Part Master 세번(HS)을 비교합니다.
    //                 - INV: invoice_no = invoiceNo, 세번 = invoice_ocr_material.hs_code
    //                 - 파트마스터: company_id = companyId
    //                 - 매칭키: INV material_no ↔ part_master.material_number
    //                 - 비교: hs_code ↔ hs (trim, 대소문자 무시)
    //                 """
    // )
    // @PostMapping("/inv-pm-hs-compare")
    // public ResponseEntity<DefaultRes.ApiResponse<InvPmHsCompareRes>> compareInvPmHs(
    //         @Valid @RequestBody InvPmHsCompareReq req
    // ) {
    //     return DefaultRes.build(ruleToolService.compareInvPmHs(req));
    // }

    @Operation(
            summary = "신고서와 DR 비교",
            description = """
                    Invoice No 기준으로 수입신고(spec)와 Daily Report를 materialNo(규격1)로 매칭해 비교합니다.
                    - 신고서: component_1 = invoiceNo
                    - DR: delivery_no = invoiceNo
                    - 매칭키: 신고서 spec_1 ↔ DR material_no
                    - 비교: 수량_1↔qty, 수량단위_1↔uom, 원산지코드↔coo, 단가↔unit_price, 금액↔extended_price
                    - 숫자 필드는 일치 여부 + 차이값·차이율(절댓값) 반환
                    """
    )
    @PostMapping("/decl-dr-compare")
    public ResponseEntity<DefaultRes.ApiResponse<DeclDrCompareRes>> compareDeclDr(
            @Valid @RequestBody DeclDrCompareReq req
    ) {
        return DefaultRes.build(ruleToolService.compareDeclDr(req));
    }

    @Operation(
            summary = "INV와 신고서 비교",
            description = """
                    Invoice No 기준으로 INV OCR과 수입신고(spec)를 materialNo로 매칭해 비교합니다.
                    - INV: invoice_no = invoiceNo (invoice_ocr_material)
                    - 신고서(통관 데이터): component_1 = invoiceNo (import_declaration_spec)
                    - 매칭키: INV material_no ↔ 신고서 spec_1
                    - 동일 규격1이 여러 건이면 approval_date(수리일자) 최신 건 우선
                    - 비교: quantity↔수량_1, uom↔수량단위_1, coo↔원산지코드, unit_price, extended_price↔금액, hs_code
                    - 숫자 필드는 일치 여부 + 차이값·차이율(절댓값) 반환
                    """
    )
    @PostMapping("/inv-decl-compare")
    public ResponseEntity<DefaultRes.ApiResponse<InvDeclCompareRes>> compareInvDecl(
            @Valid @RequestBody InvDeclCompareReq req
    ) {
        return DefaultRes.build(ruleToolService.compareInvDecl(req));
    }

    @Operation(
            summary = "신고서와 파트마스터 세번 비교",
            description = """
                    companyId + invoiceNo 기준으로 수입신고 세번과 Part Master HS CODE를 비교합니다.
                    - 신고서: component_1 = invoiceNo, 세번 = import_declaration_line.hs_code
                    - 동일 규격1(spec_1)이 여러 건이면 approval_date(수리일자) 최신 건 사용
                    - 파트마스터: company_id = companyId (EAV)
                    - 매칭키: 신고서 spec_1 ↔ part_master label='Part number'
                    - 비교: 신고서 hs_code ↔ part_master label='HS CODE' (trim 후 완전 일치)
                    """
    )
    @PostMapping("/decl-pm-hs-compare")
    public ResponseEntity<DefaultRes.ApiResponse<DeclPmHsCompareRes>> compareDeclPmHs(
            @Valid @RequestBody DeclPmHsCompareReq req
    ) {
        return DefaultRes.build(ruleToolService.compareDeclPmHs(req));
    }

    @Operation(
            summary = "BL/PL pieces 비교",
            description = "BL OCR pieces와 PL OCR pieces를 받아 수량 일치 여부를 반환합니다."
    )
    @PostMapping("/bl-pl-pieces-compare")
    public ResponseEntity<DefaultRes.ApiResponse<BlPlPiecesCompareRes>> compareBlPlPieces(
            @Valid @RequestBody BlPlPiecesCompareReq req
    ) {
        return DefaultRes.build(ruleToolService.compareBlPlPieces(req));
    }

    @Operation(
            summary = "회사명 조회",
            description = "companyId를 받아 해당 거래처명을 반환합니다."
    )
    @PostMapping("/company-name")
    public ResponseEntity<DefaultRes.ApiResponse<CompanyNameLookupRes>> lookupCompanyName(
            @Valid @RequestBody CompanyNameLookupReq req
    ) {
        return DefaultRes.build(ruleToolService.lookupCompanyName(req));
    }

    @Operation(
            summary = "시리즈 파트 체크",
            description = """
                    INV OCR materialNo 뒤쪽 네자리('-' 포함)를 잘라 시리즈 베이스를 만든 뒤,
                    아래 각각에 대해 존재 여부를 반환합니다.
                    - existsInDeclaration: 수입신고서 import_declaration_spec.spec_1
                    - existsInPartMaster: 파트마스터 EAV label='Part number' (companyId 기준)
                    - exists: 둘 다 true일 때만 true
                    """
    )
    @PostMapping("/material-no-exists")
    public ResponseEntity<DefaultRes.ApiResponse<MaterialNoExistenceRes>> checkMaterialNos(
            @Valid @RequestBody MaterialNoExistenceReq req
    ) {
        return DefaultRes.build(ruleToolService.checkMaterialNos(req));
    }

    @Operation(
            summary = "INV/DR Line별 HTS 앞자리 비교",
            description = "Invoice No, INV Line HTS 목록, 앞자리 길이를 받아 DR Line HTS와 일치 여부를 반환합니다."
    )
    @PostMapping("/inv-dr-hts-compare")
    public ResponseEntity<DefaultRes.ApiResponse<InvDrHtsCompareRes>> compareInvDrHtsByLine(
            @Valid @RequestBody InvDrHtsCompareReq req
    ) {
        return DefaultRes.build(ruleToolService.compareInvDrHtsByLine(req));
    }

    @Operation(
            summary = "DR Order No prefix 시작/끝 검사",
            description = """
                    Invoice No로 Daily Report Data를 조회해 Order No가 prefix로 시작/끝나는지 확인합니다.
                    - items.orderSeq: DR id ASC 기준 서순 (1=첫 번째)
                    - firstOrderNo: 첫 번째 Order No
                    """
    )
    @PostMapping("/order-no-prefix-check")
    public ResponseEntity<DefaultRes.ApiResponse<OrderNoPrefixCheckRes>> checkOrderNoPrefix(
            @Valid @RequestBody OrderNoPrefixCheckReq req
    ) {
        return DefaultRes.build(ruleToolService.checkOrderNoPrefix(req));
    }


}
