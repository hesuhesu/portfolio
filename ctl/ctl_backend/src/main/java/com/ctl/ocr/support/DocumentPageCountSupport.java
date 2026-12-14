package com.ctl.ocr.support;

import java.io.File;
import java.io.IOException;
import java.nio.file.Path;
import java.util.Locale;
import lombok.extern.slf4j.Slf4j;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class DocumentPageCountSupport {

    public Integer resolvePageCount(Path storedPath, String originalFilename) {
        if (originalFilename == null || originalFilename.isBlank()) {
            return null;
        }

        String lowerName = originalFilename.toLowerCase(Locale.ROOT);

        if (lowerName.endsWith(".pdf")) {
            return resolvePdfPageCount(storedPath.toFile());
        }

        if (isImageFile(lowerName)) {
            return 1;
        }

        return null;
    }

    private Integer resolvePdfPageCount(File pdfFile) {
        try (PDDocument document = Loader.loadPDF(pdfFile)) {
            return document.getNumberOfPages();
        } catch (IOException e) {
            log.warn("PDF 쪽수 계산 실패 - fileName: {}, errorMessage: {}", pdfFile.getName(), e.getMessage());
            return null;
        }
    }

    private boolean isImageFile(String lowerName) {
        return lowerName.endsWith(".png")
                || lowerName.endsWith(".jpg")
                || lowerName.endsWith(".jpeg")
                || lowerName.endsWith(".webp");
    }
}
