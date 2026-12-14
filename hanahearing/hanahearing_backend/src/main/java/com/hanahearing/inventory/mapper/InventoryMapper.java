package com.hanahearing.inventory.mapper;

import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.InventoryHistory;
import com.hanahearing.inventory.dto.InventoryActiveLinkData;
import com.hanahearing.inventory.dto.InventoryHistoryData;
import com.hanahearing.inventory.dto.InventoryResponseData;
import com.hanahearing.inventory.dto.InventoryUpdateTypeRequest;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface InventoryMapper {

	List<InventoryResponseData> findInventoryDatas(
			@Param("franchiseId") Integer franchiseId,
			@Param("manufacturerId") Integer manufacturerId,
			@Param("inventoryType") String inventoryType,
			@Param("inventoryStatusSale") String inventoryStatusSale,
			@Param("productName") String productName,
			@Param("typeId") String typeId,
			@Param("isOnlyNormal") boolean isOnlyNormal,
			@Param("isOnlyIncomingComplete") boolean isOnlyIncomingComplete,
			@Param("isIncludePending") boolean isIncludePending,
			@Param("chargingType") String chargingType,
			@Param("size") int size,
			@Param("offset") int offset,
			@Param("excel") boolean excel,
			@Param("orderBy") String orderBy
	);

	Long countInventoryDatas(
			@Param("franchiseId") Integer franchiseId,
			@Param("manufacturerId") Integer manufacturerId,
			@Param("inventoryType") String inventoryType,
			@Param("inventoryStatusSale") String inventoryStatusSale,
			@Param("productName") String productName,
			@Param("typeId") String typeId,
			@Param("isOnlyNormal") boolean isOnlyNormal,
			@Param("isOnlyIncomingComplete") boolean isOnlyIncomingComplete,
			@Param("isIncludePending") boolean isIncludePending,
			@Param("chargingType") String chargingType
	);

	List<InventoryHistoryData> findInventoryHistory(@Param("inventoryId") Long inventoryId,
			@Param("size") int size,
			@Param("offset") int offset,
			@Param("orderBy") String orderBy);

	Long countInventoryHistory(@Param("inventoryId") Long inventoryId);

	void insertInventoryHistory(InventoryHistory inventoryHistory);

	Long updateInventorySaleStatus(Long inventoryId, int newStatus);

	void updateInventoryType(InventoryUpdateTypeRequest request);

	Long updateInventorySide(Long inventoryId, String side);

	/**
	 * 재고 시리얼번호 수정 (판매 수정 등에서 사용)
	 */
	void updateSerialNumber(
			@Param("inventoryId") Long inventoryId,
			@Param("serialNumber") String serialNumber);

	void updateColor(
			@Param("inventoryId") Long inventoryId,
			@Param("color") String color);

	// incoming_id를 NULL로 초기화 (반품 시 입고 기록 제거)
	Long clearIncomingId(@Param("inventoryId") Long inventoryId);

	// Inventory ID로 재고 조회 (입고 처리 시 시리얼번호 조회용)
	@Select("SELECT * FROM inventory WHERE inventory_id = #{inventoryId}")
	Inventory getInventoryById(@Param("inventoryId") Long inventoryId);

	// Orders Item ID로 재고 목록 조회 (제조사 취소 반품용)
	List<Inventory> findInventoriesByOrdersItemId(@Param("ordersItemId") Long ordersItemId);

	// 재고 생성 (기타품목 자동 생성용)
	void insertInventory(Inventory inventory);

	void insertInventoryList(@Param("list") List<Inventory> inventories);

	// 기타품목 Product 정보 조회
	InventoryResponseData selectEtcProduct(@Param("productId") Long productId);

	/** 판매·체험에 활성 연결이 있으면 1 */
	int countActiveSaleOrExperienceLinks(@Param("inventoryId") Long inventoryId);

	/** 활성 판매·체험 연결 상세 (고객명·접수일시) */
	List<InventoryActiveLinkData> findActiveSaleOrExperienceLinks(
			@Param("inventoryId") Long inventoryId);

	/** 원본 이력을 목적 재고로 복사 (updated_at·상태 유지) */
	int copyInventoryHistory(
			@Param("fromInventoryId") Long fromInventoryId,
			@Param("toInventoryId") Long toInventoryId);

	/** 이동 이벤트 이력 (from/to franchise·from_inventory_id 포함) */
	void insertInventoryTransferHistory(InventoryHistory inventoryHistory);
}
