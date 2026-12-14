package com.hanahearing.orders.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.exception.RedirectException;
import com.hanahearing.orders.dto.req.*;
import com.hanahearing.orders.dto.res.*;
import com.hanahearing.orders.kginicis.dto.req.PgCancelReq;
import com.hanahearing.orders.kginicis.dto.req.PgPaymentApprovalReq;
import com.hanahearing.orders.kginicis.dto.req.PgRequestInitReq;
import com.hanahearing.orders.kginicis.dto.res.PgRequestInitRes;
import com.hanahearing.orders.service.OrderDepositPaymentService;
import com.hanahearing.orders.service.OrdersService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/orders")
@Tag(name = "주문관리 컨트롤러", description = "")
public class OrdersController {
    private final OrdersService ordersService;
    private final OrderDepositPaymentService orderDepositPaymentService;

    // 주문 목록 조회
    @GetMapping("/{franchiseId}/list")
    @Operation(summary = "주문 목록 조회", description = "")
    public ResponseEntity<FindOrdersRes> findOrders(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @ParameterObject @Valid FindOrdersReq req) {
        return DefaultRes.build(ordersService.findOrders(req));
    }

    // 주문 상세 조회
    @GetMapping("/{franchiseId}/{ordersId}")
    @Operation(summary = "주문 상세 조회", description = "")
    public ResponseEntity<GetOrdersRes> getOrders(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @PathVariable(value = "ordersId") Long ordersId) {
        return DefaultRes.build(ordersService.getOrders(user, ordersId));
    }

    // 주문 상세 조회 시 주문 상품 별 주문서 조회
    @GetMapping("/{franchiseId}/{ordersId}/{ordersItemId}/document")
    @Operation(summary = "주문 상세 조회 시 주문 상품 별 주문서 조회", description = "")
    public ResponseEntity<GetOrdersItemDocumentRes> getOrdersItemDocument(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @PathVariable(value = "ordersId") Long ordersId,
                                                              @PathVariable(value = "ordersItemId") Long ordersItemId) {
        return DefaultRes.build(ordersService.getOrdersItemDocument(ordersItemId));
    }

    // 주문 등록하기
    @PostMapping(value = "/{franchiseId}")
    @Operation(summary = "주문 등록하기", description = "")
    public ResponseEntity<CreateOrdersRes> createOrders(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @RequestBody @Valid CreateOrdersReq req) {
        return DefaultRes.build(ordersService.createOrders(user, franchiseId, req));
    }

    @DeleteMapping(value = "/{franchiseId}/{ordersId}")
    @Operation(summary = "결제모달 취소하면 주문삭제", description = "")
    public ResponseEntity<CreateOrdersRes> deleteOrdersBeforePay(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId,
                                                                 @PathVariable(value = "ordersId") Long ordersId) {
        ordersService.deleteOrders(user, franchiseId, ordersId);
        return DefaultRes.build(null, "주문취소하였습니다.");
    }

    // 주문 등록 시 파일 업로드 하기
    @PostMapping(value = "/{franchiseId}/document-files", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "주문 등록 시 파일 업로드 하기", description = "")
    public ResponseEntity<?> createOrdersDocumentFiles(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @ModelAttribute CreateOrdersItemDocumentFilesReq req) {
        ordersService.createOrdersDocumentFiles(req, franchiseId);
        return DefaultRes.buildCreateMsg();
    }

    // PG 결제요청 초기 데이터 생성
    @PostMapping(value = "/pg/payments/init")
    @Operation(summary = "PG 결제요청 초기 데이터 생성", description = "")
    public ResponseEntity<PgRequestInitRes> initializePgRequest(@AuthenticationPrincipal User user, @RequestBody @Valid PgRequestInitReq req) {
        return DefaultRes.build(ordersService.initializePgRequest(user, req));
    }

    // PG 결제 승인 요청
    @PostMapping(value = "/pg/payments/approval")
    @Operation(summary = "PG 결제 승인 요청", description = "")
    public void requestPgPaymentApproval(@AuthenticationPrincipal User user, @RequestParam Map<String, String> reqMap, HttpServletResponse response) {
        PgPaymentApprovalReq req = PgPaymentApprovalReq.fromMap(reqMap);
        String redirectUrl = ordersService.controlPgPaymentApproval(user, req);
        try{
            response.sendRedirect(redirectUrl);
        }catch (Exception e){
            throw new RedirectException();
        }
    }

    // PG 결제 전체 취소 요청
    @PostMapping(value = "/pg/payments/cancel/whole")
    @Operation(summary = "PG 결제 전체 취소 요청", description = "")
    public ResponseEntity<Long> requestPgPaymentCancelWhole(@AuthenticationPrincipal User user, @RequestBody @Valid PgCancelReq req) {
        return DefaultRes.build(ordersService.controlPgPaymentCancelWhole(user, req));
    }

    // PG 결제 부분 취소 요청
    @PostMapping(value = "/pg/payments/cancel/part")
    @Operation(summary = "PG 결제 부분 취소 요청", description = "")
    public ResponseEntity<Long> requestPgPaymentCancelPart(@AuthenticationPrincipal User user, @RequestBody @Valid PgCancelReq req) {
        return DefaultRes.build(ordersService.controlPgPaymentCancelPart(user, req));
    }

    // 주문 등록 시 결제 데이터 처리
    @PostMapping("/{franchiseId}/{ordersId}/payment")
    @Operation(summary = "주문 시 결제 정보 생성하기", description = "")
    public ResponseEntity<Long> createOrdersPaymentData(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @PathVariable(value = "ordersId") Long ordersId,
                                                  @RequestBody @Valid CreateOrdersPaymentReq req) {
        return DefaultRes.build(ordersService.createOrdersPayment(user, ordersId, req,
            franchiseId));
    }

    // 주문 등록 시 성공 혹은 실패화면에서의 조회
    @GetMapping("/{franchiseId}/{ordersId}/payment")
    @Operation(summary = "주문 시 결제 정보 조회하기", description = "")
    public ResponseEntity<GetOrdersPaymentRes> getOrdersPaymentData(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @PathVariable(value = "ordersId") Long ordersId) {
        return DefaultRes.build(ordersService.getOrdersPaymentData(ordersId));
    }

    // 예치금 결제 통합 처리
    @PostMapping("/{franchiseId}/{ordersId}/deposit-payment")
    @Operation(summary = "예치금 결제 통합 처리", description = "예치금 차감, 결제 기록 생성, 세금계산서 발행을 통합 처리")
    public ResponseEntity<OrderDepositPaymentRes> processDepositPayment(
            @AuthenticationPrincipal User user,
            @PathVariable(value = "franchiseId") Long franchiseId,
            @PathVariable(value = "ordersId") Long ordersId,
            @RequestBody @Valid OrderDepositPaymentReq req) {
        req.setFranchiseId(franchiseId);
        req.setOrdersId(ordersId);
        return DefaultRes.build(orderDepositPaymentService.processDepositPayment(user, req));
    }

    // 보청기 종류 조회하기
    @GetMapping("/product/aid-category")
    @Operation(summary = "보청기 종류 조회하기", description = "")
    public ResponseEntity<List<FindAidCategoryRes>> findAidCategory(@AuthenticationPrincipal User user) {
        return DefaultRes.build(ordersService.findAidCategory());
    }

    // 제조사 종류 조회하기
    @GetMapping("/product/aid-manufacturer")
    @Operation(summary = "제조사 종류 조회하기", description = "")
    public ResponseEntity<List<FindAidManufacturerRes>> findAidManufacturer(@AuthenticationPrincipal User user) {
        return DefaultRes.build(ordersService.findAidManufacturer());
    }

    // 브랜드(플랫폼) 종류 조회하기
    @GetMapping("/product/aid-platform/{productCategoryId}/{manufacturerId}")
    @Operation(summary = "브랜드(플랫폼) 종류 조회하기", description = "")
    public ResponseEntity<List<FindAidPlatformRes>> findAidPlatform(@AuthenticationPrincipal User user, @PathVariable(value = "productCategoryId") Integer productCategoryId, @PathVariable(value = "manufacturerId") Integer manufacturerId) {
        return DefaultRes.build(ordersService.findAidPlatform(productCategoryId, manufacturerId));
    }

    // 타입 종류 조회하기
    @GetMapping("/product/aid-type/{productCategoryId}/{manufacturerId}")
    @Operation(summary = "타입 종류 조회하기", description = "")
    public ResponseEntity<List<FindAidTypeRes>> findAidType(@AuthenticationPrincipal User user, @PathVariable(value = "productCategoryId") Integer productCategoryId, @PathVariable(value = "manufacturerId") Integer manufacturerId) {
        return DefaultRes.build(ordersService.findAidType(productCategoryId, manufacturerId));
    }

    // 출력 종류 조회하기
    @GetMapping("/product/aid-output/{productCategoryId}/{manufacturerId}")
    @Operation(summary = "출력 종류 조회하기", description = "")
    public ResponseEntity<List<FindAidOutputTypeRes>> findAidOutputType(@AuthenticationPrincipal User user, @PathVariable(value = "productCategoryId") Integer productCategoryId, @PathVariable(value = "manufacturerId") Integer manufacturerId) {
        return DefaultRes.build(ordersService.findAidOutputType(productCategoryId, manufacturerId));
    }

    // 주문을 위한 상품 목록 조회
    @PostMapping("/product/list/{franchiseId}")
    @Operation(summary = "주문을 위한 상품 목록 조회", description = "")
    public ResponseEntity<FindProductForOrdersRes> findProductForOrders(@AuthenticationPrincipal User user, @RequestBody @Valid FindProductForOrdersReq req, @PathVariable(value = "franchiseId") Integer franchiseId) {
        req.setFranchiseId(franchiseId);
        return DefaultRes.build(ordersService.findProductsForOrders(req, franchiseId));
    }

    @PostMapping("/{ordersId}/check")
    @Operation(summary = "", description = "")
    @PreAuthorize("@authValidator.validateAuthOrderId(#user, #ordersId)")
    public ResponseEntity<?> check(@AuthenticationPrincipal User user, @PathVariable(value="ordersId") Long ordersId) {
        ordersService.check(user, ordersId);
        return DefaultRes.build(null,"처리되었습니다.");
    }

    @GetMapping("/{franchiseId}/excel-download")
    @Operation(summary = "주문 목록 excel 다운로드", description = "")
    @PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #franchiseId, \"EXCEL\")")
    public ResponseEntity<byte[]> excelDownload(@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId, @ParameterObject @Valid FindOrdersReq req) {
        try {
            byte[] excel = ordersService.excelDownload(req);
            String filename = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("주문목록");
            return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, filename);
        } catch (Exception e) {
            log.error("Failed to download orders Excel", e);
            return new ResponseEntity<>(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
