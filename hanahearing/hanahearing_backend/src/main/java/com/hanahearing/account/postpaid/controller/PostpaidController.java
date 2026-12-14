package com.hanahearing.account.postpaid.controller;

import com.hanahearing.account.postpaid.dto.request.PostPaidReq;
import com.hanahearing.account.postpaid.dto.request.PostpaidRequest;
import com.hanahearing.account.postpaid.dto.request.SearchPostPaidReq;
import com.hanahearing.account.postpaid.dto.response.PostpaidDetailData;
import com.hanahearing.account.postpaid.dto.response.SearchPostPaidRes;
import com.hanahearing.account.postpaid.service.PostpaidService;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.User;
import com.hanahearing.exception.RedirectException;
import com.hanahearing.account.postpaid.kginicis.dto.req.PgPaymentApprovalReq;
import com.hanahearing.account.postpaid.kginicis.dto.req.PgRequestInitReq;
import com.hanahearing.account.postpaid.kginicis.dto.res.PgRequestInitRes;
import com.hanahearing.hqinvoice.service.HqInvoiceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;


@Slf4j
@RestController
@RequestMapping("/api/postpaid")
@RequiredArgsConstructor
@Tag(name = "후입금 관리", description = "후입금 조회/등록/수정 api")
public class PostpaidController {

    private final PostpaidService postpaidService;
    private final HqInvoiceService hqInvoiceService;


    // TODO: 후입금 로직 새로 진행
    @GetMapping("/amount/{franchiseId}")
    @Operation(summary = "가맹점 별 미수금 조회")
    public ResponseEntity<Long> getUnpaidAmountByFranchise(@PathVariable Integer franchiseId) {
        return DefaultRes.build(postpaidService.getUnpaidAmountByFranchise(franchiseId));
    }



    @GetMapping("/{franchiseId}")
    @Operation(summary = "후입금 검색")
    public ResponseEntity<SearchPostPaidRes> getPostPaidList(@PathVariable Integer franchiseId,
        @AuthenticationPrincipal User user,
        @ParameterObject SearchPostPaidReq req) {

        req.setFranchiseId(franchiseId);

        return DefaultRes.build(postpaidService.getPostPaidList(req));
    }

    @GetMapping("/postpaid/{hqInvoiceId}")
    @Operation(summary = "후입금 상세")
    public ResponseEntity<HqInvoice> getHqInvoiceDetail(@PathVariable Integer hqInvoiceId) {


        return DefaultRes.build(hqInvoiceService.getHqInvoiceDetail(hqInvoiceId));

    }

    @PostMapping("/payOffPostPaid")
    @Operation(summary = "후입금 납부")
    public ResponseEntity<?> payOffPostPaid(@RequestBody PostPaidReq req) {

        postpaidService.payoffPostpaidByDeposit(req);

        return DefaultRes.buildSaveMsg();
    }


    @GetMapping("/{franchiseId}/excel-download")
    @Operation(summary = "후입금 검색 엑셀 다운로드")
    @PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #franchiseId, \"EXCEL\")")
    public ResponseEntity<byte[]> excelDownload(@PathVariable Integer franchiseId,
                                                @ParameterObject SearchPostPaidReq req,
                                                @AuthenticationPrincipal User user) {
        try {
            req.setFranchiseId(franchiseId);
            byte[] excel = postpaidService.excelDownload(req);
            String fileName = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("후입금내역");
            return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, fileName);
        } catch (java.io.IOException e) {
            throw new RuntimeException("엑셀 생성 실패", e);
        }
    }



    // 1. 후입금 신청
//    @PostMapping("/request")
//    @Operation(summary = "후입금 요청(외상 요청)")
//    public ResponseEntity<Void> requestPostpaid(@RequestBody PostpaidRequest request) {
//        postpaidService.requestPostpaid(request);
//        // TO-DO : 후입금 요청시 후입금 청구서 생성
//        return DefaultRes.build();
//    }
//
//    // 2. 미수금 납부 요청
//    // PG 결제요청 초기 데이터 생성
//    @PostMapping(value = "/pg/payments/init")
//    @Operation(summary = "PG 결제요청 초기 데이터 생성", description = "")
//    public ResponseEntity<PgRequestInitRes> initializePgRequest(@AuthenticationPrincipal User user, @RequestBody @Valid PgRequestInitReq req) {
//        return DefaultRes.build(postpaidService.initializePgRequest(user, req));
//    }
//
//    // PG 결제 승인 요청
//    @PostMapping(value = "/pg/payments/approval")
//    @Operation(summary = "PG 결제 승인 요청", description = "")
//    public void requestPgPaymentApproval(@AuthenticationPrincipal User user, @RequestParam Map<String, String> reqMap, HttpServletResponse response) {
//        PgPaymentApprovalReq req = PgPaymentApprovalReq.fromMap(reqMap);
//        String redirectUrl = postpaidService.controlPgPaymentApproval(user, req);
//        try{
//            response.sendRedirect(redirectUrl);
//        }catch (Exception e){
//            throw new RedirectException();
//        }
//    }
//
//    @PostMapping("/payoff")
//    @Operation(summary = "미수금 납부 완료")
//    public ResponseEntity<Void> updatePostpaidCompleted(@RequestBody List<Long> postpaidIdList) {
//        postpaidService.updatePostpaidCompleted(postpaidIdList);
//
//        // TO-DO : 미수금 납부 완료 시 후입금 관련 청구서 삭제 필요
//        return DefaultRes.build();
//    }
//
//    // 3. 후입금 내역 조회
////    @GetMapping("/")
////    @Operation(summary = "후입금 내역 조회")
////    public ResponseEntity<PostPaidListResponse> findPostpaidListFiltered(@RequestParam(value = "franchiseId", required = false) Integer franchiseId,
////                                                                         @RequestParam(value = "isPaid", required = false) Boolean isPaid,
////                                                                         @RequestParam(value = "startDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
////                                                                         @RequestParam(value = "endDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
////                                                                         @RequestParam(required = false) Integer page,
////                                                                         @RequestParam(required = false) Integer size) {
////        int safePage = (page == null || page <= 0) ? 1 : page; // 디폴트: 1페이지
////        int safeSize = (size == null || size <= 0) ? 10 : size; // 디폴트: 10개
////        return DefaultRes.build(postpaidService.findPostpaidList(franchiseId, isPaid, startDate, endDate, safePage, safeSize));
////    }
//
//
//    // 4. 미수금 한도 초과 여부 조회
//    @GetMapping("/check-limit")
//    @Operation(summary = "미수금 한도 초과 여부 조회(주문 시 사용) - false(한도 초과) true(주문 가능)")
//    public ResponseEntity<Boolean> checkIfPostpaidLimcheckLimitited(@RequestParam("franchiseId") Integer franchiseId) {
//        return DefaultRes.build(postpaidService.checkLimit(franchiseId));
//    }
//
//
//    // 5. 후입금 상세 내역 조회
//    @GetMapping("/{postpaidId}")
//    @Operation(summary = "미수금 내역 상세 조회")
//    public ResponseEntity<PostpaidDetailData> getPostpaidDetail(@PathVariable Long postpaidId) {
//        return DefaultRes.build(postpaidService.getPostpaidDetail(postpaidId));
//    }




}