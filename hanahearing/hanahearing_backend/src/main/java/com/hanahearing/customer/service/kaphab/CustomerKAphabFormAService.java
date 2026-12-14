package com.hanahearing.customer.service.kaphab;

import com.hanahearing.customer.dto.kaphab.CustomerKAphabFormADto;
import com.hanahearing.customer.dto.kaphab.CustomerKAphabFormAGetResponse;
import com.hanahearing.customer.dto.kaphab.CustomerKAphabFormAPutRequest;
import com.hanahearing.customer.mapper.CustomerKAphabFormAMapper;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyHeadResolver;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.domain.Customer;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import javax.imageio.ImageIO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.export.SimpleGraphics2DExporterOutput;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleGraphics2DReportConfiguration;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.engine.export.JRGraphics2DExporter;
import net.sf.jasperreports.pdf.JRPdfExporter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** K-APHAB Form A 조회/저장과 PDF·서비스여정 정합을 관리 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerKAphabFormAService {

	private static final String JRXML = "reports/k_phab_q_appendix2_form_a.jrxml";
	private static final DateTimeFormatter RECORD_DATE = DateTimeFormatter.BASIC_ISO_DATE;
	private static final DateTimeFormatter KOREAN_DATE_FORMAT = DateTimeFormatter.ofPattern("yyyy년 MM월 dd일");
	private static final String CHECK_MARK = "√";

	private final CustomerKAphabFormAMapper customerKAphabFormAMapper;
	private final CustomerMapper customerMapper;
	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;

	@Value("${file.uploadPath}")
	private String uploadPath;

	@Transactional
	/** Form A 조회 시 행이 없으면 베이스라인 행을 선생성해 헤더 필드를 보장 */
	public CustomerKAphabFormAGetResponse getFormA(Long customerId) {
		CustomerKAphabFormADto row = customerKAphabFormAMapper.selectByCustomerId(customerId);
		if (row == null) {
			// 설문 미작성 고객도 모달 헤더(성명/성별/생년월일/날짜)를 즉시 표시할 수 있도록 초기 행을 생성한다.
			row = initializeFormABaseline(customerId);
		}
		return toResponse(row);
	}

	@Transactional
	/** Form A 저장 후 PDF를 재생성하고 활성 서비스여정과 정합을 맞춘다. */
	public CustomerKAphabFormAGetResponse putFormA(Long customerId, CustomerKAphabFormAPutRequest req) {
		CustomerKAphabFormADto existing = customerKAphabFormAMapper.selectByCustomerId(customerId);
		if (existing == null) {
			// 최초 저장 시에는 고객 스냅샷과 설문 값을 함께 생성한다.
			Customer c = customerMapper.selectCustomerById(customerId);
			if (c == null) {
				throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
			}
			LocalDate birth = birthToLocalDate(c.getBirth());
			CustomerKAphabFormADto insert =
					CustomerKAphabFormADto.builder()
							.customerId(customerId)
							.recordDate(LocalDate.now().format(RECORD_DATE))
							.snapshotName(c.getName())
							.snapshotGender(c.getGender())
							.snapshotBirth(birth)
							.hearingAidWearing(req.getHearingAidWearing())
							.q1(req.getQ1())
							.q2(req.getQ2())
							.q3(req.getQ3())
							.q4(req.getQ4())
							.q5(req.getQ5())
							.q6(req.getQ6())
							.q7(req.getQ7())
							.q8(req.getQ8())
							.q9(req.getQ9())
							.q10(req.getQ10())
							.build();
			customerKAphabFormAMapper.insertFormA(insert);
		} else {
			// 기존 행이 있으면 헤더 스냅샷은 유지하고 설문 값만 갱신한다.
			CustomerKAphabFormADto upd =
					CustomerKAphabFormADto.builder()
							.customerId(customerId)
							.hearingAidWearing(req.getHearingAidWearing())
							.q1(req.getQ1())
							.q2(req.getQ2())
							.q3(req.getQ3())
							.q4(req.getQ4())
							.q5(req.getQ5())
							.q6(req.getQ6())
							.q7(req.getQ7())
							.q8(req.getQ8())
							.q9(req.getQ9())
							.q10(req.getQ10())
							.build();
			customerKAphabFormAMapper.updateSurveyOnly(upd);
		}

		// PUT 이후 저장 PDF는 최신 설문 기준으로 항상 교체한다.
		regenerateStoredPdf(customerId);

		var head = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		if (head != null && head.getServiceJourneyId() != null) {
			// 활성 여정이 있을 때만 Form A 반영 상태를 재정렬한다.
			serviceJourneyReconcileService.reconcileJourney(customerId, head.getServiceJourneyId());
		}

		return toResponse(customerKAphabFormAMapper.selectByCustomerId(customerId));
	}

	public byte[] getStoredPdfOrThrow(Long customerId) {
		CustomerKAphabFormADto row = customerKAphabFormAMapper.selectByCustomerId(customerId);
		if (row == null || row.getPdfFileKey() == null || row.getPdfFileKey().isBlank()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		Path path = pdfPath(customerId, row.getPdfFileKey());
		if (!Files.isRegularFile(path)) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		try {
			return Files.readAllBytes(path);
		} catch (Exception e) {
			log.warn("K-APHAB PDF read failed customerId={} key={}", customerId, row.getPdfFileKey(), e);
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
	}

	/** 저장된 Form A PDF를 페이지별 이미지(byte[])로 변환해 미리보기 API에 제공한다. */
	public List<byte[]> getStoredPdfPreviewImagesOrThrow(Long customerId) {
		CustomerKAphabFormADto row = customerKAphabFormAMapper.selectByCustomerId(customerId);
		if (row == null || row.getPdfFileKey() == null || row.getPdfFileKey().isBlank()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		Path path = pdfPath(customerId, row.getPdfFileKey());
		if (!Files.isRegularFile(path)) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}

		try {
			JasperPrint print = buildJasperPrint(row);
			List<byte[]> imageBytesList = new ArrayList<>();
			for (int pageIndex = 0; pageIndex < print.getPages().size(); pageIndex++) {
				int width = print.getPageWidth() * 2;
				int height = print.getPageHeight() * 2;
				BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
				Graphics2D g2 = image.createGraphics();
				g2.setColor(Color.WHITE);
				g2.fillRect(0, 0, width, height);

				JRGraphics2DExporter exporter = new JRGraphics2DExporter();
				SimpleGraphics2DReportConfiguration config = new SimpleGraphics2DReportConfiguration();
				config.setPageIndex(pageIndex);
				config.setZoomRatio(2F);
				exporter.setConfiguration(config);
				exporter.setExporterInput(new SimpleExporterInput(print));

				SimpleGraphics2DExporterOutput output = new SimpleGraphics2DExporterOutput();
				output.setGraphics2D(g2);
				exporter.setExporterOutput(output);
				exporter.exportReport();

				try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
					ImageIO.write(image, "png", baos);
					imageBytesList.add(baos.toByteArray());
				}
			}
			return imageBytesList;
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.warn("K-APHAB PDF preview render failed customerId={} key={}", customerId, row.getPdfFileKey(), e);
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
	}

	/** 저장된 Form A 기준으로 PDF 파일과 메타를 재생성한다. */
	private void regenerateStoredPdf(Long customerId) {
		CustomerKAphabFormADto row = customerKAphabFormAMapper.selectByCustomerId(customerId);
		if (row == null) {
			return;
		}
		try {
			byte[] pdf = renderPdfBytes(row);
			String newKey = UUID.randomUUID().toString().replace("-", "");
			Path dir = pdfDir(customerId);
			Files.createDirectories(dir);

			String oldKey = row.getPdfFileKey();
			if (oldKey != null && !oldKey.isBlank()) {
				Path oldPath = pdfPath(customerId, oldKey);
				try {
					Files.deleteIfExists(oldPath);
				} catch (Exception e) {
					log.warn("기존 K-APHAB PDF 삭제 건너뜀 customerId={} path={}", customerId, oldPath, e);
				}
			}

			Path out = pdfPath(customerId, newKey);
			Files.write(out, pdf);

			customerKAphabFormAMapper.updatePdfMeta(customerId, newKey, LocalDateTime.now());
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.error("K-APHAB PDF 생성 실패 customerId={}", customerId, e);
			throw new RuntimeException("K-APHAB PDF 생성 실패", e);
		}
	}

	private byte[] renderPdfBytes(CustomerKAphabFormADto row) throws Exception {
		try {
			JasperPrint print = buildJasperPrint(row);
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(print));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));
			exporter.exportReport();
			return baos.toByteArray();
		} catch (JRException e) {
			throw new RuntimeException("K-APHAB Jasper 렌더링 실패", e);
		}
	}

	private JasperPrint buildJasperPrint(CustomerKAphabFormADto row) throws Exception {
		try (InputStream jrxml = new ClassPathResource(JRXML).getInputStream()) {
			JasperReport report = JasperCompileManager.compileReport(jrxml);
			Map<String, Object> params = buildStep2ParamMap(row);
			return JasperFillManager.fillReport(report, params, new JREmptyDataSource());
		}
	}

	/** k_phab_q_appendix2_form_a.jrxml 파라미터(name/gender/birth/date/deviceOn/deviceOff/A1-1~A10-7) 매핑 */
	private Map<String, Object> buildStep2ParamMap(CustomerKAphabFormADto row) {
		Map<String, Object> params = new HashMap<>();
		params.put("name", safe(row.getSnapshotName()));
		params.put("gender", toKoreanGender(row.getSnapshotGender()));
		params.put("birth", formatKoreanDate(row.getSnapshotBirth()));
		params.put("date", formatRecordDate(row.getRecordDate()));

		if (row.getHearingAidWearing() == null) {
			params.put("deviceOn", "");
			params.put("deviceOff", "");
		} else if (Boolean.TRUE.equals(row.getHearingAidWearing())) {
			params.put("deviceOn", CHECK_MARK);
			params.put("deviceOff", "");
		} else {
			params.put("deviceOn", "");
			params.put("deviceOff", CHECK_MARK);
		}

		for (int q = 1; q <= 10; q++) {
			Short answer = answerByNo(row, q);
			for (int choice = 1; choice <= 7; choice++) {
				String key = "A" + q + "-" + choice;
				params.put(key, isChecked(answer, choice) ? CHECK_MARK : "");
			}
		}
		return params;
	}

	private static String toKoreanGender(String gender) {
		if (gender == null) {
			return "";
		}
		return switch (gender) {
			case "1", "남", "남자", "male", "MALE" -> "남자";
			case "2", "여", "여자", "female", "FEMALE" -> "여자";
			default -> "";
		};
	}

	private static String formatRecordDate(String recordDate) {
		if (recordDate == null || recordDate.isBlank()) {
			return "";
		}
		try {
			LocalDate parsed = LocalDate.parse(recordDate, RECORD_DATE);
			return parsed.format(KOREAN_DATE_FORMAT);
		} catch (Exception e) {
			return "";
		}
	}

	private static String formatKoreanDate(LocalDate date) {
		return date == null ? "" : date.format(KOREAN_DATE_FORMAT);
	}

	private static String safe(String value) {
		return value == null ? "" : value;
	}

	private static boolean isChecked(Short answer, int choice) {
		return answer != null && answer == (short) choice;
	}

	private static Short answerByNo(CustomerKAphabFormADto row, int no) {
		return switch (no) {
			case 1 -> row.getQ1();
			case 2 -> row.getQ2();
			case 3 -> row.getQ3();
			case 4 -> row.getQ4();
			case 5 -> row.getQ5();
			case 6 -> row.getQ6();
			case 7 -> row.getQ7();
			case 8 -> row.getQ8();
			case 9 -> row.getQ9();
			case 10 -> row.getQ10();
			default -> null;
		};
	}

	/** Form A 행이 없으면 고객 스냅샷 기반으로 기본 행을 선생성한다. */
	private CustomerKAphabFormADto initializeFormABaseline(Long customerId) {
		Customer customer = customerMapper.selectCustomerById(customerId);
		if (customer == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		CustomerKAphabFormADto insert =
				CustomerKAphabFormADto.builder()
						.customerId(customerId)
						.recordDate(LocalDate.now().format(RECORD_DATE))
						.snapshotName(customer.getName())
						.snapshotGender(customer.getGender())
						.snapshotBirth(birthToLocalDate(customer.getBirth()))
						.build();
		customerKAphabFormAMapper.insertFormA(insert);
		return customerKAphabFormAMapper.selectByCustomerId(customerId);
	}

	/** MyBatis 등에서 온 java.sql.Date는 toInstant() 미지원 → LocalDate로 분기 변환 */
	private static LocalDate birthToLocalDate(Date birth) {
		if (birth == null) {
			return null;
		}
		if (birth instanceof java.sql.Date sqlDate) {
			return sqlDate.toLocalDate();
		}
		return birth.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
	}

	private Path pdfDir(Long customerId) {
		return Paths.get(uploadPath, "customer", customerId.toString(),"kaphab", "form_a" );
	}

	private Path pdfPath(Long customerId, String fileKey) {
		return pdfDir(customerId).resolve(fileKey + ".pdf");
	}

	private static CustomerKAphabFormAGetResponse toResponse(CustomerKAphabFormADto row) {
		return CustomerKAphabFormAGetResponse.builder()
				.customerId(row.getCustomerId())
				.recordDate(row.getRecordDate())
				.snapshotName(row.getSnapshotName())
				.snapshotGender(row.getSnapshotGender())
				.snapshotBirth(row.getSnapshotBirth())
				.hearingAidWearing(row.getHearingAidWearing())
				.q1(row.getQ1())
				.q2(row.getQ2())
				.q3(row.getQ3())
				.q4(row.getQ4())
				.q5(row.getQ5())
				.q6(row.getQ6())
				.q7(row.getQ7())
				.q8(row.getQ8())
				.q9(row.getQ9())
				.q10(row.getQ10())
				.pdfFileKey(row.getPdfFileKey())
				.pdfGeneratedAt(row.getPdfGeneratedAt())
				.build();
	}
}
