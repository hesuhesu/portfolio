package com.ctl.ocr.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.CompanyListReq;
import com.ctl.company.dto.req.TemplateListReq;
import com.ctl.company.dto.res.CompanyListItemRes;
import com.ctl.ocr.dto.req.OcrExtractTemplateIds;
import com.ctl.ocr.dto.req.ShippingDocumentDetailReq;
import com.ctl.ocr.dto.req.ShippingDocumentListReq;
import com.ctl.ocr.dto.req.ShippingDocumentUploadOcrReq;
import com.ctl.ocr.dto.res.OcrExtractRes;
import com.ctl.ocr.dto.res.OcrTemplateSelectRes;
import com.ctl.ocr.dto.res.ShippingDocumentDetailRes;
import com.ctl.ocr.dto.res.ShippingDocumentListItemRes;
import com.ctl.ocr.dto.res.ShippingDocumentUploadRes;
import com.ctl.ocr.service.OcrSelectLookupService;
import com.ctl.ocr.service.OcrService;
import com.ctl.ocr.service.ShippingDocumentDetailService;
import com.ctl.ocr.service.ShippingDocumentListService;
import com.ctl.ocr.service.ShippingDocumentUploadService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/ocr")
@Tag(name = "OCR API")
public class OcrController {

    private final OcrService ocrService;
    private final OcrSelectLookupService ocrSelectLookupService;
    private final ShippingDocumentUploadService shippingDocumentUploadService;
    private final ShippingDocumentListService shippingDocumentListService;
    private final ShippingDocumentDetailService shippingDocumentDetailService;

    @Operation(
            summary = "선적서류 OCR — 업체 목록 조회",
            description = """
                    선적서류 업로드 화면 셀렉트용 업체 목록입니다.
                    업체관리(role 2) 권한 없이 로그인 사용자(role 1)가 조회할 수 있습니다.
                    """
    )
    @GetMapping("/companies")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<CompanyListItemRes>>> getCompaniesForOcr(
            @ParameterObject @ModelAttribute CompanyListReq req
    ) {
        return DefaultRes.build(ocrSelectLookupService.getCompanies(req));
    }

    @Operation(
            summary = "선적서류 OCR — 템플릿 목록 조회",
            description = """
                    업체별 템플릿 목록과 OCR 컬럼(표시명·columnName)을 반환합니다.
                    업체관리(role 2) 권한 없이 로그인 사용자(role 1)가 조회할 수 있습니다.
                    """
    )
    @GetMapping("/templates")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<OcrTemplateSelectRes>>> getTemplatesForOcr(
            @RequestParam("companyId") Long companyId,
            @ParameterObject @ModelAttribute TemplateListReq req
    ) {
        return DefaultRes.build(ocrSelectLookupService.getTemplates(companyId, req));
    }

    @Operation(
            summary = "선적 서류 업로드 목록 조회",
            description = """
                    shipping_documents 기준 업로드 목록을 페이징 조회합니다. (기본 page=1, size=20)
                    - documentType: 문서 종류 필터 (BL, INV, IP, PL)
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"fileName","value":"invoice"},{"key":"invoiceNo","value":"INV-2026"}]
                      허용 key: id, uploadedAt, documentType, fileName, invoiceNo, blNo, remainingRetentionDays
                    - sortBy: id(No.), uploadedAt, documentType, fileName, invoiceNo, blNo, remainingRetentionDays (기본 uploadedAt DESC)
                    - sortDirection: ASC, DESC
                    - invoiceNo, blNo: OCR 미등록 시 null
                    """
    )
    @GetMapping("/uploads")
    @RequireMenuPermission(menuId = MenuId.SHIPPING, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<ShippingDocumentListItemRes>>> getUploads(
            @ModelAttribute ShippingDocumentListReq req
    ) {
        return DefaultRes.build(shippingDocumentListService.getUploads(req));
    }

    @Operation(
            summary = "선적 서류 상세 조회",
            description = """
                    invoiceNo와 문서 종류로 shipping_documents 및 OCR 추출 데이터를 조회합니다.
                    - invoiceNo: Invoice No (필수)
                    - documentType: BL, INV, IP, PL (필수)
                    - 동일 invoiceNo·문서종류가 여러 건이면 최신 업로드 1건 반환
                    - documentType에 맞는 OCR 결과만 반환 (billOfLandingOcr[] / invoiceOcr[] / packingListOcr[])
                    """
    )
    @GetMapping("/uploads/detail")
    @RequireMenuPermission(menuId = MenuId.SHIPPING, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<ShippingDocumentDetailRes>> getUploadDetail(
            @Valid @ModelAttribute ShippingDocumentDetailReq req
    ) {
        return DefaultRes.build(shippingDocumentDetailService.getDetail(req));
    }

    @Operation(
            summary = "선적 서류 파일 업로드",
            description = """
                    blFile·invFile·ipFile·plFile 중 최소 1개 업로드합니다.
                    - blFile: B/L 파일 (_BL 접미사) 선택
                    - invFile: Invoice 단독 파일 (_INV 접미사) 선택
                    - ipFile: Invoice+P/L 합본 파일 (_IP 접미사) 선택 (invFile로 _IP 전송도 호환)
                    - plFile: P/L 파일 (_PL 접미사) 선택
                    - ocrResults: 업로드한 파일에 해당하는 OCR 결과 필수 (Content-Type: application/json 권장)
                    - FE: POST /api/ocr 응답의 *Ocr 필드를 ocrResults로 매핑
                      (billOfLandingOcr→billOfLanding, invoiceOcr→invoice, packingListOcr→packingList)
                    - companyId: 업체 PK (선택). 미입력 시 공통 룰만 판정
                    - 파일↔OCR: 파일 있으면 해당 OCR 필수, 파일 없으면 OCR 전달 불가
                    - ocrResults.billOfLanding[] / invoice[] / packingList[] 는 invoiceNo별 배열 (단일 객체도 허용)
                    - billOfLanding[] / packingList[]: 동일 invoiceNo 중복 시 INVALID_PARAMETER
                    - invoice[]: 같은 invoiceNo 라인은 그룹으로 합쳐 shipping_documents 1행 저장 (중복 거부 없음)
                    - 한 파일에 invoiceNo가 여러 개면 shipping_documents도 invoiceNo 수만큼 복제 저장
                      (IP: invoice OCR 있는 invoiceNo → INV 행, packingList OCR 있을 때만 PL 행)
                    - IP에서 packingList에만 있고 invoice OCR에 없는 invoiceNo → PL shipping_documents만 생성
                    - packingList는 plFile 시 1건 이상 필수, ipFile 시 선택
                    - 해당 OCR이 없으면 그 유형의 shipping_documents 행은 생성하지 않음
                    - 응답 billOfLanding/invoice/invoicePl/packingList 는 생성한 shipping_documents 전부 배열
                      (각 item에 invoiceNo 포함; IP의 INV 행 type=IP, PL 행 type=PL)
                    - uploadedCount: 업로드한 파일 part 수(1~4). documentCount: 생성한 shipping_documents 총 건수
                    - ocrResults 내 invoice는 라인 배열(1건 이상), 각 라인 invoiceNo 필수
                    - invoice 헤더: invoiceTotal, exporter, consignee (invoiceNo별 1회)
                    - 파일·OCR 저장과 AI 룰 검증(validateAfterUpload)은 동일 트랜잭션
                    - 예외는 GlobalExceptionHandler로 전달 (DataAccessException은 DATABASE_ERROR 등)
                    """
    )
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @RequireMenuPermission(menuId = MenuId.SHIPPING, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<ShippingDocumentUploadRes>> upload(
            @AuthenticationPrincipal Member member,
            @RequestPart(value = "blFile", required = false) MultipartFile blFile,
            @RequestPart(value = "invFile", required = false) MultipartFile invFile,
            @RequestPart(value = "ipFile", required = false) MultipartFile ipFile,
            @RequestPart(value = "plFile", required = false) MultipartFile plFile,
            @Parameter(description = "업체 PK (선택). 미입력 시 공통 룰만 판정")
            @RequestParam(value = "companyId", required = false) Long companyId,
            @Valid @RequestPart("ocrResults") ShippingDocumentUploadOcrReq ocrResults
    ) {
        return DefaultRes.buildCreateMsg(
                shippingDocumentUploadService.upload(
                        blFile,
                        invFile,
                        ipFile,
                        plFile,
                        companyId,
                        ocrResults,
                        member
                )
        );
    }

    @Operation(
            summary = "선적 서류 OCR 추출",
            description = """
                    PDF, JPG, PNG 파일을 업로드하여 GPT OCR 추출 후 JSON으로 반환합니다.
                    - files: 복수 파일 업로드 (목록·각 MultipartFile이 null/empty면 BLANK_FILE)
                    - 복수 파일: 한 파일이라도 실패하면 전체 요청이 예외로 실패한다 (부분 성공 없음)
                    - blTemplateId: B/L OCR 템플릿 PK (선택, _BL 파일에만 적용)
                    - invTemplateId: Invoice OCR 템플릿 PK (선택, _INV·_IP 파일에 적용)
                    - plTemplateId: Packing List OCR 템플릿 PK (선택, _PL·_IP 파일에 적용)
                    - 문서유형과 무관한 templateId는 해당 파일 처리 시 무시한다
                      (예: _INV 파일에 blTemplateId만 있으면 표준 필드 추출, blTemplateId는 무시)
                    - 템플릿 미입력 시 해당 문서유형 표준 필드 자동 추출
                    - 템플릿 입력 시 ocr_column 힌트 + 표준 필드 전체 추출, 템플릿 미정의 필드는 자동 감지
                    - 파일명 접미사로 문서 유형 판별: _BL (B/L), _INV (Invoice), _IP (Invoice+P/L 합본), _PL (Packing List)
                    - _IP: 모든 페이지가 Invoice만일 수 있음, 페이지마다 invoiceNo·라인 정보가 다를 수 있음
                    - Invoice: invoiceNo별 그룹, invoiceTotal·exporter·consignee + lines(...)
                    - packingListOcr / billOfLandingOcr 는 invoiceNo별 배열 (단일 객체도 배열로 정규화)
                    - FE 매핑(/upload ocrResults): billOfLandingOcr→billOfLanding, invoiceOcr→invoice, packingListOcr→packingList
                    - _IP에서 P/L(pieces)는 없을 수 있음 (있을 때만 packingListOcr[] 반환)
                    - 1차 전사 후 OpenAI에 올린 vision file id는 삭제 시도(실패해도 OCR 결과는 유지)
                    - 템플릿 입력 시(적용되는 경우) 템플릿 문서유형과 파일 유형 일치 필요
                      (invTemplateId → INV 템플릿, plTemplateId → P/L 템플릿, _IP는 inv+pl 동시 적용 가능)
                    - PDF 다중 페이지는 전체 페이지를 이미지로 변환 후 OCR
                    - 복수 파일은 병렬 추출 (최대 4 동시). 한 파일이라도 실패하면 전체 요청 실패
                    - vision 이미지는 파일당 1회 업로드 후 1차 전사·material 재확인에 재사용
                    - OCR 결과는 응답으로만 반환 (DB 저장 없음)
                    - 예외는 GlobalExceptionHandler로 전달 (DataAccessException은 DATABASE_ERROR 등)
                    """
    )
    @RequireMenuPermission(menuId = MenuId.SHIPPING, permissions = MenuPermissionBit.VIEW)
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DefaultRes.ApiResponse<OcrExtractRes>> ocr(
            @RequestPart("files") List<MultipartFile> files,
            @Parameter(description = "B/L OCR 템플릿 PK (선택)")
            @RequestParam(value = "blTemplateId", required = false) Long blTemplateId,
            @Parameter(description = "Invoice OCR 템플릿 PK (선택, _INV·_IP 파일)")
            @RequestParam(value = "invTemplateId", required = false) Long invTemplateId,
            @Parameter(description = "Packing List OCR 템플릿 PK (선택, _PL·_IP 파일)")
            @RequestParam(value = "plTemplateId", required = false) Long plTemplateId
    ) {
        OcrExtractTemplateIds templateIds = new OcrExtractTemplateIds(
                blTemplateId,
                invTemplateId,
                plTemplateId
        );
        return DefaultRes.build(ocrService.extract(files, templateIds));
    }
}
