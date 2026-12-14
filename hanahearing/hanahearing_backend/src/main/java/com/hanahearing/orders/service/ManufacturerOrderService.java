package com.hanahearing.orders.service;

import com.hanahearing.domain.ManufacturerOrderItemStatus;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.orders.dto.FindOrdersData;
import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.orders.dto.req.FindOrdersReq;
import com.hanahearing.orders.dto.res.FindOrdersRes;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.orders.mapper.ManufacturerOrderMapper;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.returns.service.ReturnsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

import static com.hanahearing.common.utils.StringProcessingUtils.formatPhoneNumber;

/**
 * 제조사 주문 관련 비즈니스 로직 서비스
 * - 제조사별 주문 목록 조회 (자사 제품이 포함된 주문만 필터링)
 * - 제조사 상품 상태 업데이트 (처리/보류/취소) - orders_item 단위
 * - 주문 상품 접근 권한 검증
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ManufacturerOrderService {

    private final ManufacturerOrderMapper manufacturerOrderMapper;
    private final OrdersMapper ordersMapper;
    private final ReturnsService returnsService;

    /** 주문 목록 sortBy → SQL (화이트리스트) — OrdersService와 동일 */
    private static final Map<String, String> ORDERS_LIST_SORT = Map.ofEntries(
            Map.entry("centerName", ListSortUtils.text("f.center_name")),
            Map.entry("orderCode", ListSortUtils.text("o.order_code")),
            Map.entry("orderProductSummary", ListSortUtils.text("oi_summary.product_name")),
            Map.entry("ordersAt", "o.orders_at"),
            Map.entry("createdAt", "o.created_at"),
            Map.entry("totalQuantity",
                    "(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false)"),
            Map.entry("purchaseTotalAmount",
                    "(SELECT COALESCE(SUM(oi.purchase_total_price), 0) FROM orders_item oi WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false)"),
            Map.entry("managerName", ListSortUtils.text("u.name")),
            Map.entry("status", "o.status"),
            Map.entry("franchiseTel", ListSortUtils.text("f.franchise_tel")),
            // 고객명: findOrdersRes 의 customer_names 서브쿼리 alias 참조
            Map.entry("customerName", ListSortUtils.text("customer_names.names")),
            // 미확인/처리/보류/취소 pill 건수 — OrdersMapper.xml SELECT 서브쿼리와 동일 표현식
            // (totalQuantity/purchaseTotalAmount와 동일하게 manufacturerId 스코핑 없이 근사 정렬)
            Map.entry("processedCount",
                    "(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
                            + " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
                            + " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
                            + " AND mois.processed_at IS NOT NULL"
                            + " AND mois.processed_at >= COALESCE(mois.hold_at, '1970-01-01'::timestamp)"
                            + " AND mois.processed_at >= COALESCE(mois.canceled_at, '1970-01-01'::timestamp))"),
            Map.entry("holdCount",
                    "(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
                            + " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
                            + " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
                            + " AND mois.hold_at IS NOT NULL"
                            + " AND mois.hold_at > COALESCE(mois.processed_at, '1970-01-01'::timestamp)"
                            + " AND mois.hold_at >= COALESCE(mois.canceled_at, '1970-01-01'::timestamp))"),
            Map.entry("canceledCount",
                    "(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
                            + " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
                            + " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
                            + " AND mois.canceled_at IS NOT NULL"
                            + " AND mois.canceled_at > COALESCE(mois.processed_at, '1970-01-01'::timestamp)"
                            + " AND mois.canceled_at > COALESCE(mois.hold_at, '1970-01-01'::timestamp))"),
            Map.entry("unviewedCount",
                    "(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
                            + " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
                            + " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
                            + " AND (mois.orders_item_id IS NULL"
                            + " OR (mois.processed_at IS NULL AND mois.hold_at IS NULL AND mois.canceled_at IS NULL)))"));

    /**
     * 제조사가 볼 수 있는 주문 목록 조회
     * - 자사 제품이 포함된 주문만 반환
     * - 페이징 처리 포함
     * - 여러 제조사를 담당하는 경우 모든 주문 조회 지원
     *
     * @param req 검색 조건 (날짜, 키워드, 페이징 등)
     * @param user 제조사 사용자 (manufacturerIds 포함)
     * @return 주문 목록 응답
     */
    @Transactional(readOnly = true)
    public FindOrdersRes findManufacturerOrders(FindOrdersReq req, com.hanahearing.domain.User user) {
        if (user.getManufacturerIds() == null || user.getManufacturerIds().isEmpty()) {
            throw new IllegalArgumentException("제조사 정보가 없습니다");
        }

        req.setOrderBy(ListSortUtils.resolveOrderBy(
                req.getSortBy(),
                req.getSortDir(),
                ORDERS_LIST_SORT,
                "o.created_at DESC"));

        List<FindOrdersData> orders = manufacturerOrderMapper.findOrdersByManufacturers(req, user.getManufacturerIds());

        // 전화번호 포맷팅 적용
        orders.forEach(order -> {
            if (order.getFranchiseTel() != null && !order.getFranchiseTel().isEmpty()) {
                order.setFranchiseTel(formatPhoneNumber(order.getFranchiseTel()));
            }
        });

        int totalSize = manufacturerOrderMapper.findOrdersByManufacturersSize(req, user.getManufacturerIds());

        return FindOrdersRes.builder()
                .findOrdersDataList(orders)
                .totalSize(totalSize)
                .build();
    }

    /**
     * 제조사 주문 상품 상태 업데이트 (orders_item 단위)
     * - 처리/보류/취소 상태를 타임스탬프로 기록
     * - 취소 시 자동 반품 처리
     * - 접근 권한 검증 포함
     *
     * @param ordersItemId 주문 상품 ID
     * @param requestUserId 요청 사용자 ID (반품 처리 이력용)
     * @param statusUpdatedByUserId 상태 변경 이력 user_id (관리자 처리면 관리자 ID, 제조사 처리면 null)
     * @param statusType "processed", "hold", "canceled" 중 하나
     * @param cancelReason 취소 사유 (statusType이 "canceled"일 때 필수)
     * @throws IllegalArgumentException 유효하지 않은 상태 타입
     * @throws IllegalStateException 접근 권한 없음 또는 취소 사유 미입력
     */
    @Transactional
    public void updateManufacturerItemStatus(
        Long ordersItemId,
        Integer requestUserId,
        Integer statusUpdatedByUserId,
        String statusType,
        String cancelReason,
        String role
    ) {
        // 주문 상품에서 제조사 ID 조회
        OrdersItem item = ordersMapper.getOrdersItemById(ordersItemId);
        if (item == null) {
            throw new IllegalStateException("주문 상품을 찾을 수 없습니다");
        }

        Integer manufacturerId = item.getManufacturerId();

        // 현재 상태 조회
        ManufacturerOrderItemStatus currentStatus = manufacturerOrderMapper.getManufacturerItemStatus(
            ordersItemId, manufacturerId
        );

        // 이미 취소된 상품은 어떤 상태로도 변경 불가 (중복 취소 방지 포함)
        if (currentStatus != null && currentStatus.getCanceledAt() != null) {
            throw new IllegalStateException("이미 취소된 상품은 상태를 변경할 수 없습니다");
        }

        // 취소 시 24시간 제한 검증 및 취소 사유 필수 검증 (본부는 제외)
        if ("canceled".equalsIgnoreCase(statusType) && !role.equals("1")) {
            // 취소 사유 필수 검증
            if (cancelReason == null || cancelReason.trim().isEmpty()) {
                log.warn("취소 사유 미입력 - ordersItemId: {}", ordersItemId);
                throw new IllegalStateException("취소 사유를 입력해주세요");
            }

            OrdersItem ordersItem = ordersMapper.getOrdersItemById(ordersItemId);
            if (ordersItem != null && ordersItem.getOrdersId() != null) {
                GetOrdersData ordersData = ordersMapper.getOrdersData(ordersItem.getOrdersId(), null);
                if (ordersData != null && ordersData.getCreatedAt() != null) {
                    LocalDateTime orderCreatedAt = ordersData.getCreatedAt();
                    long hoursSinceOrder = ChronoUnit.HOURS.between(orderCreatedAt, LocalDateTime.now());

                    if (hoursSinceOrder >= 24) {
                        log.warn("취소 제한 시간 초과 - ordersItemId: {}, 주문 시간: {}, 경과 시간: {}시간",
                                ordersItemId, orderCreatedAt, hoursSinceOrder);
                        throw new IllegalStateException("주문 후 24시간이 지나 취소할 수 없습니다");
                    }
                }
            }
        }

        // 상태별로 해당 타임스탬프만 업데이트 (다른 타임스탬프는 유지)
        switch (statusType.toLowerCase()) {
            case "processed":
                manufacturerOrderMapper.upsertProcessedAt(ordersItemId, manufacturerId, statusUpdatedByUserId);
                log.info("Updated manufacturer item status to processed - ordersItemId: {}, manufacturerId: {}", ordersItemId, manufacturerId);
                break;
            case "hold":
                manufacturerOrderMapper.upsertHoldAt(ordersItemId, manufacturerId, statusUpdatedByUserId);
                log.info("Updated manufacturer item status to hold - ordersItemId: {}, manufacturerId: {}", ordersItemId, manufacturerId);
                break;
            case "canceled":
                if (returnsService.hasActiveReturnsByOrdersItemId(ordersItemId)) {
                    throw new CommonException(ExceptionCode.RETURNS_EXIST_FOR_ORDER_ITEM);
                }

                manufacturerOrderMapper.upsertCanceledAt(ordersItemId, manufacturerId, cancelReason, statusUpdatedByUserId);
                log.info("Updated manufacturer item status to canceled - ordersItemId: {}, manufacturerId: {}, cancelReason: {}", ordersItemId, manufacturerId, cancelReason);

                // 주문 상품 정보 조회
                OrdersItem ordersItem = ordersMapper.getOrdersItemById(ordersItemId);
                if (ordersItem != null && ordersItem.getOrdersId() != null) {
                    // 주문 헤더에서 franchiseId 조회
                    GetOrdersData ordersData = ordersMapper.getOrdersData(ordersItem.getOrdersId(), null);
                    if (ordersData != null && ordersData.getFranchiseId() != null) {
                        Long franchiseId = ordersData.getFranchiseId().longValue();

                        // 자동 반품 처리
                        Long returnsId = returnsService.processManufacturerCancellationReturns(
                                ordersItemId,
                                franchiseId,
                                requestUserId,
                                cancelReason
                        );

                        if (returnsId != null) {
                            log.info("자동 반품 처리 완료 - ordersItemId: {}, returnsId: {}", ordersItemId, returnsId);

                            // ⭐ 신규: 선결제 재연결
                            returnsService.reconnectCanceledInventoryToPresale(
                                ordersItemId,
                                returnsId,
                                requestUserId
                            );
                            log.info("선결제 재연결 완료 - ordersItemId: {}, returnsId: {}", ordersItemId, returnsId);
                        }
                    }
                }
                break;
            default:
                throw new IllegalArgumentException("유효하지 않은 상태 타입: " + statusType);
        }
    }

    /**
     * 제조사가 주문 상품에 접근할 권한이 있는지 검증
     * (해당 상품이 자사 제품인지 확인)
     * - 여러 제조사를 담당하는 경우 모두 포함 여부 확인
     *
     * @param ordersItemId 주문 상품 ID
     * @param manufacturerIds 제조사 ID 목록
     * @return 접근 가능 여부
     */
    @Transactional(readOnly = true)
    public boolean canAccessOrderItem(Long ordersItemId, List<Integer> manufacturerIds) {
        OrdersItem item = ordersMapper.getOrdersItemById(ordersItemId);
        return item != null && manufacturerIds.contains(item.getManufacturerId());
    }
}
