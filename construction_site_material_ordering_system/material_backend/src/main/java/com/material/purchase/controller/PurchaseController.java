package com.material.purchase.controller;

import com.material.common.DefaultRes;
import com.material.common.permission.SitePermissionService;
import com.material.purchase.dto.page.GetPurchaseRequestDataResWithPage;
import com.material.purchase.dto.req.*;
import com.material.purchase.dto.res.*;
import com.material.purchase.service.PurchaseFileDownloadService;
import com.material.purchase.service.PurchaseService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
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
@RequestMapping("/api/purchase")
@Tag(name = "구매 요청 API")
@RequiredArgsConstructor
@Slf4j
public class PurchaseController {
    private final PurchaseService purchaseService;
    private final PurchaseFileDownloadService purchaseFileDownloadService;

    @GetMapping
    @Operation(summary = "구매 요청 내역 리스트 조회 (해당 현장에 소속되어있어야함 lv2 ~ lv5)", description = "구매 요청 내역 리스트 조회")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDataResWithPage<GetPurchaseRequestDataRes>>> getPurchaseRequestDataList(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @ParameterObject GetPurchaseRequestDataReq getPurchaseRequestDataReq
    ) {
        log.info("구매 요청 내역 리스트 조회 (해당 현장에 소속되어있어야함 lv2 ~ lv5) 호출 - user : {}, siteIds : {}, gubun : {}, limit : {}, pageNo : {}", user.getUid(), siteIds, getPurchaseRequestDataReq.getGubun(), getPurchaseRequestDataReq.getLimit(), getPurchaseRequestDataReq.getPageNo());
        return DefaultRes.build(purchaseService.getPurchaseRequestDataResList(getPurchaseRequestDataReq, siteIds, user));
    }

    @GetMapping("/total")
    @Operation(summary = "발주 자재 합계 금액(해당 현장에 소속되어있어야함 lv2 ~ lv5)", description = "발주자재 합계 금액")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<GetOrderedMaterialTotalPriceRes>> getOrderedMaterialTotalPrice(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds
    ) {
        log.info("발주 자재 합계 금액[getOrderedMaterialTotalPrice] 호출 - 시간 : {}, user : {}, siteIds : {}", LocalDateTime.now(), user, siteIds);
        return DefaultRes.build(purchaseService.getOrderedMaterialTotalPrice(siteIds, user));
    }

    @GetMapping("/excel/list")
    @Operation(summary = "구매 요청 내역 리스트 엑셀 다운로드 (해당 현장에 소속되어있어야함 lv2 ~ lv5)", description = "구매 요청 내역 리스트 엑셀 다운로드")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<byte[]> downloadPurchaseRequestList(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @ParameterObject GetDownloadPurchaseRequestDataReq getDownloadPurchaseRequestDataReq
            ) {
        log.info("구매 요청 내역 리스트 엑셀 다운로드 (해당 현장에 소속되어있어야함 lv2 ~ lv5) [downloadPurchaseRequestList] 호출 - 시간 : {}, user : {}, siteIds : {}, req : {}", LocalDateTime.now(), user, siteIds, getDownloadPurchaseRequestDataReq);
        try{
            String filename = "자재발주시스템_구매요청내역.xlsx";
            byte[] excel = purchaseFileDownloadService.exportPurchaseRequestList(
                purchaseService.getDownloadPurchaseRequestDataList(getDownloadPurchaseRequestDataReq, siteIds, user)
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
            log.error("구매 요청 내역 리스트 엑셀 다운로드 (해당 현장에 소속되어있어야함 lv2 ~ lv5) [downloadPurchaseRequestList] 에러 - 시간 : {}, errorMessage : {}, user : {}, siteIds : {}, req : {}" , LocalDateTime.now(), e.getMessage(), user, siteIds, getDownloadPurchaseRequestDataReq);
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/history/{id}")
    @Operation(summary = "요청 상태 변경 이력 조회 (해당 현장에 소속되어있어야함 lv2 ~ lv5)", description = "요청 상태 변경 이력 조회")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv2ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetPurchaseRequestHistoryRes>>> getChangeHistory(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("요청 상태 변경 이력 조회[getChangeHistory] 호출 - 시간 : {}, user : {}, id : {}", LocalDateTime.now(), user, id);
        return DefaultRes.build(purchaseService.getPurchaseRequestHistory(id));
    }

    @GetMapping("/detail/{id}")
    @Operation(summary = "구매 요청 상세 조회 (해당 현장에 소속되어있어야함 lv2 ~ lv5)", description = "구매 요청 상세 조회")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv2ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> getPurchaseRequestDetail(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("구매 요청 상세 조회[getPurchaseRequestDetail] 호출 - 시간 : {}, user : {}, id : {}", LocalDateTime.now(), user, id);
        return DefaultRes.build(purchaseService.getPurchaseRequestDetail(id, user));
    }

    @PostMapping("/payment/{id}")
    @Operation(summary = "지급 완료 처리 (해당 현장에 소속되어있어야함 lv3 ~ lv4)", description = "지급 완료 처리")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<PaymentCompleteRes>> paymentComplete(
            @PathVariable Long id,
            @RequestBody UpdatePurchaseStatusReq req,
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("지급 완료 처리[paymentComplete] 호출 - 시간 : {}, user : {}, id : {}, req : {}", LocalDateTime.now(), user, id, req);
        return DefaultRes.build(purchaseService.paymentComplete(id, req, user));
    }

    @PostMapping("/list")
    @Operation(summary = "구매 요청 처리 (해당 현장에 소속되어있어야함 lv3 ~ lv5)", description = "구매 요청 처리")
    @PreAuthorize("@authz.userCanAccessThePurchaseRequestsAsLv3ToLv5(#user, #purchaseRequestListReqList)")
    public ResponseEntity<DefaultRes.ApiResponse<List<PurchaseRequestListReq>>> purchaseRequest(
            @RequestBody @Valid List<PurchaseRequestListReq> purchaseRequestListReqList,
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("구매 요청 처리[purchaseRequest] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), user, purchaseRequestListReqList);
        return DefaultRes.build(purchaseService.purchaseRequest(purchaseRequestListReqList, user));
    }

    @PostMapping("/cancel/{id}")
    @Operation(summary = "구매 요청 취소 처리 (해당 현장에 소속되어있어야함 lv3 ~ lv5)", description = "구매 요청 취소 처리")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> purchaseCancel(
            @PathVariable Long id,
            @AuthenticationPrincipal LoginRes user,
            @RequestBody UpdatePurchaseStatusReq req
    ) {
        log.info("구매 요청 취소 처리[purchaseCancel] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), user, req);
        return DefaultRes.build(purchaseService.purchaseCancel(id, user, req));
    }

    @PostMapping("/returned/{id}")
    @Operation(summary = "반려 처리 (해당 현장에 소속되어있어야함 lv3 ~ lv4)", description = "반려 처리")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> purchaseReturned(
            @PathVariable Long id,
            @AuthenticationPrincipal LoginRes user,
            @RequestBody UpdatePurchaseStatusReq req
    ) {
        log.info("반려 처리 처리[purchaseReturned] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), user, req);
        return DefaultRes.build(purchaseService.purchaseReturned(id, user, req));
    }

    @PostMapping("/ordered/{id}")
    @Operation(summary = "발주완료 처리 (해당 현장에 소속되어있어야함 lv3 ~ lv4)", description = "발주완료 처리")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> purchaseOrdered(
            @PathVariable Long id,
            @AuthenticationPrincipal LoginRes user,
            @RequestBody UpdatePurchaseStatusReq req
    ) {
        log.info("발주완료 처리[purchaseOrdered] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), user, req);
        return DefaultRes.build(purchaseService.purchaseOrdered(id, user, req));
    }

    @PatchMapping("/{id}")
    @Operation(summary = "구매 요청 변경 (해당 현장에 소속되어야함 lv3 ~ lv5)", description = "구매 요청 변경")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> patchPurchase(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id,
            @RequestBody PatchPurchaseReq req
    ) {
        log.info("구매 요청 변경[patchPurchase] 호출 - 시간 : {}, user : {}, id : {}, req : {}", LocalDateTime.now(), user, id, req);
        return DefaultRes.build(purchaseService.patchPurchaseRequest(req, id, user));
    }

    @PostMapping("/product/{id}")
    @Operation(summary = "구매 품목 변경 (해당 현장에 소속되어야함 lv3)", description = "구매 품목 변경")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> changePurchaseProduct(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody @Valid ChangePurchaseMaterialReq changePurchaseMaterialReq,
            @PathVariable Long id
    ) {
        log.info("구매 품목 변경[changePurchaseProduct] 호출 - 시간 : {}, user : {}, req : {}, id : {}", LocalDateTime.now(), user, changePurchaseMaterialReq, id);
        return DefaultRes.build(purchaseService.changePurchaseProduct(changePurchaseMaterialReq, id, user));
    }

    @PostMapping("/retry/{id}")
    @Operation(summary = "구매 재요청 처리 (해당 현장에 소속되어야함 lv3 ~ lv5)", description = "구매 재요청 처리")
    @PreAuthorize("@authz.userCanAccessThisPurchaseRequestAsLv3ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDetailRes>> retryPurchase(
            @RequestBody UpdatePurchaseStatusReq req,
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        log.info("구매 재요청 처리[retryPurchase] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), user, req);
        return DefaultRes.build(purchaseService.retryPurchase(id, user, req));
    }

    @GetMapping("/search")
    @Operation(summary = "구매 요청 검색 (해당 현장에 소속되어야함 lv2 ~ lv5)", description = "구매 요청 검색")
    @PreAuthorize("@authz.lv2ToLv5UserThisSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<GetPurchaseRequestDataResWithPage<GetPurchaseRequestDataRes>>> searchPurchaseRequest(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds,
            @ParameterObject SearchPurchaseRequestReq req
    ) {
        log.info("구매 요청 검색 (해당 현장에 소속되어야함 lv2 ~ lv5) 호출 - user : {}, siteIds : {}, keyword : {}, gubun : {}, requestTeam : {}, status : {}, categoryOption : {}, requesterOption : {}, quantityOption : {}, amountOption : {}, limit : {}, pageNo : {}",
                user.getUid(), siteIds, req.getKeyword(), req.getGubun(), req.getRequestTeam(), req.getStatus(), req.getCategoryOption(), req.getRequesterOption(), req.getQuantityOption(), req.getAmountOption(), req.getLimit(), req.getPageNo());
        return DefaultRes.build(purchaseService.searchPurchaseRequest(siteIds, req, user));
    }
}
