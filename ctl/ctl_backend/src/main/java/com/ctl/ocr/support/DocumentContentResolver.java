package com.ctl.ocr.support;

import com.ctl.common.exception.CommonExceptions;
import java.io.File;
import java.nio.file.Path;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_FORMAT;

@Component
@RequiredArgsConstructor
public class DocumentContentResolver {

    private final DocumentImageConverter documentImageConverter;

    /**
     * 업로드로 만든 로컬 temp 파일을 OCR용 이미지(페이지별 PNG 등)로 변환한다.
     */
    public DocumentContent resolveLocalTempFile(Path localTempPath, String originalFilename) {
        if (originalFilename == null) {
            throw new CommonExceptions(INVALID_FORMAT, " [파일명]");
        }

        File localTempFile = localTempPath.toFile();
        List<File> imageFiles = documentImageConverter.convertToImages(localTempFile, originalFilename);
        return new DocumentContent(imageFiles);
    }
}
