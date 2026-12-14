package com.hanahearing.customer.service.kioiha;

import com.hanahearing.customer.dto.kioiha.CustomerKIoiHaDto;
import com.hanahearing.customer.dto.kioiha.CustomerKIoiHaGetResponse;
import com.hanahearing.customer.dto.kioiha.CustomerKIoiHaPutRequest;
import com.hanahearing.customer.mapper.CustomerKIoiHaMapper;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyHeadResolver;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.domain.Customer;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.pdf.JRPdfExporter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** K-IOI-HA 조회/저장과 PDF·서비스여정 정합을 관리 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerKIoiHaService {

	private static final String JRXML = "reports/k_ioi_ha_appendix1.jrxml";
	private static final DateTimeFormatter RECORD_DATE = DateTimeFormatter.BASIC_ISO_DATE;
	private static final String CHECK_MARK = "√";

	private final CustomerKIoiHaMapper customerKIoiHaMapper;
	private final CustomerMapper customerMapper;
	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;

	@Value("${file.uploadPath}")
	private String uploadPath;

	@Transactional
	/** K-IOI-HA 조회 시 행이 없으면 베이스라인 행을 선생성해 헤더 필드를 보장 */
	public CustomerKIoiHaGetResponse getForm(Long customerId) {
		CustomerKIoiHaDto row = customerKIoiHaMapper.selectByCustomerId(customerId);
		if (row == null) {
			row = initializeBaseline(customerId);
		}
		return toResponse(row);
	}

	@Transactional
	/** K-IOI-HA 저장 후 PDF를 재생성하고 활성 서비스여정과 정합을 맞춘다. */
	public CustomerKIoiHaGetResponse putForm(Long customerId, CustomerKIoiHaPutRequest req) {
		CustomerKIoiHaDto existing = customerKIoiHaMapper.selectByCustomerId(customerId);
		if (existing == null) {
			// 최초 저장 시에는 고객 스냅샷과 설문 값을 함께 생성한다.
			Customer c = customerMapper.selectCustomerById(customerId);
			if (c == null) {
				throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
			}
			CustomerKIoiHaDto insert =
					CustomerKIoiHaDto.builder()
							.customerId(customerId)
							.recordDate(LocalDate.now().format(RECORD_DATE))
							.snapshotName(c.getName())
							.snapshotGender(c.getGender())
							.snapshotBirth(birthToLocalDate(c.getBirth()))
							.q1(req.getQ1())
							.q2(req.getQ2())
							.q3(req.getQ3())
							.q4(req.getQ4())
							.q5(req.getQ5())
							.q6(req.getQ6())
							.q7(req.getQ7())
							.build();
			customerKIoiHaMapper.insert(insert);
		} else {
			// 기존 행이 있으면 헤더 스냅샷은 유지하고 설문 값만 갱신한다.
			CustomerKIoiHaDto update =
					CustomerKIoiHaDto.builder()
							.customerId(customerId)
							.q1(req.getQ1())
							.q2(req.getQ2())
							.q3(req.getQ3())
							.q4(req.getQ4())
							.q5(req.getQ5())
							.q6(req.getQ6())
							.q7(req.getQ7())
							.build();
			customerKIoiHaMapper.updateSurveyOnly(update);
		}

		// PUT 이후 저장 PDF는 최신 설문 기준으로 항상 교체한다.
		regenerateStoredPdf(customerId);

		var head = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		if (head != null && head.getServiceJourneyId() != null) {
			// 활성 여정이 있을 때만 K-IOI-HA 반영 상태를 재정렬한다.
			serviceJourneyReconcileService.reconcileJourney(customerId, head.getServiceJourneyId());
		}

		return toResponse(customerKIoiHaMapper.selectByCustomerId(customerId));
	}

	public byte[] getStoredPdfOrThrow(Long customerId) {
		CustomerKIoiHaDto row = customerKIoiHaMapper.selectByCustomerId(customerId);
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
			log.warn("K-IOI-HA PDF read failed customerId={} key={}", customerId, row.getPdfFileKey(), e);
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
	}

	/** 저장된 K-IOI-HA 기준으로 PDF 파일과 메타를 재생성한다. */
	private void regenerateStoredPdf(Long customerId) {
		CustomerKIoiHaDto row = customerKIoiHaMapper.selectByCustomerId(customerId);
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
					log.warn("기존 K-IOI-HA PDF 삭제 건너뜀 customerId={} path={}", customerId, oldPath, e);
				}
			}

			Path out = pdfPath(customerId, newKey);
			Files.write(out, pdf);

			customerKIoiHaMapper.updatePdfMeta(customerId, newKey, LocalDateTime.now());
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.error("K-IOI-HA PDF 생성 실패 customerId={}", customerId, e);
			throw new RuntimeException("K-IOI-HA PDF 생성 실패", e);
		}
	}

	private byte[] renderPdfBytes(CustomerKIoiHaDto row) throws Exception {
		try (InputStream jrxml = new ClassPathResource(JRXML).getInputStream()) {
			JasperReport report = JasperCompileManager.compileReport(jrxml);
			Map<String, Object> params = buildStep12ParamMap(row);
			JasperPrint print =
					JasperFillManager.fillReport(report, params, new JREmptyDataSource());
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(print));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));
			exporter.exportReport();
			return baos.toByteArray();
		}
	}

	/** K-IOI-HA 단일선택(1~5)을 Jasper one-hot 파라미터(Ax-1~5)로 변환 */
	private Map<String, Object> buildStep12ParamMap(CustomerKIoiHaDto row) {
		Map<String, Object> params = new HashMap<>();
		for (int q = 1; q <= 7; q++) {
			Short answer = answerByNo(row, q);
			for (int choice = 1; choice <= 5; choice++) {
				String key = "A" + q + "-" + choice;
				params.put(key, isChecked(answer, choice) ? CHECK_MARK : "");
			}
		}
		return params;
	}

	private static boolean isChecked(Short answer, int choice) {
		return answer != null && answer == (short) choice;
	}

	private static Short answerByNo(CustomerKIoiHaDto row, int no) {
		return switch (no) {
			case 1 -> row.getQ1();
			case 2 -> row.getQ2();
			case 3 -> row.getQ3();
			case 4 -> row.getQ4();
			case 5 -> row.getQ5();
			case 6 -> row.getQ6();
			case 7 -> row.getQ7();
			default -> null;
		};
	}

	/** K-IOI-HA 행이 없으면 고객 스냅샷 기반으로 기본 행을 선생성한다. */
	private CustomerKIoiHaDto initializeBaseline(Long customerId) {
		Customer customer = customerMapper.selectCustomerById(customerId);
		if (customer == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		CustomerKIoiHaDto insert =
				CustomerKIoiHaDto.builder()
						.customerId(customerId)
						.recordDate(LocalDate.now().format(RECORD_DATE))
						.snapshotName(customer.getName())
						.snapshotGender(customer.getGender())
						.snapshotBirth(birthToLocalDate(customer.getBirth()))
						.build();
		customerKIoiHaMapper.insert(insert);
		return customerKIoiHaMapper.selectByCustomerId(customerId);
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
		return Paths.get(uploadPath, "customer", customerId.toString(), "kioiha", "step12");
	}

	private Path pdfPath(Long customerId, String fileKey) {
		return pdfDir(customerId).resolve(fileKey + ".pdf");
	}

	private static CustomerKIoiHaGetResponse toResponse(CustomerKIoiHaDto row) {
		return CustomerKIoiHaGetResponse.builder()
				.customerId(row.getCustomerId())
				.recordDate(row.getRecordDate())
				.snapshotName(row.getSnapshotName())
				.snapshotGender(row.getSnapshotGender())
				.snapshotBirth(row.getSnapshotBirth())
				.q1(row.getQ1())
				.q2(row.getQ2())
				.q3(row.getQ3())
				.q4(row.getQ4())
				.q5(row.getQ5())
				.q6(row.getQ6())
				.q7(row.getQ7())
				.pdfFileKey(row.getPdfFileKey())
				.pdfGeneratedAt(row.getPdfGeneratedAt())
				.build();
	}
}
