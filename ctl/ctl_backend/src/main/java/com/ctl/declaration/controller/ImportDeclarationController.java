package com.ctl.declaration.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import com.ctl.declaration.dto.req.ImportDeclarationDeleteReq;
import com.ctl.declaration.dto.req.ImportDeclarationListReq;
import com.ctl.declaration.dto.res.ImportDeclarationListItemRes;
import com.ctl.declaration.dto.res.ImportDeclarationUploadRes;
import com.ctl.declaration.service.ImportDeclarationService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.FILE_UPLOAD_FAILED;

@RestController
@RequestMapping("/api/declaration")
@RequiredArgsConstructor
@Tag(name = "수입신고 API")
@Slf4j
public class ImportDeclarationController {

    private final ImportDeclarationService importDeclarationService;

    @Operation(
            summary = "수입신고 목록 조회",
            description = """
                    수입신고 header/line/spec 을 조인해 목록을 페이징 조회합니다. (기본 page=1, size=20)
                    - searchKeyword: 신고번호, 관리번호, 무역거래처코드/상호, B/L번호, 파일번호2, 세번부호, 표준품명, 거래품명
                    - transactionType: 거래구분 정확 일치
                    - importType: 수입종류 정확 일치
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"declarationNo","value":"41221"},{"key":"blNo","value":"KRPUS"}]
                      허용 key: id, declarationNo, tradePartnerCode, tradePartnerCompanyName,
                      transactionType, importType, paymentMethod, blNo, incoterms, paymentCurrency,
                      paymentAmount, usdExchangeRate, paymentCurrencyExchangeRate, totalPackageQty,
                      packageQtyUnit, totalWeight, weightUnit, fileNo2, lineNo, lineNo2, rowNo,
                      hsCode, tariffType, standardItemName, tradeItemName, customsDutyAppliedRate,
                      originCountryCode, originMarkingYn, originMarkingMethod,
                      originMarkingExemptionReason, originMarkingDeterminationMethod,
                      spec1, spec2, spec3, component1, component2, component3,
                      itemQuantity, itemQuantityUnit, unitPrice, amount
                    - sortBy: id, declarationNo, tradePartnerCode, tradePartnerCompanyName, transactionType, importType,
                      paymentMethod, blNo, incoterms, paymentAmount, fileNo2, lineNo, lineNo2, rowNo, hsCode,
                      standardItemName, tradeItemName, originCountryCode, unitPrice, amount (기본 id DESC)
                    - sortDirection: ASC, DESC
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.WORK_PROCESS_STATUS, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<ImportDeclarationListItemRes>>> getImportDeclarations(
            @ModelAttribute ImportDeclarationListReq req
    ) {
        return DefaultRes.build(importDeclarationService.getImportDeclarations(req));
    }

    @Operation(
            summary = "수입신고 행 삭제",
            description = """
                    관리번호 + 란번호2 + 행번호로 header / line / spec 행을 삭제합니다.
                    - 해당 키가 없으면 DATA_NOT_FOUND
                    - import_declaration_file 메타는 삭제하지 않음
                    """
    )
    @DeleteMapping
    @RequireMenuPermission(menuId = MenuId.WORK_PROCESS_STATUS, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteImportDeclaration(
            @Valid @ModelAttribute ImportDeclarationDeleteReq req
    ) {
        importDeclarationService.deleteImportDeclaration(req);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "수입신고 엑셀 업로드",
            description = """
                    수입신고 엑셀 파일을 파싱하여 DB에 저장합니다.
                    - 1행: 헤더, 2행부터: 데이터
                    - 필수 헤더: 관리번호, 란번호2, 행번호
                    - header / line / spec 은 부모-자식이 아닌 병렬 테이블
                    - 엑셀 1행 = 동일 업무키(관리번호, 란번호2, 행번호)로 header·line·spec 각 1건
                    - 업무키가 파일 내·DB에 이미 있으면 중복 에러
                    - 업로드 메타는 import_declaration_file 에 저장
                    - 저장 후 COMPLETE/AUTO 업무진행현황과 invoiceNo(성분1)가 맞으면 사전검증 수행
                    """
    )
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @RequireMenuPermission(menuId = MenuId.WORK_PROCESS_STATUS, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<ImportDeclarationUploadRes>> upload(
            @AuthenticationPrincipal Member member,
            @RequestPart("file") MultipartFile file
    ) {
        try {
            return DefaultRes.buildCreateMsg(importDeclarationService.upload(file, member));
        } catch (CommonExceptions e) {
            throw e;
        } catch (Exception e) {
            log.error("declaration upload 에러 - member: {}, errorMessage: {}", member.getId(), e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }
}
