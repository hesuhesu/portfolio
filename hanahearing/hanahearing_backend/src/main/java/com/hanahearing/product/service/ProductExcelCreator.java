package com.hanahearing.product.service;

import com.hanahearing.common.utils.DateUtils;
import com.hanahearing.product.dto.ProductData;
import java.io.IOException;
import java.time.format.DateTimeFormatter;
import java.util.List;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.stereotype.Service;

@Service
public class ProductExcelCreator {
//
//	public byte[] exportProductExcel(List<ProductExcelData> dataList) {
//		try (Workbook workbook = new XSSFWorkbook()) {
//			Sheet sheet = workbook.createSheet("상품 리스트");
//			createHeader(sheet);
//			writeDataRows(sheet, dataList);
//
//			try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
//				workbook.write(out);
//				return out.toByteArray();
//			}
//		} catch (IOException e) {
//			throw new RuntimeException("엑셀 생성 실패", e);
//		}
//	}
//
//	private void createHeader(Sheet sheet) {
//		Row headerRow = sheet.createRow(0);
//		String[] headers = {
//				"상품 분류", "제조사명", "플랫폼명",
//				"상품명", "상품 코드", "자사 제품 여부", "과세/영세", "S지점가", "보조금 대상 여부", "보증 기간", "프로모션 마진",
//				"상품 표준명", "보청기 형태", "보청기 출력", "충전 타입", "배터리", "상품 단위"
//		};
//
//		Workbook workbook = sheet.getWorkbook();
//		CellStyle headerStyle = workbook.createCellStyle();
//		headerStyle.setFillForegroundColor(IndexedColors.PALE_BLUE.getIndex());
//		headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
//		headerStyle.setBorderTop(BorderStyle.THIN);
//		headerStyle.setBorderBottom(BorderStyle.THIN);
//		headerStyle.setBorderLeft(BorderStyle.THIN);
//		headerStyle.setBorderRight(BorderStyle.THIN);
//
//		// 가운데 정렬
//		headerStyle.setAlignment(HorizontalAlignment.CENTER);
//		headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
//
//		Font font = workbook.createFont();
//		font.setBold(true);
//		headerStyle.setFont(font);
//
//		for (int i = 0; i < headers.length; i++) {
//			Cell cell = headerRow.createCell(i);
//			cell.setCellValue(headers[i]);
//			cell.setCellStyle(headerStyle);
//		}
//	}
//
//	private void writeDataRows(Sheet sheet, List<ProductExcelData> dataList) {
//		SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
//
//		for (int i = 0; i < dataList.size(); i++) {
//			ProductExcelData data = dataList.get(i);
//			Row row = sheet.createRow(i + 1);
//			int col = 0;
//			row.createCell(col++).setCellValue(value(data.getCategoryName()));
//			row.createCell(col++).setCellValue(value(data.getManufacturerName()));
//			row.createCell(col++).setCellValue(value(data.getPlatformName()));
//			row.createCell(col++).setCellValue(value(data.getProductName()));
//			row.createCell(col++).setCellValue(value(data.getProductCode()));
//
//			// 자사 제품
//			String ownBrandStr = Boolean.TRUE.equals(data.getOwnBrand()) ? "자사제품" : "";
//			row.createCell(col++).setCellValue(value(ownBrandStr));
//
//			// 영세/과세
//			String taxTypeStr = "Z".equals(data.getTaxType()) ? "영세" : "과세";
//			row.createCell(col++).setCellValue(value(taxTypeStr));
//			row.createCell(col++).setCellValue(value(data.getNewFranchisePrice()));
//
//			// 보조금 대상 여부
//			String canSubsidyStr = Boolean.TRUE.equals(data.getCanSubsidy()) ? "보조금 대상" : "";
//			row.createCell(col++).setCellValue(value(canSubsidyStr));
//			row.createCell(col++).setCellValue(value(data.getWarrantyPeriod()));
//			row.createCell(col++).setCellValue(value(data.getStandardName()));
//			row.createCell(col++).setCellValue(value(data.getHearingAidType()));
//			// 보청기 형태(귓속형/귀걸이형)
//			row.createCell(col++).setCellValue(value(data.getHearingAidTypeKorName()));
//			row.createCell(col++).setCellValue(value(String.join(",",
//					data.getHearingAidOutputNameList())));
//			row.createCell(col++).setCellValue(value(data.getChargingTypeName()));
//			row.createCell(col++).setCellValue(value(data.getBattery()));
//			row.createCell(col++).setCellValue(value(data.getProductUnit()));
//		}
//	}
//
//	private String formatDate(Date date, SimpleDateFormat format) {
//		return date != null ? format.format(date) : "";
//	}
//
//	private String value(Object obj) {
//		return obj != null ? obj.toString() : "";
//	}


	public byte[] exportProductExcel(List<ProductData> dataList, Integer franchiseId,
			String franchiseCode) {
		try {
			var builder = com.hanahearing.common.utils.ExcelUtils
					.createExcelBuilder("상품 리스트");

			boolean showAll = (franchiseId != null && franchiseId == 9999);

			// 가격 외 공통 헤더
			List<String> commonHeaders = List.of(
					"상품 분류", "제조사명", "플랫폼명",
					"상품명", "판매 여부", "보조금 대상 여부",
					"보증 기간", "보청기 종류", "보청기 형태", "출력", "충전/배터리"
			);

			if (showAll) {
				// 본사(9999) → 모든 가격/마진 표시 (기존과 동일)
				String[] headers = {
						"상품 분류", "제조사명", "플랫폼명",
						"상품명", "판매 여부", "보조금 대상 여부",
						"H본부가", "PH지점가", "G지점가", "S지점가", "SP1지점가", "SP2지점가", "프로모션가",
						"PH 원가마진율", "G 원가마진율", "S 원가마진율", "SP1 원가마진율", "SP2 원가마진율", "S프로 원가마진율",
						"PH 프로마진율", "G 프로마진율", "S 프로마진율", "SP1 프로마진율", "SP2 프로마진율", "S프로 프로마진율",
						"프로모션 시작일", "프로모션 종료일",
						"보증 기간", "보청기 종류", "보청기 형태", "출력", "충전/배터리"
				};
				builder.createHeaders(headers);
			} else {
				// 지점 → 단일 지점가 1개만, 마진율은 전부 숨김
				String priceHeader = mapPriceHeader(franchiseCode); // 예: "PH지점가"

				List<String> headers = new java.util.ArrayList<>();
				headers.addAll(commonHeaders.subList(0, 7)); // 공통 앞부분
				headers.add(priceHeader);                    // 단일 가격
				headers.addAll(commonHeaders.subList(7, commonHeaders.size())); // 공통 뒷부분

				builder.createHeaders(headers.toArray(String[]::new));
			}

			DateTimeFormatter df = DateTimeFormatter.ofPattern("yyyy-MM-dd");
			for (ProductData d : dataList) {
				if (showAll) {
					Object[] rowData = {
							value(d.getCategoryName()),
							value(d.getManufacturerName()),
							value(d.getPlatformName()),
							value(d.getProductName()),
							Boolean.TRUE.equals(d.getAvailable()) ? "판매중" : "단종",
							Boolean.TRUE.equals(d.getCanSubsidy()) ? "보조금 가능" : "",
							d.getHqPrice(),
							d.getPhPrice(),
							d.getFranchisePrice(),
							d.getNewFranchisePrice(),
							d.getSpecialPrice1(),
							d.getSpecialPrice2(),
							d.getPromotionPrice(),
							d.getPhPriceMargin(),
							d.getFranchisePriceMargin(),
							d.getNewFranchisePriceMargin(),
							d.getSpecialPrice1Margin(),
							d.getSpecialPrice2Margin(),
							d.getPromotionPriceMargin(),
							d.getPhPricePromotionCostMargin(),
							d.getFranchisePricePromotionCostMargin(),
							d.getNewFranchisePricePromotionCostMargin(),
							d.getSpecialPrice1PromotionCostMargin(),
							d.getSpecialPrice2PromotionCostMargin(),
							d.getPromotionPricePromotionCostMargin(),
							DateUtils.formatLocalDateOrEmpty(d.getPromotionStartDate(), df),
							DateUtils.formatLocalDateOrEmpty(d.getPromotionEndDate(), df),
							value(d.getWarrantyPeriod()),
							value(d.getHearingAidTypeKorName()),
							value(d.getHearingAidTypeName()),
							d.getHearingAidOutputNameList() != null ? String.join(",",
									d.getHearingAidOutputNameList()) : "",
							value(d.getBatteryName())
					};
					builder.addDataRow(rowData);
				} else {
					Object singlePrice = getPriceByCode(d, franchiseCode);

					Object[] rowData = {
							value(d.getCategoryName()),
							value(d.getManufacturerName()),
							value(d.getPlatformName()),
							value(d.getProductName()),
							Boolean.TRUE.equals(d.getAvailable()) ? "판매중" : "단종",
							Boolean.TRUE.equals(d.getCanSubsidy()) ? "보조금 가능" : "",
							value(d.getWarrantyPeriod()),
							singlePrice, // ← 지점가 1개만
							value(d.getHearingAidTypeKorName()),
							value(d.getHearingAidTypeName()),
							d.getHearingAidOutputNameList() != null ? String.join(",",
									d.getHearingAidOutputNameList()) : "",
							value(d.getBatteryName())
					};
					builder.addDataRow(rowData);
				}
			}

			Sheet sheet = builder.getSheet();
			sheet.setColumnWidth(3, 30 * 256); // 상품명

			return builder.autoSizeColumns(5000).build();
		} catch (IOException e) {
			throw new RuntimeException("엑셀 생성 실패", e);
		}
	}

	private void createHeader(Sheet sheet) {
		Row headerRow = sheet.createRow(0);
		String[] headers = {
				"상품 분류", "제조사명", "플랫폼명",
				"상품명", "상품 코드", "판매 여부", "보조금 대상 여부",
				"H본부가", "PH지점가", "G지점가", "S지점가", "SP1지점가", "SP2지점가", "프로모션가",
				"PH 원가마진율", "G 원가마진율", "S 원가마진율", "SP1 원가마진율", "SP2 원가마진율", "S프로 원가마진율",
				"PH 프로마진율", "G 프로마진율", "S 프로마진율", "SP1 프로마진율", "SP2 프로마진율", "S프로 프로마진율",
				"보증 기간", "보청기 종류", "보청기 형태", "출력", "충전/배터리", "최종 수정일"
		};

		Workbook workbook = sheet.getWorkbook();
		CellStyle headerStyle = workbook.createCellStyle();
		headerStyle.setFillForegroundColor(IndexedColors.PALE_BLUE.getIndex());
		headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
		headerStyle.setBorderTop(BorderStyle.THIN);
		headerStyle.setBorderBottom(BorderStyle.THIN);
		headerStyle.setBorderLeft(BorderStyle.THIN);
		headerStyle.setBorderRight(BorderStyle.THIN);

		// 가운데 정렬
		headerStyle.setAlignment(HorizontalAlignment.CENTER);
		headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);

		Font font = workbook.createFont();
		font.setBold(true);
		headerStyle.setFont(font);

		for (int i = 0; i < headers.length; i++) {
			Cell cell = headerRow.createCell(i);
			cell.setCellValue(headers[i]);
			cell.setCellStyle(headerStyle);

			// 컬럼 너비 널널하게 (20자 기준, 필요시 가변 조정)
			if (i == 3 || i == 4) {
				// 상품명, 상품 코드 → 조금 더 넓게
				sheet.setColumnWidth(i, 30 * 256);
			} else {
				sheet.setColumnWidth(i, 20 * 256);
			}
		}
	}

	private void writeDataRows(Sheet sheet, List<ProductData> dataList) {
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		for (int i = 0; i < dataList.size(); i++) {
			ProductData data = dataList.get(i);
			Row row = sheet.createRow(i + 1);
			int col = 0;

			row.createCell(col++).setCellValue(value(data.getCategoryName()));
			row.createCell(col++).setCellValue(value(data.getManufacturerName()));
			row.createCell(col++).setCellValue(value(data.getPlatformName()));
			row.createCell(col++).setCellValue(value(data.getProductName()));
			row.createCell(col++).setCellValue(value(data.getProductCode()));

			// 판매 여부
			String availableStr = Boolean.TRUE.equals(data.getAvailable()) ? "판매중" : "단종";
			row.createCell(col++).setCellValue(availableStr);

			// 보조금 여부
			String canSubsidyStr = Boolean.TRUE.equals(data.getCanSubsidy()) ? "보조금 가능" : "";
			row.createCell(col++).setCellValue(canSubsidyStr);

			// 가격
			row.createCell(col++).setCellValue(value(data.getHqPrice()));
			row.createCell(col++).setCellValue(value(data.getPhPrice()));
			row.createCell(col++).setCellValue(value(data.getFranchisePrice()));
			row.createCell(col++).setCellValue(value(data.getNewFranchisePrice()));
			row.createCell(col++).setCellValue(value(data.getSpecialPrice1()));
			row.createCell(col++).setCellValue(value(data.getSpecialPrice2()));
			row.createCell(col++).setCellValue(value(data.getPromotionPrice()));

			// 마진율 (원가 / H프로 원가)
			row.createCell(col++).setCellValue(value(data.getPhPriceMargin()));
			row.createCell(col++).setCellValue(value(data.getFranchisePriceMargin()));
			row.createCell(col++).setCellValue(value(data.getNewFranchisePriceMargin()));
			row.createCell(col++).setCellValue(value(data.getSpecialPrice1Margin()));
			row.createCell(col++).setCellValue(value(data.getSpecialPrice2Margin()));
			row.createCell(col++).setCellValue(value(data.getPromotionPriceMargin()));
			row.createCell(col++).setCellValue(value(data.getPhPricePromotionCostMargin()));
			row.createCell(col++).setCellValue(value(data.getFranchisePricePromotionCostMargin()));
			row.createCell(col++).setCellValue(value(data.getNewFranchisePricePromotionCostMargin()));
			row.createCell(col++).setCellValue(value(data.getSpecialPrice1PromotionCostMargin()));
			row.createCell(col++).setCellValue(value(data.getSpecialPrice2PromotionCostMargin()));
			row.createCell(col++).setCellValue(value(data.getPromotionPricePromotionCostMargin()));

			// 기타 정보
			row.createCell(col++).setCellValue(value(data.getWarrantyPeriod()));
			row.createCell(col++).setCellValue(value(data.getHearingAidTypeKorName())); // 보청기 종류
			row.createCell(col++).setCellValue(value(data.getHearingAidTypeName()));   // 보청기 형태
			row.createCell(col++).setCellValue(String.join(",",
					data.getHearingAidOutputNameList() != null ? data.getHearingAidOutputNameList()
							: List.of()));
			row.createCell(col++).setCellValue(value(data.getBatteryName()));

			// 최종 수정일
			String updatedAtStr =
					data.getUpdatedAt() != null ? data.getUpdatedAt().format(dateFormatter) : "";
			row.createCell(col++).setCellValue(updatedAtStr);
		}
	}

	// --- 헬퍼 ---
	private String mapPriceHeader(String code) {
//		if (code == null) return "지점가";
//		return switch (code) {
//			case "H"   -> "지점자";
//			case "PH"  -> "PH지점가";
//			case "G"   -> "G지점가";
//			case "S"   -> "S지점가";
//			case "SP1" -> "SP1지점가";
//			case "SP2" -> "SP2지점가";
//			default    -> "지점가";
//		};
		return "지점가";
	}

	private Object getPriceByCode(ProductData d, String code) {
		if (code == null) {
			return d.getFranchisePrice(); // 기본
		}
		return switch (code) {
			case "H", "HH" -> d.getHqPrice();
			case "PH" -> d.getPhPrice();
			case "G" -> d.getFranchisePrice();     // G지점가
			case "S" -> d.getNewFranchisePrice();  // S지점가
			case "SP1" -> d.getSpecialPrice1();
			case "SP2" -> d.getSpecialPrice2();
			default -> d.getFranchisePrice();
		};
	}


	private String value(Object obj) {
		return obj != null ? obj.toString() : "";
	}
}
