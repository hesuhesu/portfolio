package com.hanahearing.product.service;

import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;

import com.hanahearing.domain.HearingAidBattery;
import com.hanahearing.domain.HearingAidOutput;
import com.hanahearing.domain.HearingAidType;
import com.hanahearing.domain.Manufacturer;
import com.hanahearing.domain.Platform;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.DuplicateDataException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.product.dto.ProductTreeManufacturerLogoFileData;
import com.hanahearing.product.dto.request.BatteryRequest;
import com.hanahearing.product.dto.request.ManufacturerRequest;
import com.hanahearing.product.dto.request.OutputRequest;
import com.hanahearing.product.dto.request.PlatformRequest;
import com.hanahearing.product.dto.request.ProductCategoryRequest;
import com.hanahearing.product.dto.request.TypeRequest;
import com.hanahearing.product.dto.response.BatteryDetailResponse;
import com.hanahearing.product.dto.response.ManufacturerDetailResponse;
import com.hanahearing.product.dto.response.OutputDetailResponse;
import com.hanahearing.product.dto.response.PlatformDetailResponse;
import com.hanahearing.product.dto.response.ProductCategoryDetailResponse;
import com.hanahearing.product.dto.response.TypeDetailResponse;
import com.hanahearing.product.mapper.ProductTreeMapper;
import com.hanahearing.product.tree.dto.TreeDataRow;
import com.hanahearing.product.tree.dto.res.CategoryTreeNode;
import java.io.ByteArrayOutputStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.postgresql.util.PSQLException;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProductTreeService {

	private final ProductTreeMapper productTreeMapper;

	public ProductCategoryDetailResponse getProductCategoryDetail(Integer productCategoryId) {
		return productTreeMapper.findProductCategoryById(productCategoryId);
	}


	public ManufacturerDetailResponse getManufacturerDetail(Integer manufacturerId) {
		return productTreeMapper.findManufacturerById(manufacturerId);
	}

	public PlatformDetailResponse getPlatformDetail(Integer platformId) {
		return productTreeMapper.findPlatformById(platformId);
	}

	public OutputDetailResponse getOutputDetail(Long hearingAidOutputId) {
		return productTreeMapper.findOutputById(hearingAidOutputId);
	}

	public TypeDetailResponse getTypeDetail(Long hearingAidTypeId) {
		return productTreeMapper.findTypeById(hearingAidTypeId);
	}

	public BatteryDetailResponse getBatteryDetail(Long hearingAidBatteryId) {
		return productTreeMapper.findBatteryById(hearingAidBatteryId);
	}

	// insert
	@Transactional
	public void insertProductCategory(ProductCategoryRequest request) {
		try {
			productTreeMapper.insertProductCategory(request);
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}
	}

	@Transactional
	public void insertManufacturerLogo(Integer manufacturerId, MultipartFile logo) {
		if (logo != null) {
			String key = UUID.randomUUID().toString();
			String url = getFileUrl("manufacturer_logo", manufacturerId);
			saveFile(key, logo, url);

			productTreeMapper.insertManufacturerLogo(manufacturerId, url,
					logo.getOriginalFilename(), key);
		}
	}

	@Transactional
	public Long insertManufacturer(ManufacturerRequest request, MultipartFile logo) {
		Manufacturer manu = null;
		try {
			manu = Manufacturer.builder().manufacturerName(request.getManufacturerName())
					.categoryCode(request.getCategoryCode()).build();
			productTreeMapper.insertManufacturer(manu);

			insertManufacturerLogo(manu.getManufacturerId(), logo);
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}

		if (manu != null) {
			return manu.getManufacturerId().longValue();
		} else {
			return null;
		}
	}

	@Transactional
	public Long insertPlatform(PlatformRequest request) {
		Platform platform = null;
		try {
			platform = Platform.builder().platformName(request.getPlatformName())
					.manufacturerId(request.getManufacturerId()).categoryCode(request.getCategoryCode())
					.build();
			productTreeMapper.insertPlatform(platform);
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}

		if (platform != null) {
			return platform.getPlatformId().longValue();
		} else {
			return null;
		}
	}

	@Transactional
	public Long insertOutput(OutputRequest request) {
		HearingAidOutput output = null;
		try {
			output = HearingAidOutput.builder()
					.manufacturerId(request.getManufacturerId()).outputValue(request.getOutputValue())
					.categoryCode(request.getCategoryCode())
					.build();
			productTreeMapper.insertHearingAidOutput(output);
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}

		if (output != null) {
			return output.getManufacturerId().longValue();
		} else {
			return null;
		}
	}

	@Transactional
	public Long insertType(TypeRequest request) {
		HearingAidType type = null;
		try {
			type = HearingAidType.builder().manufacturerId(request.getManufacturerId())
					.typeValue(request.getTypeValue()).categoryCode(request.getCategoryCode()).build();
			productTreeMapper.insertHearingAidType(type);
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}

		if (type != null) {
			return type.getManufacturerId().longValue();
		} else {
			return null;
		}
	}

	public Long insertBattery(BatteryRequest request) {
		HearingAidBattery battery = null;
		try {
			battery =
					HearingAidBattery.builder()
							.manufacturerId(request.getManufacturerId())
							.batteryValue(request.getBatteryValue())
							.categoryCode(request.getCategoryCode())
							.build();
			productTreeMapper.insertHearingAidBattery(battery);
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}

		if (battery != null) {
			return battery.getHearingAidBatteryId();
		} else {
			return null;
		}
	}

	// update
	@Transactional
	public void updateProductCategory(int productCategoryId, ProductCategoryRequest request) {
		if (productTreeMapper.findProductCategoryById(productCategoryId) == null) {
			throw new CommonException(ExceptionCode.INVALID_CATEGORY_ID);
		}
		productTreeMapper.updateProductCategory(productCategoryId, request);
	}


	// TO-DO : 분류 시 부모 노드 변경 되면 category tree 변경돼야함
	@Transactional
	public void updateManufacturer(int manufacturerId, ManufacturerRequest request,
			MultipartFile logo) {
		ManufacturerDetailResponse res = productTreeMapper.findManufacturerById(manufacturerId);

		if (res == null) {
			throw new CommonException(ExceptionCode.INVALID_MANUFACTURER_ID);
		}

		// 기존 로고 파일이 있고,
		// 이전 로고 파일 정보가 사라졌거나 신규 로고가 있을 경우 기존 로고 파일 삭제
		if (res.getLogoFile() != null && (request.getLogoFile() == null || logo != null)) {
			ProductTreeManufacturerLogoFileData previousLogo = res.getLogoFile();

			deleteFile(previousLogo.getFileKey(), previousLogo.getFileOrgName(),
					previousLogo.getFileUrl());

			productTreeMapper.deleteManufacturerLogo(manufacturerId);
		}

		// 신규 로고 파일이 있을 경우 신규 로고 저장
		insertManufacturerLogo(manufacturerId, logo);

		productTreeMapper.updateManufacturer(manufacturerId, request);
	}

	@Transactional
	public void updatePlatform(int platformId, PlatformRequest request) {
		if (productTreeMapper.findPlatformById(platformId) == null) {
			throw new CommonException(ExceptionCode.INVALID_PLATFORM_ID);
		}
		productTreeMapper.updatePlatform(platformId, request);
	}

	@Transactional
	public void updateOutput(Long outputId, OutputRequest request) {
		if (productTreeMapper.findOutputById(outputId) == null) {
			throw new CommonException(ExceptionCode.INVALID_HEARING_AID_OUTPUT_ID);
		}
		productTreeMapper.updateHearingAidOutput(outputId, request);
	}

	@Transactional
	public void updateType(Long typeId, TypeRequest request) {
		if (productTreeMapper.findTypeById(typeId) == null) {
			throw new CommonException(ExceptionCode.INVALID_HEARING_AID_TYPE_ID);
		}
		productTreeMapper.updateHearingAidType(typeId, request);
	}

	@Transactional
	public void updateBattery(Long batteryId, BatteryRequest request) {
		if (productTreeMapper.findBatteryById(batteryId) == null) {
			throw new CommonException(ExceptionCode.INVALID_HEARING_AID_BATTERY_ID);
		}
		productTreeMapper.updateHearingAidBattery(batteryId, request);
	}

	// delete (soft delete)
	@Transactional
	public void deleteProductCategory(Integer productCategoryId) {
		if (productTreeMapper.findProductCategoryById(productCategoryId) == null) {
			throw new CommonException(ExceptionCode.INVALID_CATEGORY_ID);
		}
		productTreeMapper.updateProductCategoryDeletedInfo(productCategoryId);
	}

	@Transactional
	public void deleteManufacturer(Integer manufacturerId) {
		if (productTreeMapper.findManufacturerById(manufacturerId) == null) {
			throw new CommonException(ExceptionCode.INVALID_MANUFACTURER_ID);
		}
		productTreeMapper.updateManufacturerDeletedInfo(manufacturerId);
	}

	@Transactional
	public void deletePlatform(Integer platformId) {
		if (productTreeMapper.findPlatformById(platformId) == null) {
			throw new CommonException(ExceptionCode.INVALID_PLATFORM_ID);
		}
		// 살아있는 상품이 남아 있으면 분류만 지우지 않는다. 삭제된 상품만 연결된 경우는 통과한다.
		int activeProductCount = productTreeMapper.countActiveProductByPlatformId(platformId);
		if (activeProductCount > 0) {
			log.warn("플랫폼 삭제 차단: platformId={}, activeProductCount={}", platformId,
					activeProductCount);
			throw new CommonException(ExceptionCode.PLATFORM_DELETE_BLOCKED_BY_ACTIVE_PRODUCT);
		}
		productTreeMapper.updatePlatformDeletedInfo(platformId);
	}

	@Transactional
	public void deleteOutput(Long hearingAidOutputId) {
		if (productTreeMapper.findOutputById(hearingAidOutputId) == null) {
			throw new CommonException(ExceptionCode.INVALID_HEARING_AID_OUTPUT_ID);
		}
		productTreeMapper.updateHearingAidOutputDeletedInfo(hearingAidOutputId);
	}

	@Transactional
	public void deleteType(Long hearingAidTypeId) {
		if (productTreeMapper.findTypeById(hearingAidTypeId) == null) {
			throw new CommonException(ExceptionCode.INVALID_HEARING_AID_TYPE_ID);
		}
		productTreeMapper.updateHearingAidTypeDeletedInfo(hearingAidTypeId);
	}

	@Transactional
	public void deleteBattery(Long hearingAidBatteryId) {
		if (productTreeMapper.findBatteryById(hearingAidBatteryId) == null) {
			throw new CommonException(ExceptionCode.INVALID_HEARING_AID_BATTERY_ID);
		}
		productTreeMapper.updateHearingAidBatteryDeletedInfo(hearingAidBatteryId);
	}

	// 최종
	public List<CategoryTreeNode> getPlatformTree() {
		List<TreeDataRow> rows = productTreeMapper.findPlatformTreeInfo();
		return toPlatformTree(rows);
	}

	public List<CategoryTreeNode> getOutputTree() {
		List<TreeDataRow> rows = productTreeMapper.findOutputTreeInfo();
		return toPlatformTree(rows);
	}

	public List<CategoryTreeNode> getTypeTree() {
		List<TreeDataRow> rows = productTreeMapper.findTypeTreeInfo();
		return toPlatformTree(rows);
	}

	public List<CategoryTreeNode> getBatteryTree() {
		List<TreeDataRow> rows = productTreeMapper.findBatteryTreeInfo();
		return toPlatformTree(rows);
	}

	public List<CategoryTreeNode> toPlatformTree(List<TreeDataRow> rows) {
		Map<Long, CategoryTreeNode> manufacturerMap = new LinkedHashMap<>();

		for (TreeDataRow row : rows) {
			// 1. 상위 노드(제조사) 만들기
			CategoryTreeNode parentNode = manufacturerMap.computeIfAbsent(row.getId(),
					id -> CategoryTreeNode.builder()
							.id(row.getId())
							.name(row.getName())
							.type("manufacturer")
							.depth(1)
							.upperId(null)
							.upperName(null)
							.existLower(false)
							.existLowerLower(false)
							.lowerCategoryList(new ArrayList<>())
							.createdAt(row.getCreatedAt())
							.updatedAt(row.getUpdatedAt())
							.categoryCode(row.getCategoryCode())
							.build());

			// 2. 하위 노드(플랫폼) 만들기
			if (row.getLowerId() != null && Boolean.FALSE.equals(row.getLowerIsDeleted())) {

				CategoryTreeNode childNode = CategoryTreeNode.builder()
						.id(row.getLowerId())
						.name(row.getLowerName())
						.type(row.getLowerType())
						.depth(2)
						.upperId(row.getLowerUpperId())
						.upperName(row.getLowerUpperName())
						.existLower(false)
						.existLowerLower(false)
						.createdAt(row.getLowerCreatedAt())
						.updatedAt(row.getLowerUpdatedAt())
						.categoryCode(row.getLowerCategoryCode())
						.canSubsidy(row.getCanSubsidy())
						.build();

				parentNode.getLowerCategoryList().add(childNode);
				parentNode.setExistLower(true);
			}
		}
		return new ArrayList<>(manufacturerMap.values());
	}

	public ResponseEntity<Resource> downloadExcel() throws Exception {
		Workbook workbook = new XSSFWorkbook();

		writeCategoryTreeToSheet(workbook, "플랫폼별 분류", getPlatformTree());
		writeCategoryTreeToSheet(workbook, "출력별 분류", getOutputTree());
		writeCategoryTreeToSheet(workbook, "타입별 분류", getTypeTree());
		writeCategoryTreeToSheet(workbook, "배터리별 분류", getBatteryTree());

		ByteArrayOutputStream baos = new ByteArrayOutputStream();
		workbook.write(baos);
		workbook.close();

		String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy_MM_dd_HH:mm"));
		String encodedFilename = URLEncoder.encode("상품분류_" + now + ".xlsx", StandardCharsets.UTF_8)
				.replaceAll("\\+", "%20");
		String contentDisposition = String.format(
				"attachment; filename=\"%s\"; filename*=UTF-8''%s",
				encodedFilename,
				encodedFilename
		);

		return ResponseEntity.ok()
				.contentType(MediaType.parseMediaType(
						"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
				.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
				.body(new ByteArrayResource(baos.toByteArray()));
	}

	private void writeCategoryTreeToSheet(Workbook workbook, String sheetName,
			List<CategoryTreeNode> data) {
		Sheet sheet = workbook.createSheet(sheetName);
		int rowIndex = 0;

		// 헤더 작성
		Row header = sheet.createRow(rowIndex++);
		header.createCell(0).setCellValue("이름");
		header.createCell(1).setCellValue("분류명");
		header.createCell(2).setCellValue("분류코드");
		header.createCell(3).setCellValue("생성일");
		header.createCell(4).setCellValue("수정일");

		if (sheetName.equals("플랫폼별 분류")) {
			header.createCell(5).setCellValue("보조금 지원 여부");
		}

		// 재귀적으로 트리 구조 기록
		for (CategoryTreeNode node : data) {
			rowIndex = writeNodeRecursive(sheet, node, rowIndex, 0, workbook);
		}

		sheet.setColumnWidth(0, 10000);
		sheet.setColumnWidth(1, 5000);
		sheet.setColumnWidth(2, 6000);
		sheet.setColumnWidth(3, 3000);
		sheet.setColumnWidth(4, 3000);

		if (sheetName.equals("플랫폼별 분류")) {
			sheet.setColumnWidth(5, 6000);
		}
	}

	private int writeNodeRecursive(Sheet sheet, CategoryTreeNode node, int rowIndex,
			int indentLevel, Workbook workbook) {
		Row row = sheet.createRow(rowIndex++);
		row.createCell(0).setCellValue("  ".repeat(indentLevel) + node.getName());

		switch (node.getType()) {
			case "manufacturer":
				row.createCell(1).setCellValue("제조사");
				break;
			case "platform":
				row.createCell(1).setCellValue("플랫폼");
				break;
			case "output":
				row.createCell(1).setCellValue("출력");
				break;
			case "type":
				row.createCell(1).setCellValue("타입");
				break;
			default:
				row.createCell(1).setCellValue("");
				break;
		}

		row.createCell(2).setCellValue(node.getCategoryCode() != null ? node.getCategoryCode() : "");
		row.createCell(3).setCellValue(node.getCreatedAt() != null ? node.getCreatedAt() : "");
		row.createCell(4).setCellValue(node.getUpdatedAt() != null ? node.getUpdatedAt() : "");

		if (node.getType().equals("platform")) {
			row.createCell(5).setCellValue(node.getCanSubsidy() != null
					? node.getCanSubsidy() ? "지원" : ""
					: "");
		}

		// 배경색 스타일 (manufacturer 전용)
		CellStyle manufacturerStyle = null;
		if (node.getType().equals("manufacturer")) {
			XSSFCellStyle style = (XSSFCellStyle) workbook.createCellStyle();
			style.setFillForegroundColor(new XSSFColor(new java.awt.Color(0xDA, 0xF2, 0xD0), null));
			style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
			manufacturerStyle = style;
		}

		if (manufacturerStyle != null) {
			for (int i = 0; i <= (node.getType().equals("platform") ? 5 : 4); i++) {
				row.getCell(i).setCellStyle(manufacturerStyle);
			}
		}

		if (node.getLowerCategoryList() != null && !node.getLowerCategoryList().isEmpty()) {
			for (CategoryTreeNode child : node.getLowerCategoryList()) {
				rowIndex = writeNodeRecursive(sheet, child, rowIndex, indentLevel + 1, workbook);
			}
		}

		return rowIndex;
	}
}
