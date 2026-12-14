package com.material.material.controller;

import com.material.common.DefaultRes;
import com.material.common.permission.SitePermissionService;
import com.material.material.dto.page.GetMaterialRequestResWithPage;
import com.material.material.dto.req.*;
import com.material.material.dto.res.*;
import com.material.material.service.MaterialRequestFileDownloadService;
import com.material.material.service.MaterialRequestService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/material/request")
@RequiredArgsConstructor
@Slf4j
public class MaterialRequestController {
    private final MaterialRequestService materialRequestService;
    private final MaterialRequestFileDownloadService materialRequestFileDownloadService;

    @GetMapping
    @Operation(summary = "자재요청 - 요청내역 조회 api (lv2 ~ lv5 접근 가능, 해당 현장에 속해야함)", description = "자재요청 - 요청내역 조회 api")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestResWithPage<GetMaterialRequestRes>>> getMaterialRequest(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @ParameterObject GetMaterialRequestReq getMaterialRequestReq

    ) {
        log.info("자재요청 - 요청내역 조회 api (lv2 ~ lv5 접근 가능, 해당 현장에 속해야함)[getMaterialRequest] 호출 - 시간 : {}, user : {}, siteIds : {}, gubun : {}, limit : {}, pageNo : {}", LocalDateTime.now(), user.getUid(), siteIds, getMaterialRequestReq.getGubun(), getMaterialRequestReq.getLimit(), getMaterialRequestReq.getPageNo());
        return DefaultRes.build(materialRequestService.getMaterialRequest(getMaterialRequestReq, siteIds, user));
    }

    @GetMapping("/total")
    @Operation(summary = "요청 자재 합계 금액 (lv2 ~ lv5 접근 가능, 해당 현장에 속해야함)", description = "요청 자재 합계 금액")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestTotalPriceRes>> getMaterialRequestTotalPrice(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds
    ) {
        log.info("요청 자재 합계 금액[getMaterialRequestTotalPrice] 호출 - 시간 : {}, user : {}, siteIds : {}", LocalDateTime.now(), user, siteIds);
        return DefaultRes.build(materialRequestService.getMaterialRequestTotalPrice(siteIds, user));
    }

    @GetMapping("/history/{id}")
    @Operation(summary = "요청 상태 변경 이력 조회 (해당 현장에 속해야함, lv2 ~ lv5)", description = "요청 상태 변경 이력 조회")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv2ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetMaterialRequestHistoryRes>>> getChangeHistory(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("요청 상태 변경 이력 조회[getChangeHistory] 호출 - 시간 : {}, user : {}, id : {}", LocalDateTime.now(), user, id);
        return DefaultRes.build(materialRequestService.getMaterialRequestHistory(id));
    }

    @GetMapping("/detail/{id}")
    @Operation(summary = "자재 요청 상세 조회 (해당 현장에 속해야함, lv2 ~ lv5)", description = "자재 요청 상세 조회")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv2ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestDetailRes>> getMaterialRequestDetail(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("자재 요청 상세 조회[getMaterialRequestDetail] 호출 - 시간 : {}, user : {}, id : {}", LocalDateTime.now(), user, id);
        return DefaultRes.build(materialRequestService.getMaterialRequestDetail(id, user));
    }

    @PostMapping("/payment/{id}")
    @Operation(summary = "지급 완료 처리(해당 현장에 속해야함, lv3 ~ lv4)", description = "지급 완료 처리")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<MaterialRequestPaymentCompleteRes>> paymentComplete(
            @RequestBody @Valid UpdateMaterialRequestStatusReq req,
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("지급 완료 처리[paymentComplete] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, req, id);
        return DefaultRes.build(materialRequestService.paymentComplete(req, id, user));
    }

    @PostMapping("/cancel/{id}")
    @Operation(summary = "요청 취소 처리(해당 현장에 속해야함, lv3 ~ lv5)", description = "요청 취소 처리")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv3ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestDetailRes>> cancelRequest(
            @RequestBody UpdateMaterialRequestStatusReq req,
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("요청 취소 처리[cancelRequest] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, req, id);
        return DefaultRes.build(materialRequestService.requestCancel(req, user, id));
    }

    @PostMapping("/returned/{id}")
    @Operation(summary = "반려 처리(해당 현장에 속해야함, lv3 ~ lv4)", description = "반려 처리")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestDetailRes>> returnedRequest(
            @RequestBody UpdateMaterialRequestStatusReq req,
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("반려 처리[returnedRequest] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, req, id);
        return DefaultRes.build(materialRequestService.returnedRequest(req, user, id));
    }

    @PostMapping("/retry/{id}")
    @Operation(summary = "재요청 처리(해당 현장에 속해야함, lv3 ~ lv5)", description = "재요청 처리")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv3ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestDetailRes>> retryRequest(
            @RequestBody UpdateMaterialRequestStatusReq req,
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("재요청 처리[retryRequest] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, req, id);
        return DefaultRes.build(materialRequestService.retryRequest(req, user, id));
    }

    @PatchMapping("/{id}")
    @Operation(summary = "지급 요청 상세 내용 변경(해당 현장에 속해야함, lv3 ~ lv5)", description = "지급 요청 상세 내용 변경")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv3ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestDetailRes>> patchMaterialRequest(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody PatchMaterialRequestReq patchMaterialRequestReq,
            @PathVariable Long id
    ) {
        log.info("지급 요청 상세 내용 변경[patchMaterialRequest] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, patchMaterialRequestReq, id);
        return DefaultRes.build(materialRequestService.patchMaterialRequest(patchMaterialRequestReq, id, user));
    }

    @PatchMapping("/product/{id}")
    @Operation(summary = "품목 변경하기(해당 현장에 속해야함, lv3)", description = "품목 변경하기")
    @PreAuthorize("@authz.userCanAccessThisMaterialRequestAsLv3(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestDetailRes>> changeMaterial(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody @Valid ChangeMaterialReq changeMaterialReq,
            @PathVariable Long id
    ) {
        log.info("품목 변경하기[changeMaterial] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, changeMaterialReq, id);
        return DefaultRes.build(materialRequestService.changeMaterial(changeMaterialReq, id, user));
    }

    @PostMapping("/list")
    @Operation(summary = "자재 지급 요청(해당 현장에 속해야함, lv3 ~ lv5)", description = "자재 지급 요청")
    @PreAuthorize("@authz.userCanAccessTheMaterialRequestsAsLv3ToLv5(#user, #requestMaterialListReqs)")
    public ResponseEntity<DefaultRes.ApiResponse<List<RequestMaterialListReq>>> requestMaterialList(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody List<RequestMaterialListReq> requestMaterialListReqs
    ) {
        log.info("자재 지급 요청[requestMaterialList] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), user, requestMaterialListReqs);
        return DefaultRes.build(materialRequestService.requestMaterialList(requestMaterialListReqs, user));
    }

    @GetMapping("/excel/list")
    @Operation(summary = "자재 요청 내역 리스트 엑셀 다운로드 (lv2 ~ lv5, 해당 현장에 속해야함)", description = "자재 요청 내역 리스트 엑셀 다운로드")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<byte[]> downloadMaterialRequestList(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @ParameterObject GetDownloadMaterialRequestDataReq getDownloadPurchaseRequestDataReq
    ) {
        log.info("자재 요청 내역 리스트 엑셀 다운로드[downloadMaterialRequestList] 호출 - 시간 : {}, user : {}, siteIds : {}, req : {}", LocalDateTime.now(), user, siteIds, getDownloadPurchaseRequestDataReq);
        try{
            String filename = "자재발주시스템_자재요청내역.xlsx";
            byte[] excel = materialRequestFileDownloadService.exportMaterialRequestDataDto(
                    materialRequestService.getDownloadMaterialRequestDataList(getDownloadPurchaseRequestDataReq, siteIds, user)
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
            log.error("자재 요청 내역 리스트 엑셀 다운로드[downloadMaterialRequestList] 에러 발생 - 시간 : {}, 에러메시지 : {}, user : {}, siteIds : {}, req : {}", LocalDateTime.now(), e.getMessage(), user, siteIds, getDownloadPurchaseRequestDataReq);
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/search")
    @Operation(summary = "자재 요청 내역 검색 (품목 명, 요청팀, 상태 로 검색) - (lv2 ~ lv5, 해당 현장에 속해야함)", description = "검색파라미터에 따른 자재요청 내역을 반환한다.")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMaterialRequestResWithPage<GetMaterialRequestRes>>> searchMaterialRequest(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @ParameterObject SearchMaterialRequestReq req
    ) {
        log.info("자재 요청 내역 검색 (품목 명, 요청팀, 상태 로 검색) - (lv2 ~ lv5, 해당 현장에 속해야함) [searchMaterialRequest] 호출 - 시간 : {}, user : {}, siteIds : {}, keyword : {}, gubun : {}, requestTeam : {}, status : {}, categoryOption : {}, requesterOption : {}, quantityOption : {}, amountOption : {}",
                LocalDateTime.now(), user.getUid(), siteIds, req.getKeyword(), req.getGubun(), req.getRequestTeam(), req.getStatus(), req.getCategoryOption(), req.getRequesterOption(), req.getQuantityOption(), req.getAmountOption());
        return DefaultRes.build(materialRequestService.searchMaterialRequest(user, siteIds, req));
    }

}
