package com.hanahearing.orders.mapper;

import com.hanahearing.domain.ManufacturerOrderItemStatus;
import com.hanahearing.orders.dto.req.FindOrdersReq;
import com.hanahearing.orders.dto.FindOrdersData;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 제조사 주문 관련 MyBatis Mapper
 * - 제조사별로 필터링된 주문 목록 조회
 * - 제조사별 주문 상품 상태 추적 (orders_item 단위)
 */
@Mapper
public interface ManufacturerOrderMapper {

    /**
     * 여러 제조사가 볼 수 있는 주문 목록 조회 (N:N 관계)
     * - 제조사별로 자사 제품이 포함된 주문만 조회
     */
    List<FindOrdersData> findOrdersByManufacturers(
            @Param("req") FindOrdersReq req,
            @Param("manufacturerIds") List<Integer> manufacturerIds
    );

    /**
     * 여러 제조사 주문 목록의 총 개수 조회
     */
    int findOrdersByManufacturersSize(
            @Param("req") FindOrdersReq req,
            @Param("manufacturerIds") List<Integer> manufacturerIds
    );

    /**
     * 특정 상품의 제조사 상태 조회
     */
    ManufacturerOrderItemStatus getManufacturerItemStatus(
            @Param("ordersItemId") Long ordersItemId,
            @Param("manufacturerId") Integer manufacturerId
    );

    /**
     * 조회 시점 타임스탬프 업데이트 (upsert)
     * - viewed_at이 NULL인 경우에만 업데이트
     */
    void upsertViewedAt(
            @Param("ordersItemId") Long ordersItemId,
            @Param("manufacturerId") Integer manufacturerId
    );

    /**
     * 처리 시점 타임스탬프 업데이트 (upsert)
     */
    void upsertProcessedAt(
            @Param("ordersItemId") Long ordersItemId,
            @Param("manufacturerId") Integer manufacturerId,
            @Param("userId") Integer userId
    );

    /**
     * 보류 시점 타임스탬프 업데이트 (upsert)
     */
    void upsertHoldAt(
            @Param("ordersItemId") Long ordersItemId,
            @Param("manufacturerId") Integer manufacturerId,
            @Param("userId") Integer userId
    );

    /**
     * 취소 시점 타임스탬프 업데이트 (upsert)
     */
    void upsertCanceledAt(
            @Param("ordersItemId") Long ordersItemId,
            @Param("manufacturerId") Integer manufacturerId,
            @Param("cancelReason") String cancelReason,
            @Param("userId") Integer userId
    );

    /**
     * 주문 상품이 제조사에 의해 취소되었는지 확인
     */
    Boolean isOrdersItemManufacturerCanceled(@Param("ordersItemId") Long ordersItemId);

    /**
     * 주문에 포함된 제조사 상품 ID 목록 조회
     */
    List<Long> findOrderItemIdsByManufacturer(
            @Param("ordersId") Long ordersId,
            @Param("manufacturerId") Integer manufacturerId
    );
}
