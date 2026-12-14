package com.hanahearing.customer.service.kaphab;

import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfileDto;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import javax.imageio.ImageIO;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.export.JRGraphics2DExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleGraphics2DExporterOutput;
import net.sf.jasperreports.export.SimpleGraphics2DReportConfiguration;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.pdf.JRPdfExporter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

/** K-APHAB 부록 Jasper 합본 PDF·미리보기 PNG·디스크 저장 경로 (도메인 검증·DB는 Service) */
@Component
@Slf4j
public class CustomerKAphabBenefitProfilePdfPipeline {

	private static final String JRXML_EARLY = "reports/early_consult_questionnaire.jrxml";
	private static final String JRXML_PAGE170 = "reports/k_aphab_appendix1_page1.jrxml";
	private static final String JRXML_PAGE171 = "reports/k_aphab_appendix1_page2.jrxml";

	@Value("${file.uploadPath}")
	private String uploadPath;

	public Path pdfDir(Long customerId) {
		return Paths.get(uploadPath, "customer", customerId.toString(), "kaphab", "benefit_profile");
	}

	public Path pdfPath(Long customerId, String fileKey) {
		return pdfDir(customerId).resolve(fileKey + ".pdf");
	}

	/** 기존 키 파일 삭제 후 새 UUID 파일명으로 저장, DB에 넣을 fileKey(확장자 제외) 반환 */
	public String writePdfReplacingOld(Long customerId, CustomerKAphabBenefitProfileDto row, byte[] pdf)
			throws Exception {
		String newKey = UUID.randomUUID().toString().replace("-", "");
		Path dir = pdfDir(customerId);
		Files.createDirectories(dir);

		String oldKey = row.getPdfFileKey();
		if (oldKey != null && !oldKey.isBlank()) {
			Path oldPath = pdfPath(customerId, oldKey);
			try {
				Files.deleteIfExists(oldPath);
			} catch (Exception e) {
				log.warn("기존 K-APHAB benefit PDF 삭제 건너뜀 customerId={} path={}", customerId, oldPath, e);
			}
		}

		Path out = pdfPath(customerId, newKey);
		Files.write(out, pdf);
		return newKey;
	}

	public byte[] renderPdfBytes(CustomerKAphabBenefitProfileDto row, boolean includeEarly) throws Exception {
		try {
			List<JasperPrint> prints = new ArrayList<>();
			if (includeEarly) {
				prints.add(fillSinglePage(JRXML_EARLY, buildEarlyParams(row)));
			}
			prints.add(fillSinglePage(JRXML_PAGE170, buildParams170(row)));
			prints.add(fillSinglePage(JRXML_PAGE171, buildParams171(row)));
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(SimpleExporterInput.getInstance(prints));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));
			exporter.exportReport();
			return baos.toByteArray();
		} catch (JRException e) {
			throw new RuntimeException("K-APHAB benefit Jasper PDF 실패", e);
		}
	}

	public JasperPrint buildMergedJasperPrint(CustomerKAphabBenefitProfileDto row, boolean includeEarly)
			throws Exception {
		List<JasperPrint> parts = new ArrayList<>();
		if (includeEarly) {
			parts.add(fillSinglePage(JRXML_EARLY, buildEarlyParams(row)));
		}
		JasperPrint print170 = fillSinglePage(JRXML_PAGE170, buildParams170(row));
		JasperPrint print171 = fillSinglePage(JRXML_PAGE171, buildParams171(row));
		parts.add(print170);
		parts.add(print171);
		JasperPrint merged = new JasperPrint();
		merged.setName("k_aphab_benefit_profile");
		JasperPrint first = parts.get(0);
		merged.setPageWidth(first.getPageWidth());
		merged.setPageHeight(first.getPageHeight());
		merged.setTopMargin(first.getTopMargin());
		merged.setBottomMargin(first.getBottomMargin());
		merged.setLeftMargin(first.getLeftMargin());
		merged.setRightMargin(first.getRightMargin());
		merged.setOrientation(first.getOrientation());
		for (JasperPrint p : parts) {
			merged.getPages().addAll(p.getPages());
		}
		return merged;
	}

	/** 미리보기용 — 합본 JasperPrint를 페이지별 PNG 바이트로 렌더 */
	public List<byte[]> renderPreviewPngBytes(JasperPrint merged) throws Exception {
		List<byte[]> imageBytesList = new ArrayList<>();
		for (int pageIndex = 0; pageIndex < merged.getPages().size(); pageIndex++) {
			int width = merged.getPageWidth() * 2;
			int height = merged.getPageHeight() * 2;
			BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
			Graphics2D g2 = image.createGraphics();
			g2.setColor(Color.WHITE);
			g2.fillRect(0, 0, width, height);

			JRGraphics2DExporter exporter = new JRGraphics2DExporter();
			SimpleGraphics2DReportConfiguration config = new SimpleGraphics2DReportConfiguration();
			config.setPageIndex(pageIndex);
			config.setZoomRatio(2F);
			exporter.setConfiguration(config);
			exporter.setExporterInput(new SimpleExporterInput(merged));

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
	}

	private static JasperPrint fillSinglePage(String classpathJrxml, Map<String, Object> params) throws Exception {
		try (InputStream jrxml = new ClassPathResource(classpathJrxml).getInputStream()) {
			JasperReport report = JasperCompileManager.compileReport(jrxml);
			return JasperFillManager.fillReport(report, params, new JREmptyDataSource());
		}
	}

	private static Map<String, Object> buildEarlyParams(CustomerKAphabBenefitProfileDto row) {
		Map<String, Object> src =
				CustomerKAphabBenefitProfileEarlyConsultSupport.parseJsonToMap(row.getEarlyConsultJson());
		return CustomerKAphabBenefitProfileEarlyConsultSupport.toJasperStringParams(src);
	}

	private static Map<String, Object> buildParams170(CustomerKAphabBenefitProfileDto r) {
		Map<String, Object> m = new HashMap<>();
		List<String> seq = buildChoiceSequence(r);
		for (int q = 1; q <= 20; q++) {
			int i = (q - 1) * 2;
			m.put("Q" + q + "_WO", nz(seq.get(i)));
			m.put("Q" + q + "_W", nz(seq.get(i + 1)));
		}
		return m;
	}

	private static Map<String, Object> buildParams171(CustomerKAphabBenefitProfileDto r) {
		Map<String, Object> m = new HashMap<>();
		List<String> seq = buildChoiceSequence(r);
		for (int q = 21; q <= 24; q++) {
			int i = (q - 1) * 2;
			m.put("Q" + q + "_WO", nz(seq.get(i)));
			m.put("Q" + q + "_W", nz(seq.get(i + 1)));
		}
		return m;
	}

	private static String nz(String s) {
		return s != null && !s.isBlank() ? s : "";
	}

	/** Wo/W 48칸 순서 — JR 파라미터와 Service 쪽 병합 검증이 동일 소스를 쓰도록 공개(패키지) */
	static List<String> buildChoiceSequence(CustomerKAphabBenefitProfileDto row) {
		List<String> seq = new ArrayList<>(48);
		seq.add(row.getQ1Wo());
		seq.add(row.getQ1W());
		seq.add(row.getQ2Wo());
		seq.add(row.getQ2W());
		seq.add(row.getQ3Wo());
		seq.add(row.getQ3W());
		seq.add(row.getQ4Wo());
		seq.add(row.getQ4W());
		seq.add(row.getQ5Wo());
		seq.add(row.getQ5W());
		seq.add(row.getQ6Wo());
		seq.add(row.getQ6W());
		seq.add(row.getQ7Wo());
		seq.add(row.getQ7W());
		seq.add(row.getQ8Wo());
		seq.add(row.getQ8W());
		seq.add(row.getQ9Wo());
		seq.add(row.getQ9W());
		seq.add(row.getQ10Wo());
		seq.add(row.getQ10W());
		seq.add(row.getQ11Wo());
		seq.add(row.getQ11W());
		seq.add(row.getQ12Wo());
		seq.add(row.getQ12W());
		seq.add(row.getQ13Wo());
		seq.add(row.getQ13W());
		seq.add(row.getQ14Wo());
		seq.add(row.getQ14W());
		seq.add(row.getQ15Wo());
		seq.add(row.getQ15W());
		seq.add(row.getQ16Wo());
		seq.add(row.getQ16W());
		seq.add(row.getQ17Wo());
		seq.add(row.getQ17W());
		seq.add(row.getQ18Wo());
		seq.add(row.getQ18W());
		seq.add(row.getQ19Wo());
		seq.add(row.getQ19W());
		seq.add(row.getQ20Wo());
		seq.add(row.getQ20W());
		seq.add(row.getQ21Wo());
		seq.add(row.getQ21W());
		seq.add(row.getQ22Wo());
		seq.add(row.getQ22W());
		seq.add(row.getQ23Wo());
		seq.add(row.getQ23W());
		seq.add(row.getQ24Wo());
		seq.add(row.getQ24W());
		return seq;
	}
}
