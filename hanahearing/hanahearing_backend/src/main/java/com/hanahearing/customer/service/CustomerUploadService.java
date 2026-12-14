package com.hanahearing.customer.service;

import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;

import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.upload.CustomerUploadSearchReq;
import com.hanahearing.customer.dto.upload.CustomerUploadSearchRes;
import com.hanahearing.customer.dto.upload.ExcelParseResult;
import com.hanahearing.customer.dto.upload.ExcelRowError;
import com.hanahearing.customer.dto.upload.ExcelWarning;
import com.hanahearing.customer.dto.upload.FailureRow;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.customer.mapper.CustomerUploadMapper;
import com.hanahearing.domain.CustomerUploadHistory;
import com.hanahearing.domain.UnmappedHearingAid;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.SaveFileException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


@Service
@RequiredArgsConstructor
public class CustomerUploadService {

	private final CustomerUploadMapper customerUploadMapper;

	@Value("${file.uploadPath}")
	private String rootDir;


	private static final Map<String, String> UNMAPPED_HEARING_AID_LIST_SORT = Map.of(
			"occurredAt", "uha.occurred_at",
			"customerName", ListSortUtils.text("uha.customer_name"),
			"modelName", ListSortUtils.text("uha.model_name"),
			"earSide", "uha.ear_side",
			"centerName", ListSortUtils.text("f.center_name"));

	public CustomerUploadSearchRes getUnmappedHearingAidList(CustomerUploadSearchReq req) {

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				UNMAPPED_HEARING_AID_LIST_SORT,
				"uha.occurred_at DESC, uha.unmapped_hearing_aid_id DESC"));

		List<UnmappedHearingAid> list = customerUploadMapper.getUnmappedHearingAidList(req);

		int totalCount = customerUploadMapper.getUnmappedHearingAidListCount(req);

		CustomerUploadSearchRes result = new CustomerUploadSearchRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;
	}


	public ExcelParseResult parseExcelToCustomerRequests(MultipartFile file) {

		// 파일 유효성 검사
		if (file == null || file.isEmpty()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		String contentType = file.getContentType();
		String filename = file.getOriginalFilename();

		if (contentType == null || filename == null
				|| !(filename.endsWith(".xls") || filename.endsWith(".xlsx"))
				|| !(contentType.equals("application/vnd.ms-excel")
				|| contentType.equals(
				"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))) {
			throw new CommonException(ExceptionCode.READ_EXCEL_FAILED);
		}

		ExcelParseResult result = new ExcelParseResult();

		try (InputStream inputStream = file.getInputStream();
				Workbook workbook = WorkbookFactory.create(inputStream)) {

			Sheet sheet = workbook.getSheetAt(0);

			// 3행부터 데이터 (0-based rowIdx=2)
			for (int rowIdx = 2; rowIdx <= sheet.getLastRowNum(); rowIdx++) {

				Row row = sheet.getRow(rowIdx);
				if (row == null) {
					continue;
				}

				String name = trimOrNull(getString(row, 0));
				if (name == null || name.isBlank()) {
					continue; // 이름 없으면 skip
				}

				// 가맹점/담당자
				String franchiseName = trimOrNull(getString(row, 8));
				Integer franchiseId = customerUploadMapper.getFranchiseIdByName(franchiseName);
				if (franchiseId == null) {
					result.getErrors().add(new ExcelRowError(rowIdx + 1, "FRANCHISE",
							"존재하지 않는 가맹점명: " + franchiseName, name));
					continue;
				}

				String chargeName = trimOrNull(getString(row, 7));
				Integer chargeId = customerUploadMapper.getChargeIdByLoginId(
						chargeName); // 로그인ID/이름 매핑 기준 확인 필요
				if (chargeId == null) {
					result.getErrors().add(new ExcelRowError(rowIdx + 1, "CHARGE",
							"존재하지 않는 담당자: " + chargeName, name));
					continue;
				}

				// 요청 객체
				CustomerRegisterRequest req = new CustomerRegisterRequest();
				req.setSourceRowNo(rowIdx + 1); // 사람 기준 행번호
				req.setName(name);
				req.setFranchiseId(franchiseId);
				req.setChargeUserId(chargeId);
				req.setCustomerType(convertCustomerType(getString(row, 1)));
				req.setBirth(getDate(row, 4));
				req.setGender(convertGender(getString(row, 3)));
				req.setDisability(convertDisability(getString(row, 5)));
				req.setRemarks(getString(row, 50)); // TODO: 실제 remarks 열 인덱스 확인(기존 32였음)
				req.setIsActive(true);

				// 연락처 리스트 (대표번호는 첫 번째)
				List<CustomerRegisterRequest.PhoneNumber> phoneList = new ArrayList<>();
				for (int c = 12; c <= 25; c += 2) {
					String phoneType = trimOrNull(getString(row, c));
					String phoneNumber = trimOrNull(getString(row, c + 1));
					if (phoneNumber != null && !phoneNumber.isBlank()) {
						CustomerRegisterRequest.PhoneNumber phone = new CustomerRegisterRequest.PhoneNumber();
						phone.setPhoneType(phoneType);
						phone.setNumber(phoneNumber);
						phone.setDefaultFlag(c == 12); // 첫 번째만 기본
						phoneList.add(phone);
					}
				}
				req.setCustomerPhoneNumberList(phoneList);

				// 주소 (값 없으면 스킵)
				List<CustomerRegisterRequest.Address> addressList = new ArrayList<>();
				String addrType = trimOrNull(getString(row, 9));
				String zipcode = trimOrNull(getString(row, 10));
				String address = trimOrNull(getString(row, 11));
				if ((addrType != null && !addrType.isBlank())
						|| (zipcode != null && !zipcode.isBlank())
						|| (address != null && !address.isBlank())) {
					CustomerRegisterRequest.Address addr = new CustomerRegisterRequest.Address();
					addr.setAddressType(addrType);
					addr.setZipcode(zipcode);
					addr.setAddress(address);
					addr.setDefaultFlag(true);
					addressList.add(addr);
				}
				req.setCustomerAddressList(addressList);

				// 보청기 & ExtraInfo
				List<CustomerRegisterRequest.HearingAid> hearingAidList = new ArrayList<>();
				List<CustomerRegisterRequest.ExtraInfo> extraInfoList = new ArrayList<>();

				// 보청기 최대 3세트 반복
				for (int i = 0; i < 3; i++) {
					int rightSerialCol = 28 + (i * 8); // 오른쪽 시리얼
					int rightNameCol = 29 + (i * 8); // 오른쪽 모델명
					int leftSerialCol = 32 + (i * 8); // 왼쪽 시리얼
					int leftNameCol = 33 + (i * 8); // 왼쪽 모델명

					// 오른쪽 보청기
					String rightName = trimOrNull(getString(row, rightNameCol));
					if (rightName != null && !rightName.isBlank()) {
						Long productId = customerUploadMapper.getProductIdByName(rightName);
						if (productId != null) {
							CustomerRegisterRequest.HearingAid h = new CustomerRegisterRequest.HearingAid();
							h.setProductId(productId);
							h.setSide("Rt");
							h.setSerialNumber(trimOrNull(getString(row, rightSerialCol)));
							hearingAidList.add(h);
						} else {
							result.getWarnings().add(buildWarning(
									rowIdx + 1, "RIGHT_HEARING_AID" + (i + 1),
									"존재하지 않는 보청기 모델: " + rightName,
									req
							));

							// === 미매핑 적재 추가 ===
							UnmappedHearingAid unmapped = new UnmappedHearingAid();
							unmapped.setCustomerName(req.getName());
							unmapped.setFranchiseId(franchiseId);
							unmapped.setModelName(rightName);
							unmapped.setEarSide("Rt");
							unmapped.setOccurredAt(LocalDate.now()); // 날짜(오늘)

							customerUploadMapper.insertUnmappedHearingAid(unmapped);

						}
					}

					// 왼쪽 보청기
					String leftName = trimOrNull(getString(row, leftNameCol));
					if (leftName != null && !leftName.isBlank()) {
						Long productId = customerUploadMapper.getProductIdByName(leftName);
						if (productId != null) {
							CustomerRegisterRequest.HearingAid h = new CustomerRegisterRequest.HearingAid();
							h.setProductId(productId);
							h.setSide("Lt");
							h.setSerialNumber(trimOrNull(getString(row, leftSerialCol)));
							hearingAidList.add(h);
						} else {
							result.getWarnings().add(buildWarning(
									rowIdx + 1, "LEFT_HEARING_AID" + (i + 1),
									"존재하지 않는 보청기 모델: " + leftName,
									req
							));

							// === 미매핑 적재 추가 ===
							UnmappedHearingAid unmapped = new UnmappedHearingAid();
							unmapped.setCustomerName(req.getName());
							unmapped.setFranchiseId(franchiseId);
							unmapped.setModelName(leftName);
							unmapped.setEarSide("Lt");
							unmapped.setOccurredAt(LocalDate.now()); // 날짜(오늘)

							customerUploadMapper.insertUnmappedHearingAid(unmapped);

						}
					}

					// 오른쪽 ExtraInfo (4칸 묶음: 26~29, 34~37, 42~45)
					int rightEtcStart = 26 + (i * 8);
					String joinedRightEtc = joinCells(row, rightEtcStart, rightEtcStart + 4);
					if (joinedRightEtc != null) {
						CustomerRegisterRequest.ExtraInfo info = new CustomerRegisterRequest.ExtraInfo();
						info.setInfoValue("오른쪽 보청기" + (i + 1) + " 정보 : " + joinedRightEtc);
						extraInfoList.add(info);
					}

					// 왼쪽 ExtraInfo (4칸 묶음: 30~33, 38~41, 46~49)
					int leftEtcStart = 30 + (i * 8);
					String joinedLeftEtc = joinCells(row, leftEtcStart, leftEtcStart + 4);
					if (joinedLeftEtc != null) {
						CustomerRegisterRequest.ExtraInfo info = new CustomerRegisterRequest.ExtraInfo();
						info.setInfoValue("왼쪽 보청기" + (i + 1) + " 정보 : " + joinedLeftEtc);
						extraInfoList.add(info);
					}
				}

				// 가입일, 보조기기 수급일  기타정보에 추가
				String registDate = getString(row, 2);
				String insuranceDate = getString(row, 6);

				DateTimeFormatter inputFormatter = DateTimeFormatter.ofPattern("M/d/yy");
				DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

				if (registDate != null && !registDate.isEmpty()) {
					try {
						LocalDate parsedDate = LocalDate.parse(registDate, inputFormatter);
						String formattedDate = parsedDate.format(outputFormatter);

						CustomerRegisterRequest.ExtraInfo info = new CustomerRegisterRequest.ExtraInfo();
						info.setInfoValue("가입일 : " + formattedDate);
						extraInfoList.add(info);
					} catch (DateTimeParseException e) {
						// 형식이 다를 경우 원본 문자열 그대로 사용
						CustomerRegisterRequest.ExtraInfo info = new CustomerRegisterRequest.ExtraInfo();
						info.setInfoValue("가입일 : " + registDate);
						extraInfoList.add(info);
					}
				}

				if (insuranceDate != null && !insuranceDate.isEmpty()) {
					try {
						LocalDate parsedDate = LocalDate.parse(insuranceDate, inputFormatter);
						String formattedDate = parsedDate.format(outputFormatter);

						CustomerRegisterRequest.ExtraInfo info = new CustomerRegisterRequest.ExtraInfo();
						info.setInfoValue("보조기기 수급일 : " + formattedDate);
						extraInfoList.add(info);
					} catch (DateTimeParseException e) {
						CustomerRegisterRequest.ExtraInfo info = new CustomerRegisterRequest.ExtraInfo();
						info.setInfoValue("보조기기 수급일 : " + insuranceDate);
						extraInfoList.add(info);
					}
				}

				req.setCustomerHearingAidList(hearingAidList);
				if (!extraInfoList.isEmpty()) {
					req.setCustomerExtraInfoList(extraInfoList);
				}

				// 결과에 추가
				result.getCustomers().add(req);
			}

		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			throw new CommonException(ExceptionCode.FAILED_PARSING);
		}

		return result;
	}

	public CustomerUploadHistory saveReportAndHistory(ExcelParseResult parsed,
			Integer userId,
			String fileDir,
			String finalStatus,   // "OK" | "PARTIAL" | "REJECTED"
			String finalMsg) {    // 컨트롤러에서 계산한 msg
		try {
			// 파일명/경로
			String ts = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
			String originalFilename = "고객업로드_" + ts + ".xlsx";
			String contentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
			String key = UUID.randomUUID().toString();

			// 📌 Summary/Failures까지 반영된 리포트(= 최종 parsed, finalMsg 사용)
			byte[] bytes = buildReportExcelBytes(parsed, finalMsg);

			MultipartFile mf = new MockMultipartFile("file", originalFilename, contentType, bytes);

			// 기존 저장 로직 (저장명: {key}.{ext})
			saveFile(key, mf, fileDir);

			String savedName = key + "." + getFileExtension(originalFilename);
			// fileDir이 "/customer_upload_history/20250902" 형태라면
			String normalizedDir = fileDir.startsWith("/") ? fileDir : ("/" + fileDir);
			String fileUrl = "/files" + normalizedDir + "/" + savedName;

			CustomerUploadHistory h = new CustomerUploadHistory();
			h.setFileKey(key);
			h.setOriginalName(originalFilename);
			h.setSavedName(savedName);
			h.setContentType(contentType);
			h.setFilePath(normalizedDir); // DB에는 일관되게 선행 "/" 포함 저장
			h.setFileUrl(fileUrl);

			// ✅ 최종 상태/카운트/메시지 반영 (failures 포함)
			int failureCount = (parsed.getFailures() == null) ? 0 : parsed.getFailures().size();
			int warningCount = (parsed.getWarnings() == null) ? 0 : parsed.getWarnings().size();

			h.setStatus(finalStatus);     // 컨트롤러에서 결정한 값 사용 ("OK"/"PARTIAL"/"REJECTED")
			h.setErrorCount((parsed.getErrors() == null) ? 0 : parsed.getErrors().size());
			h.setWarningCount(warningCount);
			h.setMsg(finalMsg);
			h.setCharge(userId);

			customerUploadMapper.insertHistory(h);
			return h;

		} catch (IOException e) {
			throw new SaveFileException();
		}
	}


	public ResponseEntity<Resource> serveUploadHistoryFile(Long historyId) {
		CustomerUploadHistory h = customerUploadMapper.findById(historyId);
		if (h == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		Path path = Paths.get(rootDir, h.getFilePath().replaceFirst("^/", ""), h.getSavedName());
		if (!Files.exists(path)) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}

		Resource resource = new FileSystemResource(path);

		// 확장자 기반으로 엑셀 MIME 타입 지정
		String contentType;
		if (h.getOriginalName().toLowerCase().endsWith(".xlsx")) {
			contentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
		} else if (h.getOriginalName().toLowerCase().endsWith(".xls")) {
			contentType = "application/vnd.ms-excel";
		} else {
			contentType = "application/octet-stream"; // fallback
		}

		String encoded = URLEncoder.encode(h.getOriginalName(), StandardCharsets.UTF_8)
				.replace("+", "%20");

		// 항상 다운로드 전용
		String contentDisposition = String.format(
				"attachment; filename=\"%s\"; filename*=UTF-8''%s",
				h.getOriginalName(), encoded
		);

		return ResponseEntity.ok()
				.contentType(MediaType.parseMediaType(contentType))
				.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
				.body(resource);
	}

	private String getFileExtension(String filename) {
		int idx = (filename == null) ? -1 : filename.lastIndexOf('.');
		return (idx == -1) ? "" : filename.substring(idx + 1);
	}

	private byte[] buildReportExcelBytes(ExcelParseResult parsed, String summaryMsg)
			throws IOException {
		try (Workbook wb = new XSSFWorkbook(); ByteArrayOutputStream bos = new ByteArrayOutputStream()) {

			// 공통 헤더 스타일
			CellStyle headerStyle = wb.createCellStyle();
			Font headerFont = wb.createFont();
			headerFont.setFontName("NanumGothic");
			headerFont.setBold(true);
			headerFont.setFontHeightInPoints((short) 10);
			headerStyle.setFont(headerFont);
			headerStyle.setAlignment(HorizontalAlignment.CENTER);
			headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
			headerStyle.setBorderTop(BorderStyle.THIN);
			headerStyle.setBorderBottom(BorderStyle.THIN);
			headerStyle.setBorderLeft(BorderStyle.THIN);
			headerStyle.setBorderRight(BorderStyle.THIN);
			XSSFCellStyle xssfHeader = (XSSFCellStyle) headerStyle;
			xssfHeader.setFillForegroundColor(new XSSFColor(new java.awt.Color(251, 226, 213), null));
			xssfHeader.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			// 본문 스타일(가독성)
			CellStyle bodyStyle = wb.createCellStyle();
			bodyStyle.setVerticalAlignment(VerticalAlignment.CENTER);
			bodyStyle.setBorderTop(BorderStyle.THIN);
			bodyStyle.setBorderBottom(BorderStyle.THIN);
			bodyStyle.setBorderLeft(BorderStyle.THIN);
			bodyStyle.setBorderRight(BorderStyle.THIN);
			bodyStyle.setWrapText(true);

			// Summary
			Sheet sum = wb.createSheet("Summary");
			int r = 0;
			Row h = sum.createRow(r++);
			String[] sumHeaders = {"Status", "Errors", "Warnings", "Message"};
			for (int i = 0; i < sumHeaders.length; i++) {
				Cell c = h.createCell(i);
				c.setCellValue(sumHeaders[i]);
				c.setCellStyle(headerStyle);
			}
			Row v = sum.createRow(r++);
			String status = parsed.getErrors().isEmpty()
					? (parsed.getFailures().isEmpty() ? "OK" : "PARTIAL") : "REJECTED";
			v.createCell(0).setCellValue(status);
			v.createCell(1).setCellValue(parsed.getErrors().size());
			v.createCell(2).setCellValue(parsed.getWarnings().size());
			v.createCell(3).setCellValue(summaryMsg); // 🔸 컨트롤러에서 받은 최종 msg 사용
			for (int i = 0; i < sumHeaders.length; i++) {
				v.getCell(i).setCellStyle(bodyStyle);
			}
			autoSizeAllColumns(sum, sumHeaders.length);

			// ===== 2) Errors =====
			Sheet err = wb.createSheet("Errors");
			r = 0;
			Row h1 = err.createRow(r++);
			String[] eHeaders = {"Row", "Field", "Message", "CustomerName"};
			for (int i = 0; i < eHeaders.length; i++) {
				Cell c = h1.createCell(i);
				c.setCellValue(eHeaders[i]);
				c.setCellStyle(headerStyle);
			}
			err.createFreezePane(0, 1);
			for (ExcelRowError e : parsed.getErrors()) {
				Row row = err.createRow(r++);
				row.createCell(0).setCellValue(e.getRowNo());
				row.createCell(1).setCellValue(nvl(e.getField()));
				row.createCell(2).setCellValue(nvl(e.getMessage()));
				row.createCell(3).setCellValue(nvl(e.getCustomerName()));
				for (int i = 0; i < eHeaders.length; i++) {
					row.getCell(i).setCellStyle(bodyStyle);
				}
			}
			autoSizeAllColumns(err, eHeaders.length);

			// ===== 3) Warnings =====
			Sheet warn = wb.createSheet("Warnings");
			r = 0;
			Row h2 = warn.createRow(r++);
			String[] wHeaders = {"Row", "Field", "Message", "CustomerName"};
			for (int i = 0; i < wHeaders.length; i++) {
				Cell c = h2.createCell(i);
				c.setCellValue(wHeaders[i]);
				c.setCellStyle(headerStyle);
			}
			warn.createFreezePane(0, 1);
			for (ExcelWarning w : parsed.getWarnings()) {
				Row row = warn.createRow(r++);
				row.createCell(0).setCellValue(w.getRowNo());
				row.createCell(1).setCellValue(nvl(w.getField()));
				row.createCell(2).setCellValue(nvl(w.getMessage()));
				row.createCell(3).setCellValue(nvl(w.getCustomerName()));
				for (int i = 0; i < wHeaders.length; i++) {
					row.getCell(i).setCellStyle(bodyStyle);
				}
			}
			autoSizeAllColumns(warn, wHeaders.length);

			// ===== 4) Failures (등록 실패) =====
			Sheet fail = wb.createSheet("Failures");
			r = 0;
			Row h3 = fail.createRow(r++);
			String[] fHeaders = {"Row", "ErrorCode", "Message", "CustomerName"};
			for (int i = 0; i < fHeaders.length; i++) {
				Cell c = h3.createCell(i);
				c.setCellValue(fHeaders[i]);
				c.setCellStyle(headerStyle);
			}
			fail.createFreezePane(0, 1);
			for (FailureRow f : parsed.getFailures()) {
				Row row = fail.createRow(r++);
				row.createCell(0).setCellValue(nvlInt(f.getRowNo()));
				row.createCell(1).setCellValue(nvl(f.getErrorCode()));
				row.createCell(2).setCellValue(nvl(f.getMessage()));
				row.createCell(3).setCellValue(nvl(f.getCustomerName()));
				for (int i = 0; i < fHeaders.length; i++) {
					row.getCell(i).setCellStyle(bodyStyle);
				}
			}
			autoSizeAllColumns(fail, fHeaders.length);

			wb.write(bos);
			return bos.toByteArray();
		}
	}

	// 열 너비 자동맞춤 + 최소/최대폭 제한
	private void autoSizeAllColumns(Sheet sheet, int colCount) {
		for (int i = 0; i < colCount; i++) {
			sheet.autoSizeColumn(i, true);
			int width = sheet.getColumnWidth(i);
			int minWidth = 3000;   // 약 12자
			int maxWidth = 12000;  // 약 45~50자 (Message가 길 수 있어 조금 넉넉히)
			if (width < minWidth) {
				sheet.setColumnWidth(i, minWidth);
			} else if (width > maxWidth) {
				sheet.setColumnWidth(i, maxWidth);
			}
		}
	}

	private String nvl(String s) {
		return (s == null) ? "" : s;
	}

	private int nvlInt(Integer i) {
		return (i == null) ? 0 : i;
	}


	/**
	 * null-safe trim
	 */
	private String trimOrNull(String s) {
		return (s == null) ? null : s.trim();
	}

	/**
	 * 셀 범위를 읽어 " / "로 합침. 모두 공백이면 null 반환
	 */
	private String joinCells(Row row, int fromInclusive, int toExclusive) {
		StringBuilder sb = new StringBuilder();
		for (int c = fromInclusive; c < toExclusive; c++) {
			String v = trimOrNull(getString(row, c));
			if (v != null && !v.isBlank()) {
				sb.append(v).append(" / ");
			}
		}
		if (sb.length() == 0) {
			return null;
		}
		return sb.toString().replaceAll(" / $", "");
	}

	/**
	 * 경고 생성 도우미 (고객 식별 정보 포함)
	 */
	private ExcelWarning buildWarning(int rowNo, String field, String message,
			CustomerRegisterRequest req) {
		ExcelWarning w = new ExcelWarning();
		w.setRowNo(rowNo);
		w.setField(field);
		w.setMessage(message);
		w.setCustomerName(req.getName());
		return w;
	}


	private String getString(Row row, int colIdx) {
		if (row.getCell(colIdx) == null) {
			return null;
		}
		return new DataFormatter().formatCellValue(row.getCell(colIdx)).trim();
	}

	private Date getDate(Row row, int colIdx) {
		try {
			Cell cell = row.getCell(colIdx);
			if (cell != null && DateUtil.isCellDateFormatted(cell)) {
				return cell.getDateCellValue();
			}
		} catch (Exception ignored) {
		}
		return null;
	}

	private String convertCustomerType(String value) {
		return switch (value) {
			case "구매" -> "1";
			case "미구매" -> "2";
			case "체험중" -> "3";
			default -> null;
		};
	}

	private String convertGender(String value) {
		return switch (value) {
			case "남" -> "1";
			case "여" -> "2";
			default -> null;
		};
	}

	private String convertDisability(String value) {
		return switch (value) {
			case "없음" -> "0";
			case "경증" -> "1";
			case "중증" -> "2";
			default -> null;
		};
	}


}
