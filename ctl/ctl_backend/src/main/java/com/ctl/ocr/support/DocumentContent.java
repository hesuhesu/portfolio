package com.ctl.ocr.support;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.List;
import lombok.Getter;

/**
 * OCR용으로 변환된 페이지 이미지(로컬 temp PNG 등).
 * {@link #close()} 시 DocumentImageConverter가 만든 preview_page_* / ocr_image_* 를 삭제한다.
 */
@Getter
public class DocumentContent implements AutoCloseable {

    private final List<File> imageFiles;

    public DocumentContent(List<File> imageFiles) {
        this.imageFiles = imageFiles;
    }

    public boolean hasImages() {
        return imageFiles != null && !imageFiles.isEmpty();
    }

    @Override
    public void close() {
        if (imageFiles == null) {
            return;
        }
        for (File imageFile : imageFiles) {
            deleteQuietly(imageFile);
        }
    }

    private void deleteQuietly(File file) {
        if (file == null) {
            return;
        }
        try {
            Files.deleteIfExists(file.toPath());
        } catch (IOException ignored) {
            // 임시 파일 삭제 실패는 OCR 결과에 영향 없음
        }
    }
}
