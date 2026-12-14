package com.hanahearing.filemanagement.Service;

import com.hanahearing.domain.CommonFiles;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.filemanagement.mapper.CommonFileMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.nio.file.Paths;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommonFileService {

	@Value("${file.uploadPath}")
	private String uploadPath;

	/** 모바일 EMA 음성(mo_ema_file) — 운영은 /data/hanahearing-mo 에 저장 */
	@Value("${file.mobileUploadPath:${file.uploadPath}}")
	private String mobileUploadPath;

	private final CommonFileMapper commonFileMapper;
	private final CommonFileManager commonFileManager;

	public ResponseEntity<Resource> serveFile(String domain, String key, int page) throws Exception {
		// 직영점(hh) 대표 인감: insurance_accessory/ceo_stamp → classpath reports/ceo_stamp.png
		if (("insurance_accessory".equals(domain) || "insurance_device".equals(domain)) && "ceo_stamp".equals(key)) {
			Resource resource = new ClassPathResource("reports/ceo_stamp.png");
			if (!resource.exists()) {
				return ResponseEntity.notFound().build();
			}
			return ResponseEntity.ok()
				.contentType(MediaType.parseMediaType("image/png"))
				.body(resource);
		}

		CommonFiles commonFiles = commonFileMapper.getCommonFiles(domain + "_file", key);

        if(commonFiles == null)
            return ResponseEntity.notFound().build();

		// PDF 파일이고 페이지가 지정된 경우 페이지별 처리
		if (isPdfFile(commonFiles.getFileOrgName()) && page > 0) {
			Resource pdfPageResource = extractPdfPage(commonFiles, domain, key, page);

			ContentDisposition contentDisposition = ContentDisposition.builder("inline")
					.filename(commonFiles.getFileOrgName(), StandardCharsets.UTF_8)
					.build();

			return ResponseEntity.ok()
					.contentType(MediaType.parseMediaType("application/pdf"))
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition.toString())
					.body(pdfPageResource);
		}

		// 일반 파일 또는 PDF 전체 파일 처리
		Resource resource = getResource(commonFiles, domain, key);

		if (!resource.exists() || !resource.isReadable()) {
			log.warn("파일을 찾을 수 없음: domain={}, key={}", domain, key);
			return ResponseEntity.notFound().build();
		}

		ContentDisposition contentDisposition = ContentDisposition.builder("inline")
				.filename(commonFiles.getFileOrgName(), StandardCharsets.UTF_8)
				.build();

		return ResponseEntity.ok()
				.contentType(MediaType.parseMediaType(determineContentType(commonFiles.getFileOrgName())))
				.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition.toString())
				.body(resource);
	}

	public Resource getResource(String domain, String key) throws Exception {
		CommonFiles commonFiles = commonFileMapper.getCommonFiles(domain + "_file", key);
		return loadFileResource(commonFiles, domain, key);
	}

	private Resource getResource(CommonFiles commonFiles, String domain, String key)
			throws Exception {
		return loadFileResource(commonFiles, domain, key);
	}

	private Resource loadFileResource(CommonFiles commonFiles, String domain, String key)
			throws Exception {
		String absolutePath = buildAbsoluteFilePath(commonFiles, domain, key);
		log.info("파일 서빙 경로: domain={}, key={}, path={}", domain, key, absolutePath);

		Path filePath = Paths.get(absolutePath);
		Resource resource = new UrlResource(filePath.toUri());
		if (!resource.exists() || !resource.isReadable()) {
			log.warn("파일을 찾을 수 없음: domain={}, key={}, path={}", domain, key, absolutePath);
		}
		return resource;
	}

	private String buildAbsoluteFilePath(CommonFiles commonFiles, String domain, String key) {
		return resolveUploadPath(domain)
				+ commonFiles.getFileUrl()
				+ key
				+ "."
				+ commonFileManager.getFileExtension(commonFiles.getFileOrgName());
	}

	private String resolveUploadPath(String domain) {
		if ("mo_ema".equals(domain)) {
			return mobileUploadPath;
		}
		return uploadPath;
	}

	/**
	 * PDF 파일에서 특정 페이지를 추출하여 새로운 PDF로 반환
	 */
	private Resource extractPdfPage(CommonFiles commonFiles, String domain, String key, int page) throws IOException {
		log.info("PDF 페이지 추출 시작 - domain: {}, key: {}, page: {}", domain, key, page);

		String filePath = buildAbsoluteFilePath(commonFiles, domain, key);

		Path pdfPath = Paths.get(filePath);

		try (PDDocument document = PDDocument.load(pdfPath.toFile())) {
			int totalPages = document.getNumberOfPages();
			log.info("PDF 총 페이지 수: {}, 요청 페이지: {}", totalPages, page);

			// 요청된 페이지가 총 페이지 수를 넘으면 마지막 페이지로 설정
			int targetPage = page;
			if (page > totalPages) {
				targetPage = totalPages;
				log.info("요청 페이지가 총 페이지 수를 초과하여 마지막 페이지({})로 설정", targetPage);
			}

			// 새 PDF 문서 생성하여 해당 페이지만 복사
			try (PDDocument newDocument = new PDDocument()) {
				// 페이지는 0부터 시작하므로 targetPage - 1
				newDocument.addPage(document.getPage(targetPage - 1));

				// 메모리로 PDF 출력
				ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
				newDocument.save(outputStream);

				log.info("PDF 페이지 추출 완료 - 페이지: {}, 크기: {} bytes", targetPage, outputStream.size());

				return new ByteArrayResource(outputStream.toByteArray());
			}
		} catch (IOException e) {
			log.error("PDF 페이지 추출 중 오류 발생 - domain: {}, key: {}, page: {}, error: {}",
					  domain, key, page, e.getMessage(), e);
			throw e;
		}
	}

	/**
	 * 파일명이 PDF 확장자로 끝나는지 확인
	 */
	private boolean isPdfFile(String filename) {
		if (filename == null || filename.trim().isEmpty()) {
			return false;
		}
		return filename.toLowerCase().endsWith(".pdf");
	}

	private String determineContentType(String filename) {
		String extension = "";
		int i = filename.lastIndexOf('.');
		if (i > 0) {
			extension = filename.substring(i + 1).toLowerCase();
		}

		return switch (extension) {
			case "pdf" -> "application/pdf";
			case "jpg", "jpeg" -> "image/jpeg";
			case "png" -> "image/png";
			case "gif" -> "image/gif";
			case "txt" -> "text/plain";
			case "html", "htm" -> "text/html";
			case "doc", "docx" -> "application/msword";
			case "xls", "xlsx" -> "application/vnd.ms-excel";
			case "ppt", "pptx" -> "application/vnd.ms-powerpoint";
			case "json" -> "application/json";
			case "svg" -> "image/svg+xml";
			case "m4a" -> "audio/mp4";
			case "mp3" -> "audio/mpeg";
			case "wav" -> "audio/wav";
			case "aac" -> "audio/aac";
			case "ogg" -> "audio/ogg";
			case "webm" -> "audio/webm";
			default -> "application/octet-stream";
		};
	}
}
