package com.hanahearing.inventory.service;

import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.InventoryHistory;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.InvalidConditionException;
import com.hanahearing.exception.NoneDataException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.inventory.dto.InventoryActiveLinkData;
import com.hanahearing.inventory.dto.InventoryHistoryData;
import com.hanahearing.inventory.dto.InventoryHistoryResponse;
import com.hanahearing.inventory.dto.InventoryResponse;
import com.hanahearing.inventory.dto.InventoryResponseData;
import com.hanahearing.inventory.dto.InventoryStatusSaleEnum;
import com.hanahearing.inventory.dto.InventoryTransferRequest;
import com.hanahearing.inventory.dto.InventoryTransferResponse;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.inventory.controller.req.FindInventoryFilteredReq;
import com.hanahearing.inventory.dto.InventoryUpdateTypeRequest;
import java.util.Map;
import com.hanahearing.inventory.mapper.InventoryMapper;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class InventoryService {

	private final InventoryMapper inventoryMapper;

	private static final String INVENTORY_RETURN_DDAY_EXPR =
			"(CASE WHEN op.payment_at IS NULL OR p.returnable_months IS NULL THEN NULL "
					+ "ELSE (op.payment_at::date + (p.returnable_months * INTERVAL '1 month'))::date - CURRENT_DATE END)";

	/** 재고 목록 sortBy → SQL (문자열은 ko-KR ICU 앞글자 정렬) */
	private static final Map<String, String> INVENTORY_LIST_SORT = Map.ofEntries(
			Map.entry("manufacturerName", ListSortUtils.text("m.manufacturer_name")),
			Map.entry("productName", ListSortUtils.text("p.product_name")),
			Map.entry("hearingAidTypeName", ListSortUtils.text("hat.type_value")),
			Map.entry("battery", ListSortUtils.text("hab.battery_value")),
			Map.entry("color", ListSortUtils.text("i.color")),
			Map.entry("serialNumber", ListSortUtils.text("i.serial_number")),
			Map.entry("inventoryType", "i.inventory_type"),
			Map.entry("inventoryStatusSale", "i.inventory_status_sale"),
			Map.entry("incomingDate", "ic.incoming_date"),
			Map.entry("inventoryId", "i.inventory_id"),
			Map.entry("returnDday", INVENTORY_RETURN_DDAY_EXPR),
			// T/대여 성함·기한 (findInventoryDatas: c.name, exp_info.experience_end_at)
			Map.entry("customerName", ListSortUtils.text("c.name")),
			Map.entry("dueTo", "exp_info.experience_end_at"));

	/** 재고 이력 sortBy → SQL */
	private static final Map<String, String> INVENTORY_HISTORY_SORT = Map.ofEntries(
			Map.entry("inventoryTypeName", "ih.inventory_type"),
			Map.entry("inventoryStatusSaleName", "ih.inventory_status_sale"),
			Map.entry(
					"transferLabel",
					ListSortUtils.text(
							"COALESCE(ff.center_name, '') || ' → ' || COALESCE(tf.center_name, '')")),
			Map.entry("updatedAt", "ih.updated_at"));

	private String resolveInventoryOrderBy(FindInventoryFilteredReq request) {
		String orderBy = ListSortUtils.resolveOrderBy(
				request.getSortBy(),
				request.getSortDir(),
				INVENTORY_LIST_SORT,
				"i.inventory_id DESC");
		// 동일 값(제품명 등)일 때 페이지 간 순서가 흔들리지 않도록
		if ("i.inventory_id DESC".equals(orderBy)) {
			return orderBy;
		}
		return orderBy + ", i.inventory_id DESC";
	}

	private String resolveInventoryHistoryOrderBy(String sortBy, String sortDir) {
		return ListSortUtils.resolveOrderBy(
				sortBy,
				sortDir,
				INVENTORY_HISTORY_SORT,
				"ih.inventory_history_id");
	}

	public InventoryResponse findInventoryFiltered(FindInventoryFilteredReq request) {
		String orderBy = resolveInventoryOrderBy(request);
		List<InventoryResponseData> datas = inventoryMapper.findInventoryDatas(
				request.getFranchiseId(),
				request.getManufacturerId(),
				request.getInventoryType(),
				request.getInventoryStatusSale(),
				request.getProductName(),
				request.getTypeId(),
				request.isOnlyNormal(),
				request.isOic(),
				request.isIp(),
				request.getChargingType(),
				request.getSafeSize(),
				request.getOffset(),
				false,
				orderBy
		);

		Long total = inventoryMapper.countInventoryDatas(
				request.getFranchiseId(),
				request.getManufacturerId(),
				request.getInventoryType(),
				request.getInventoryStatusSale(),
				request.getProductName(),
				request.getTypeId(),
				request.isOnlyNormal(),
				request.isOic(),
				request.isIp(),
				request.getChargingType()
		);
		return new InventoryResponse(datas, total);
	}

	public InventoryHistoryResponse findInventoryHistory(
			Long inventoryId, int pageSize, int offset, String sortBy, String sortDir) {
		String orderBy = resolveInventoryHistoryOrderBy(sortBy, sortDir);
		List<InventoryHistoryData> datas = inventoryMapper.findInventoryHistory(
				inventoryId, pageSize, offset, orderBy);
		Long total = inventoryMapper.countInventoryHistory(inventoryId);
		return new InventoryHistoryResponse(datas, total);
	}

	public void updateInventoryType(InventoryUpdateTypeRequest request) {
		inventoryMapper.updateInventoryType(request);
	}

	/**
	 * 재고 판매 상태 변경
	 *
	 * @see InventoryStatusSaleEnum#INVENTORY_STATUS_SALE_SCHEMA
	 */
	@Transactional
	public void updateInventorySaleStatus(Long inventoryId, int newStatus) {
		// 1. 현재 재고 정보 조회
		Inventory inventory = inventoryMapper.getInventoryById(inventoryId);
		if (inventory == null) {
			throw new CommonException(ExceptionCode.INVENTORY_FAILED_CHANGE_STATUS);
		}

		// 2. 재고 판매 상태 업데이트
		Long result = inventoryMapper.updateInventorySaleStatus(inventoryId, newStatus);
		if (result != 1) {
			throw new CommonException(ExceptionCode.INVENTORY_FAILED_CHANGE_STATUS);
		}

		// 3. 이력 기록 DB에 트리거 발생하므로 이력 저장은 필요 없음
		// InventoryHistory history = InventoryHistory.builder()
		// 		.inventoryId(inventoryId)
		// 		.inventoryStatusIncoming(inventory.getInventoryStatusIncoming())
		// 		.inventoryStatusSale(newStatus)
		// 		.inventoryType(inventory.getInventoryType())
		// 		.changeReason("상태 변경")
		// 		.build();

		// inventoryMapper.insertInventoryHistory(history);
	}

	/**
	 * 재고 판매 상태 변경
	 *
	 * @param side: Lt/Rt
	 */
	@Transactional
	public void updateInventorySide(Long inventoryId, String side) {
		Long result = inventoryMapper.updateInventorySide(inventoryId, side);

		if (result != 1) {
			throw new CommonException(ExceptionCode.INVENTORY_FAILED_CHANGE_STATUS);
		}
	}

	/**
	 * incoming_id 초기화 (반품 시 입고 기록 제거)
	 */
	@Transactional
	public void clearIncomingId(Long inventoryId) {
		Long result = inventoryMapper.clearIncomingId(inventoryId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.INVENTORY_FAILED_CHANGE_STATUS);
		}
	}

	@Transactional(readOnly = true)
	public byte[] inventoryExcelDownload(FindInventoryFilteredReq request) throws java.io.IOException {
		String orderBy = resolveInventoryOrderBy(request);
		// 엑셀용 전체 데이터 조회 (페이지네이션 없이)
		List<InventoryResponseData> datas = inventoryMapper.findInventoryDatas(
				request.getFranchiseId(),
				request.getManufacturerId(),
				request.getInventoryType(),
				request.getInventoryStatusSale(),
				request.getProductName(),
				request.getTypeId(),
				request.isOnlyNormal(),
				request.isOic(),
				request.isIp(),
				request.getChargingType(),
				Integer.MAX_VALUE, // 전체 조회
				0,
				true,
				orderBy
		);

		// ExcelBuilder 사용하여 엑셀 생성
		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("재고목록");

		// 헤더 정의
		String[] headers = {
				"순번", "제조사", "상품명", "형태",
				"배터리", "색상", "시리얼번호", "방향", "재고구분", "재고상태",
				"입고일", "판매일", "경과일수"
		};
		builder.createHeaders(headers);

		// 데이터 행 추가
		int rowNum = 1;
		for (InventoryResponseData data : datas) {
			Object[] rowData = {
					rowNum++,                           // 순번
					data.getManufacturerName(),         // 제조사
					data.getProductName(),              // 상품명
					data.getHearingAidTypeName(),          // 형태
					data.getHearingAidBattery(),               // 배터리
					data.getColor(),                 // 색상
					data.getSerialNumber(),              // 시리얼번호
					convertEarSide(data.getSide()),     // 방향
					data.getInventoryTypeName(),        // 재고구분
					data.getInventoryStatusSaleName(),  // 재고상태
					data.getIncomingDate(),              // 입고일
					data.getDueTo(),                     // 판매일 (기한 필드 사용)
					// 경과일수 계산 (입고일 기준)
					data.getIncomingDate() != null ?
							ChronoUnit.DAYS.between(data.getIncomingDate(), LocalDate.now()) : null
			};
			builder.addDataRow(rowData);
		}

		// 열 너비 자동 조정 후 빌드
		return builder.autoSizeColumns().build();
	}

	/**
	 * 귀 방향 코드를 한글로 변환
	 */
	private String convertEarSide(String earSide) {
		if (earSide == null) {
			return "";
		}
		switch (earSide) {
			case "L":
			case "Lt":
				return "왼쪽";
			case "R":
			case "Rt":
				return "오른쪽";
			default:
				return earSide;
		}
	}

	@Transactional(readOnly = true)
	public InventoryResponseData getEtc(String etcType) {
		log.info("기타품목 조회 시작 - etcType: {}", etcType);

		// etcType에 따라 product_id 결정
		Long productId = 0L;
		if ("T".equals(etcType)) {
			productId = 99999999L;  // 과세
		} else if ("Z".equals(etcType)) {
			productId = 99999998L;  // 영세
		} else {
			throw new InvalidConditionException("잘못된 etcType입니다: " + etcType);
		}

		// Product 정보 조회
		InventoryResponseData result = inventoryMapper.selectEtcProduct(productId);

		if (result == null) {
			throw new NoneDataException("기타품목 정보를 찾을 수 없습니다.");
		}

		log.info("기타품목 조회 완료 - productId: {}, productName: {}",
				result.getProductId(), result.getProductName());

		return result;
	}

	@Transactional
	public void insertInventoryList(List<Inventory> inventories) {
		inventoryMapper.insertInventoryList(inventories);
	}

	@Transactional
	public void updateColor(Long inventoryId, String color) {
		inventoryMapper.updateColor(inventoryId, color);
	}

	/**
	 * 재고 이동: 원본을 이동완료(8)로 닫고, 목적 센터에 복사 INSERT + 이력 복사.
	 * 새 행은 incoming_id·orders_item_id = null, 판매가능(1)·입고완료(2).
	 */
	@Transactional
	public InventoryTransferResponse transferInventories(InventoryTransferRequest request) {
		if (request.getInventoryIds() == null || request.getInventoryIds().isEmpty()) {
			throw new CommonException(ExceptionCode.INVENTORY_TRANSFER_EMPTY);
		}
		Integer toFranchiseId = request.getToFranchiseId();
		validateDestinationFranchise(toFranchiseId);

		List<InventoryTransferResponse.InventoryTransferItemResult> results = new ArrayList<>();
		int transferredStatus = Integer.parseInt(InventoryStatusSaleEnum.TRANSFERRED.getCode());
		int availableStatus = Integer.parseInt(InventoryStatusSaleEnum.SALES_AVAILABLE.getCode());

		for (Long inventoryId : request.getInventoryIds()) {
			Inventory source = inventoryMapper.getInventoryById(inventoryId);
			if (source == null) {
				throw new CommonException(ExceptionCode.INVALID_INVENTORY_ID);
			}
			validateTransferable(source, toFranchiseId);

			Integer fromFranchiseId = source.getFranchiseId();

			// 목적 센터 신규 재고 (주문·입고 계보는 원본에만 유지)
			Inventory dest = Inventory.builder()
					.incomingId(null)
					.franchiseId(toFranchiseId)
					.inventoryStatusIncoming("2")
					.inventoryStatusSale(availableStatus)
					.inventoryType(source.getInventoryType())
					.remarks(source.getRemarks())
					.serialNumber(source.getSerialNumber())
					.earSide(source.getEarSide())
					.color(source.getColor())
					.productId(source.getProductId())
					.ordersItemId(null)
					.build();
			inventoryMapper.insertInventory(dest);
			Long toInventoryId = dest.getInventoryId() == null
					? null
					: dest.getInventoryId().longValue();
			if (toInventoryId == null) {
				throw new CommonException(ExceptionCode.INVENTORY_FAILED_CHANGE_STATUS);
			}

			// 원본 이력 → 목적 재고로 복사 (시각·상태 유지)
			inventoryMapper.copyInventoryHistory(inventoryId, toInventoryId);

			// 목적 재고: 이동 이벤트 이력
			inventoryMapper.insertInventoryTransferHistory(InventoryHistory.builder()
					.inventoryId(toInventoryId)
					.inventoryStatusIncoming("2")
					.inventoryType(source.getInventoryType())
					.inventoryStatusSale(availableStatus)
					.fromFranchiseId(fromFranchiseId)
					.toFranchiseId(toFranchiseId)
					.fromInventoryId(inventoryId)
					.build());

			// 원본: 이동완료(8) + 종단 이력
			Long updated = inventoryMapper.updateInventorySaleStatus(inventoryId, transferredStatus);
			if (updated != 1) {
				throw new CommonException(ExceptionCode.INVENTORY_FAILED_CHANGE_STATUS);
			}
			inventoryMapper.insertInventoryTransferHistory(InventoryHistory.builder()
					.inventoryId(inventoryId)
					.inventoryStatusIncoming(source.getInventoryStatusIncoming())
					.inventoryType(source.getInventoryType())
					.inventoryStatusSale(transferredStatus)
					.fromFranchiseId(fromFranchiseId)
					.toFranchiseId(toFranchiseId)
					.fromInventoryId(inventoryId)
					.build());

			results.add(new InventoryTransferResponse.InventoryTransferItemResult(
					inventoryId, toInventoryId, fromFranchiseId, toFranchiseId));
		}

		return new InventoryTransferResponse(results);
	}

	/** 본부(0/9999)·전체(-1)·null 목적지 불가 */
	private void validateDestinationFranchise(Integer toFranchiseId) {
		if (toFranchiseId == null
				|| toFranchiseId == 0
				|| toFranchiseId == -1
				|| toFranchiseId == 9999) {
			throw new CommonException(ExceptionCode.INVENTORY_TRANSFER_INVALID_FRANCHISE);
		}
	}

	/** 판매가능(1)만, 동일센터·활성 판매/체험 연결 금지 */
	private void validateTransferable(Inventory source, Integer toFranchiseId) {
		Integer status = source.getInventoryStatusSale();
		if (status == null || status != 1) {
			throw new CommonException(ExceptionCode.INVENTORY_TRANSFER_INVALID_STATUS);
		}
		if (source.getFranchiseId() == null
				|| source.getFranchiseId().equals(toFranchiseId)) {
			throw new CommonException(ExceptionCode.INVENTORY_TRANSFER_INVALID_FRANCHISE);
		}
		Long inventoryId = source.getInventoryId() == null
				? null
				: source.getInventoryId().longValue();
		if (inventoryId == null) {
			return;
		}
		List<InventoryActiveLinkData> links =
				inventoryMapper.findActiveSaleOrExperienceLinks(inventoryId);
		if (!links.isEmpty()) {
			String detail = links.stream()
					.map(link -> String.format("[%s] 고객: %s, 접수일시: %s",
							link.getLinkType(),
							link.getCustomerName() != null ? link.getCustomerName() : "-",
							link.getRegisteredAt() != null ? link.getRegisteredAt() : "-"))
					.collect(Collectors.joining("\n"));
			throw new CommonException(ExceptionCode.INVENTORY_TRANSFER_LINKED, "\n" + detail);
		}
	}
}
