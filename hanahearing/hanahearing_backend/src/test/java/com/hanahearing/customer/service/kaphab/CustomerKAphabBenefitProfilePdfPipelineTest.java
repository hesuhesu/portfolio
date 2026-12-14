package com.hanahearing.customer.service.kaphab;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfileDto;
import java.nio.file.Files;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.test.util.ReflectionTestUtils;

/** Jasper 합본·디스크 쓰기 경로 — JRXML 클래스패스·페이지 수·PDF 시그니처 회귀 */
class CustomerKAphabBenefitProfilePdfPipelineTest {

	private static CustomerKAphabBenefitProfilePdfPipeline pipelineWithUploadRoot(String uploadRoot) {
		var pipeline = new CustomerKAphabBenefitProfilePdfPipeline();
		ReflectionTestUtils.setField(pipeline, "uploadPath", uploadRoot);
		return pipeline;
	}

	private static CustomerKAphabBenefitProfileDto minimalRow() {
		return CustomerKAphabBenefitProfileDto.builder()
				.customerId(1L)
				.recordDate(LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE))
				.earlyConsultJson("{}")
				.build();
	}

	@Test
	void renderPdfBytes_includeEarly_producesPdfHeader() throws Exception {
		byte[] pdf = pipelineWithUploadRoot(System.getProperty("java.io.tmpdir")).renderPdfBytes(minimalRow(), true);
		assertThat(pdf.length).isGreaterThan(500);
		assertThat(new String(pdf, 0, Math.min(5, pdf.length))).startsWith("%PDF");
	}

	@Test
	void renderPdfBytes_excludeEarly_stillPdf() throws Exception {
		byte[] pdf = pipelineWithUploadRoot(System.getProperty("java.io.tmpdir")).renderPdfBytes(minimalRow(), false);
		assertThat(pdf.length).isGreaterThan(500);
		assertThat(new String(pdf, 0, Math.min(5, pdf.length))).startsWith("%PDF");
	}

	@Test
	void mergedPageCount_threeWhenEarly_twoWhenKaphabOnly() throws Exception {
		var pipeline = pipelineWithUploadRoot(System.getProperty("java.io.tmpdir"));
		CustomerKAphabBenefitProfileDto row = minimalRow();
		assertThat(pipeline.buildMergedJasperPrint(row, true).getPages().size()).isEqualTo(3);
		assertThat(pipeline.buildMergedJasperPrint(row, false).getPages().size()).isEqualTo(2);
	}

	@Test
	void writePdfReplacingOld_writesUnderExpectedPath(@TempDir java.nio.file.Path tmp) throws Exception {
		var pipeline = pipelineWithUploadRoot(tmp.toString());
		CustomerKAphabBenefitProfileDto row =
				CustomerKAphabBenefitProfileDto.builder()
						.customerId(42L)
						.pdfFileKey(null)
						.recordDate("20260101")
						.earlyConsultJson("{}")
						.build();
		byte[] payload = new byte[] {0x25, 0x50, 0x44, 0x46}; // minimal not real PDF but file bytes
		String key = pipeline.writePdfReplacingOld(42L, row, payload);
		assertThat(key).isNotBlank();
		assertThat(Files.readAllBytes(pipeline.pdfPath(42L, key))).isEqualTo(payload);
	}
}
