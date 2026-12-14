package com.hanahearing.orders.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.orders.dto.req.FindOrdersReq;
import com.hanahearing.orders.dto.req.UpdateManufacturerStatusReq;
import com.hanahearing.orders.dto.res.FindOrdersRes;
import com.hanahearing.orders.service.ManufacturerOrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


/**
 * 제조사 주문 관리 REST API 컨트롤러
 * - 제조사가 자사 제품이 포함된 주문을 조회하고 상태를 관리하는 API 제공
 */
@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/manufacturer/orders")
@Tag(name = "제조사 주문관리 API", description = "제조사 계정의 주문 조회 및 상태 관리")
public class ManufacturerOrderController {

    private final ManufacturerOrderService manufacturerOrderService;

    /**
     * 제조사 주문 목록 조회
     * - 제조사가 소속된 자사 제품이 포함된 주문만 조회
     * - 날짜 필터링, 키워드 검색, 페이징 지원
     *
     * @param user JWT 인증된 사용자 정보 (manufacturerId 포함)
     * @param req 검색 조건 (fromDate, toDate, keyword, pageNo, limit 등)
     * @return 제조사가 조회 가능한 주문 목록
     */
    @GetMapping("/list")
    @Operation(
        summary = "제조사 주문 목록 조회",
        description = "제조사가 자사 제품이 포함된 주문 목록을 조회합니다. 페이징, 날짜 필터링, 키워드 검색을 지원합니다.",
        responses = {
            @ApiResponse(
                responseCode = "200",
                description = "조회 성공",
                content = @Content(mediaType = "application/json", schema = @Schema(implementation = FindOrdersRes.class))
            ),
            @ApiResponse(responseCode = "400", description = "잘못된 요청 (필수 필드 누락 등)"),
            @ApiResponse(responseCode = "401", description = "인증 실패"),
            @ApiResponse(responseCode = "403", description = "제조사 권한 없음")
        }
    )
    public ResponseEntity<FindOrdersRes> getManufacturerOrders(
            @AuthenticationPrincipal User user,
            @ParameterObject @Valid FindOrdersReq req) {

        // 제조사 권한 검증
        validateManufacturerRole(user);

        log.info("제조사 주문 목록 조회 시작 - manufacturerIds: {}, pageNo: {}, limit: {}, fromDate: {}, toDate: {}",
            user.getManufacturerIds(), req.getPageNo(), req.getLimit(), req.getFromDate(), req.getToDate());

        FindOrdersRes result = manufacturerOrderService.findManufacturerOrders(req, user);

        log.info("제조사 주문 목록 조회 완료 - manufacturerIds: {}, 전체 개수: {}", user.getManufacturerIds(), result.getTotalSize());

        return DefaultRes.build(result);
    }

    /**
     * 제조사 주문 상품 상태 업데이트 (orders_item 단위)
     * - 주문 상품을 처리/보류/취소 상태로 표시
     * - 상태 변경 시점을 타임스탬프로 기록
     * - 실제 주문 상태(`orders.status`)에는 영향을 주지 않음
     *
     * @param user JWT 인증된 사용자 정보
     * @param ordersItemId 업데이트할 주문 상품 ID
     * @param req 상태 타입 (processed/hold/canceled)
     * @return 상태 업데이트 결과
     */
    @PostMapping("/item/{ordersItemId}/status")
    @Operation(
        summary = "제조사 주문 상품 상태 업데이트",
        description = "주문 상품을 처리/보류/취소 상태로 표시합니다. 상태 변경 시각이 기록됩니다.",
        parameters = {
            @Parameter(name = "ordersItemId", description = "주문 상품 ID", example = "12345", required = true)
        },
        responses = {
            @ApiResponse(responseCode = "200", description = "상태 업데이트 성공"),
            @ApiResponse(responseCode = "400", description = "잘못된 요청"),
            @ApiResponse(responseCode = "401", description = "인증 실패"),
            @ApiResponse(responseCode = "403", description = "제조사 권한 없음 또는 주문 상품 접근 불가"),
            @ApiResponse(responseCode = "404", description = "주문 상품을 찾을 수 없음")
        }
    )
    public ResponseEntity<?> updateManufacturerItemStatus(
            @AuthenticationPrincipal User user,
            @PathVariable Long ordersItemId,
            @RequestBody @Valid UpdateManufacturerStatusReq req) {

        // 제조사 권한 검증
        validateManufacturerRole(user);

        // 주문 상품 접근 권한 검증
        if (!user.getRole().equals("1") && !manufacturerOrderService.canAccessOrderItem(ordersItemId, user.getManufacturerIds())) {
            log.warn("Unauthorized access attempt - manufacturerIds: {}, ordersItemId: {}", user.getManufacturerIds(), ordersItemId);
            throw new IllegalStateException("해당 주문 상품에 접근할 수 없습니다");
        }

        // 관리자 처리만 상태 이력 user_id에 기록하고, 제조사 처리는 null로 저장한다.
        Integer statusUpdatedByUserId = "1".equals(user.getRole()) ? user.getUserId() : null;
        manufacturerOrderService.updateManufacturerItemStatus(
            ordersItemId,
            user.getUserId(),
            statusUpdatedByUserId,
            req.getStatusType(),
            req.getCancelReason(),
            user.getRole()
        );
        log.info("Updated manufacturer item status - userId: {}, ordersItemId: {}, statusType: {}, cancelReason: {}",
            user.getUserId(), ordersItemId, req.getStatusType(), req.getCancelReason());

        return DefaultRes.build(
            null,
            "상태가 정상적으로 업데이트되었습니다"
        );
    }

    /**
     * 사용자의 제조사 권한 검증
     *
     * @param user 인증된 사용자
     * @throws IllegalStateException 제조사 권한이 없거나 제조사 ID가 설정되지 않음
     */
    private void validateManufacturerRole(User user) {
        if (!"4".equals(user.getRole()) && !"1".equals(user.getRole())) {
            throw new IllegalStateException("제조사 권한이 필요합니다");
        }

        if(!"1".equals(user.getRole())) {
            if (user.getManufacturerIds() == null || user.getManufacturerIds().isEmpty()) {
                throw new IllegalStateException("제조사 정보가 설정되지 않았습니다");
            }
        }
    }
}
