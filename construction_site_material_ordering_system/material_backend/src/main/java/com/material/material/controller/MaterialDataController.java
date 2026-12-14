package com.material.material.controller;

import com.material.admin.account.controller.AdmAccountController;
import com.material.common.DefaultRes;
import com.material.common.PaginationReq;
import com.material.material.dto.req.GetCategoryListReq;
import com.material.material.dto.req.SearchMaterialDataCategoryReq;
import com.material.material.dto.req.SearchMaterialDataReq;
import com.material.material.dto.req.UpdateMaterialDataReq;
import com.material.material.dto.res.*;
import com.material.material.service.MaterialCategoryBackfillService;
import com.material.material.service.MaterialDataService;
import com.material.material.service.MaterialFileDownloadService;
import com.material.material.service.MaterialFileUploadService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/material")
@RequiredArgsConstructor
public class MaterialDataController {
    private static final Logger log = LoggerFactory.getLogger(MaterialDataController.class);
    private final MaterialDataService materialDataService;
    private final MaterialFileDownloadService materialFileDownloadService;
    private final MaterialFileUploadService materialFileUploadService;
    private final MaterialCategoryBackfillService materialCategoryBackfillService;

    @GetMapping
    @Operation(summary = "자재DATA - 자재목록 조회 api [해당 현장의 lv2, lv3 관리자만 호출 가능]", description = "자재Data - 자재목록 조회 api")
    @PreAuthorize("@authz.lv2ToLv3UserInTheSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetMaterialDataRes>>> getMaterialData(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @Valid @ParameterObject PaginationReq paginationReq
    )
    {
        log.info("자재DATA - 자재목록 조회 api [해당 현장의 lv2, lv3 관리자만 호출 가능] 호출 - user : {}, siteIds : {}, limit : {}, pageNo : {}", user.getUid(), siteIds, paginationReq.getLimit(), paginationReq.getPageNo());
        return DefaultRes.build(materialDataService.getMaterialDataRes(paginationReq, siteIds));
    }

    @GetMapping("/{materialId}")
    @Operation(summary = "자재DATA상세 조회api [해당 현장의 lv2, lv3관리자만 호출 가능]", description = "자재DATA - 자재DATA상세 조회 api")
    @PreAuthorize("@authz.lv2ToLv3UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialDataRes>> getMaterialDataDetail(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long materialId,
            @RequestParam Long siteId
    ) {
        log.info("자재DATA상세 조회api [해당 현장의 lv2, lv3관리자만 호출 가능] 호출 - user : {}, materialId : {}, siteId : {}", user, materialId, siteId);
        return DefaultRes.build(materialDataService.getMaterialDataDetail(user, materialId, siteId));
    }

    @GetMapping("/excel/template")
    @Operation(summary = "자재 DATA 업로드 양식 다운로드", description = "자재 Data 업로드 양식 다운로드")
    public ResponseEntity<byte[]> downloadMaterialDataTemplate() {
        log.info("자재 DATA 업로드 양식 다운로드 호출");
        try {
            String filename = "자재발주시스템_자재DATA_엑셀업로드양식.xlsx";
            byte[] excel = materialFileDownloadService.downloadEmptyFileTemplate(filename);
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );
            httpHeaders.setContentType(MediaType.parseMediaType(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            ));

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("자재 DATA 업로드 양식 다운로드 에러 발생 - errorMessage : {}", e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/manual")
    @Operation(summary = "자재 DATA 메뉴얼 다운로드", description = "자재 DATA 메뉴얼 다운로드")
    public ResponseEntity<byte[]> downloadMaterialDataManual() {
        log.info("자재 DATA 메뉴얼 다운로드 호출");
        try {
            String filename = "자재등록 업로드 메뉴얼.pdf";
            byte[] excel = materialFileDownloadService.downloadEmptyFileTemplate(filename);
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );

            //pdf 타입으로
            httpHeaders.setContentType(
                    MediaType.parseMediaType("application/pdf")
            );

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("자재 DATA 메뉴얼 다운로드 에러 발생 - errorMessage : {}", e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/excel/list")
    @Operation(summary = "자재 DATA 목록 엑셀 파일 다운로드 [lv2, lv3 관리자만 호출가능]", description = "자재 DATA 목록 엑셀파일로 다운로드")
    @PreAuthorize("@authz.lv2ToLv3UserInTheSites(#user, #siteIds)")
    public ResponseEntity<byte[]> downloadMaterialDataList(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds
    ) {
        log.info("자재 DATA 목록 엑셀 파일 다운로드 [lv2, lv3 관리자만 호출가능] 호출 : user : {}, siteIds : {}", user.getUid(), siteIds);
        try{
            String filename = "자재발주시스템_자재DATA.xlsx";
            byte[] excel = materialFileDownloadService.exportMaterialDataDto(
                    materialDataService.getMaterialDataExcelRes(siteIds)
            );
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );
            // ✅ XLSX MIME 타입으로 변경
            httpHeaders.setContentType(MediaType.parseMediaType(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            ));

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("자재 DATA 목록 엑셀 파일 다운로드 [lv2, lv3 관리자만 호출가능] 에러 발생 : user : {}, erroeMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @PostMapping(value = "/excel/list", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "자재 DATA 목록 엑셀파일 업로드 [해당 현자의 lv3 관리자만 업로드 가능]", description = "자재 DATA 목록 엑셀파일 업로드")
    @PreAuthorize("@authz.lv3UserInThisSite(#user, #siteId)")
    public ResponseEntity<byte[]> uploadMaterialDataList(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam Long siteId,
            @RequestPart("file") MultipartFile file
    ) {
        log.info("자재 DATA 목록 엑셀파일 업로드 [해당 현자의 lv3 관리자만 업로드 가능] 호출 - user : {}, siteId : {}", user.getUid(), siteId);
        try{
            UploadMaterialDataRes res = materialFileUploadService.readAndUpdate(file, siteId, user);
            String filename = "자재목록_업로드결과.xlsx";
            byte[] excel = materialFileDownloadService.exportExcelUploadResult(
                    res
            );
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );
            // ✅ XLSX MIME 타입으로 변경
            httpHeaders.setContentType(MediaType.parseMediaType(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            ));
            httpHeaders.add("X-fail-upload-count", String.valueOf(res.getUploadResultStatistics().getFailCount()));

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("자재 DATA 목록 엑셀파일 업로드 [해당 현자의 lv3 관리자만 업로드 가능] 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @PatchMapping
    @Operation(summary = "자재 데이터 수정[수정할 자재 데이터가 어떤 현장에 속하는지 검사 그리고 내가 그 현장의 lv3 관리자 인지 검사]", description = "자재 데이터 수정")
    @PreAuthorize("@authz.lv3UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialDataRes>> updateMaterialData(
            @AuthenticationPrincipal LoginRes user,
            @Valid @RequestBody UpdateMaterialDataReq req,
            @RequestParam Long siteId
    ) {
        log.info("자재 데이터 수정[수정할 자재 데이터가 어떤 현장에 속하는지 검사 그리고 내가 그 현장의 lv3 관리자 인지 검사] 호출 - user : {}, materialId : {}, materialTypeId : {}, supplyTypeId : {}, category1 : {}, category2 : {}, category3 : {}, productName : {}, spec : {}, spec1 : {}, spec2 :{}, spec3 :{}, size : {}, unitPrice : {}, initialQty : {}, vendors : {}",
                user.getUid(), req.getMaterialId(), req.getMaterialTypeId(), req.getSupplyTypeId(), req.getCategory1(), req.getCategory2(), req.getCategory3(), req.getProductName(), req.getSpec(), req.getSpec1(), req.getSpec2(), req.getSpec3(), req.getSize(), req.getUnitPrice(), req.getInitialQty(), req.getVendors());
        return DefaultRes.build(materialDataService.updateMaterialData(user, req, siteId));
    }

    @GetMapping("/category")
    @Operation(summary = "자재 데이터 카테고리 목록 조회[유저가 해당 현장의 관리자 인지 검사 | lv2 ~ lv4]", description = "자재 데이터 카테고리 목록 조회")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetCategoryListRes>>> getCategoryList(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam Long siteId,
            @ParameterObject GetCategoryListReq req
    ) {
        log.info("자재 데이터 카테고리 목록 조회[유저가 해당 현장의 관리자 인지 검사 | lv2 ~ lv4] 호출 - user : {}, category1 : {}, category2 : {}, categoryNumber : {}", user.getUid(), req.getCategory1(), req.getCategory2(), req.getCategoryNumber());
        return DefaultRes.build(materialDataService.getCategoryList(req, siteId));
    }

    @GetMapping("/search")
    @Operation(summary = "카테고리와 품목명으로 품목 검색하기 [유저가 해당 현장의 관리자 인지 검사 | lv2 ~ lv4] - deleted", description = "카테고리와 품목명으로 품목 검색하기")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<SearchMaterialDataRes>>> searchWithCategory(
            @RequestParam Long siteId,
            @ParameterObject SearchMaterialDataReq req,
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("카테고리와 품목명으로 품목 검색하기 [유저가 해당 현장의 관리자 인지 검사 | lv2 ~ lv4] 호출 - user : {}, productName : {}, category1 : {}, category2 : {}, category3 : {}, siteId : {}", user.getUid(), req.getProductName(), req.getCategory1(), req.getCategory2(), req.getCategory3(), siteId);
        return DefaultRes.build(materialDataService.searchWithCategory(req, siteId, user));
    }

    @GetMapping("/search/category")
    @Operation(summary = "자재 DATA 카테고리 셀렉트 박스 api (검색 범위 : 카테고리1, 카테고리2, 카테고리3, 품명, 재질/규격, 스펙1, 스펙2, 스펙3, 사이즈) [유저가 해당 현장의 구성원인지 검사 | lv2 ~ lv5]")
    @PreAuthorize("@authz.lv2ToLv5UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<SearchCategoryRes>>> searchCategory(
            @RequestParam Long siteId,
            @ParameterObject SearchMaterialDataCategoryReq req,
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("자재 DATA 카테고리 셀렉트 박스 api (검색 범위 : 카테고리1, 카테고리2, 카테고리3, 품명, 재질/규격, 스펙1, 스펙2, 스펙3, 사이즈) [searchCategory] 호출 - siteId : {}, req : {}, user : {}", siteId, req, user);
        return DefaultRes.build(materialDataService.searchCategory(user, req, siteId));
    }

    @GetMapping("/search/material")
    @Operation(summary = "카테고리 1,2,3으로 자재 DATA 검색하기 | lv2 ~ lv5")
    @PreAuthorize("@authz.lv2ToLv5UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<SearchMaterialDataRes>>> searchMaterialData(
            @RequestParam Long siteId,
            @ParameterObject SearchMaterialDataReq req,
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("카테고리 1,2,3으로 자재 DATA 검색하기[searchMaterialData] 호출 - user : {}, req : {}, siteId : {}", user.getUid(), req, siteId);
        return DefaultRes.build(materialDataService.searchMaterialData(user, req, siteId));
    }

    @GetMapping("/latest/update/list")
    @Operation(summary = "자재 DATA 최근 업데이트 이력(2개) [유저가 해당 현장의 관리자 인지 검사 | lv2 ~ lv3]",  description = "자재 DATA 최근 수정 이력 반환")
    @PreAuthorize("@authz.lv2ToLv3UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetMaterialDataLatestUpdateHistoryRes>>> getMaterialDataLatestUpdateHistory(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam Long siteId
    ) {
        log.info("자재 DATA 최근 업데이트 이력(2개) [유저가 해당 현장의 관리자 인지 검사 | lv2 ~ lv3] 호출 - user : {}, siteId : {}", user.getUid(), siteId);
        return DefaultRes.build(materialDataService.getMaterialDataLatestUpdateHistory(siteId));
    }

    @Hidden
    @PostMapping("/admin/backfill-category-norm")
    @Operation(summary = "[관리] material category norm/hash backfill", description = "DDL Step A 후 1회 실행 → Step C UK/INDEX 생성")
    public ResponseEntity<DefaultRes.ApiResponse<Map<String, Object>>> backfillCategoryNorm() {
        log.info("category norm backfill 호출");
        return DefaultRes.build(materialCategoryBackfillService.backfillAll());
    }

//    @Hidden // Todo 배포시 삭제
//    @PostMapping("/test/set/product")
//    @Operation(summary = "자재 DATA 품목 채워넣기", description = "[임시용] 자재 DATA 품목 채워넣기")
//    public ResponseEntity<DefaultRes.ApiResponse<String>> setProduct() {
//        return DefaultRes.build(materialDataService.updateProduct());
//    }

//    @PostMapping("/test/set/material/null/cateogry")
//    @Operation(summary = "지급 요청 카테고리 업데이트 안 된 곳 업데이트", description = "[임시용] 자재 요청 카테고리 채우기")
//    public ResponseEntity<DefaultRes.ApiResponse<String>> setMaterialCategory() {
//        return DefaultRes.build(materialDataService.updateCategory());
//    }

    //@Hidden
//    @PostMapping("/test/set/material/request")
//    @Operation(summary = "지급 요청 카테고리 파싱 업데이트", description = "[임시용] 지재 요청 카테고리 파싱")
//    public ResponseEntity<DefaultRes.ApiResponse<String>> setMaterialRequestCategory() {
//        return DefaultRes.build(materialDataService.updateMaterialRequestCategory());
//    }

//    @PostMapping("/test/set/purchase/request")
//    @Operation(summary = "구매 요청 카테고리 파싱 업데이트", description = "[임시용] 구매 요청 카테고리 파싱")
//    public ResponseEntity<DefaultRes.ApiResponse<String>> setPurchaseRequestCategory() {
//        return DefaultRes.build(materialDataService.updatePurchaseRequestCategory());
//    }

}
