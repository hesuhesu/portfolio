package com.ctl.common.excel;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Set;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.poifs.filesystem.FileMagic;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
@Slf4j
public class ExcelWorkbookReader {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("xlsx", "xls");

    public Workbook open(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new CommonExceptions(ExceptionEnum.BLANK_FILE);
        }

        try {
            return open(file.getOriginalFilename(), file.getBytes());
        } catch (IOException e) {
            throw createReadException(extractExtension(file.getOriginalFilename()), e);
        }
    }

    public Workbook open(String fileName, InputStream inputStream) throws IOException {
        if (inputStream == null) {
            throw new CommonExceptions(ExceptionEnum.BLANK_FILE);
        }
        return open(fileName, inputStream.readAllBytes());
    }

    private Workbook open(String fileName, byte[] content) {
        if (content == null || content.length == 0) {
            throw new CommonExceptions(ExceptionEnum.BLANK_FILE);
        }

        String extension = extractExtension(fileName);
        validateExtension(extension);

        try {
            FileMagic fileMagic = detectFileMagic(content);

            log.debug(
                    "엑셀 파일 분석 - fileName: {}, size: {}, extension: {}, detectedType: {}",
                    fileName,
                    content.length,
                    extension,
                    fileMagic
            );

            if (fileMagic == FileMagic.UNKNOWN) {
                throw createUnsupportedFormatException(extension, content);
            }

            Workbook workbook = WorkbookFactory.create(new ByteArrayInputStream(content));
            ExcelCellSupport.evaluateAllFormulas(workbook);
            return workbook;
        } catch (IOException e) {
            log.warn(
                    "open 에러 - fileName: {}, errorMessage: {}",
                    fileName,
                    e.getMessage()
            );
            throw createReadException(extension, e);
        } catch (CommonExceptions e) {
            throw e;
        }
    }

    public Sheet getFirstSheet(Workbook workbook) {
        if (workbook == null || workbook.getNumberOfSheets() == 0) {
            throw new CommonExceptions(ExceptionEnum.NO_SHEET);
        }
        return workbook.getSheetAt(0);
    }

    private FileMagic detectFileMagic(byte[] content) throws IOException {
        try (ByteArrayInputStream inputStream = new ByteArrayInputStream(content)) {
            return FileMagic.valueOf(inputStream);
        }
    }

    private CommonExceptions createUnsupportedFormatException(String extension, byte[] content) {
        String contentPrefix = peekAsciiPrefix(content, 64);

        if ("xls".equals(extension) && looksLikeMarkup(contentPrefix)) {
            return new CommonExceptions(
                    ExceptionEnum.INVALID_FORMAT,
                    "확장자는 .xls이지만 실제 파일은 Excel 97-2003 바이너리 형식이 아닙니다. "
                            + "HTML/XML로 저장된 파일일 수 있습니다. "
                            + "Excel에서 [다른 이름으로 저장] → [Excel 통합 문서(.xlsx)] 또는 "
                            + "[Excel 97-2003 통합 문서(.xls)]로 다시 저장 후 업로드해 주세요."
            );
        }

        return new CommonExceptions(
                ExceptionEnum.INVALID_FORMAT,
                "지원하지 않는 엑셀 파일 형식입니다. .xlsx 또는 Excel 97-2003 바이너리 .xls 파일만 업로드할 수 있습니다."
        );
    }

    private CommonExceptions createReadException(String extension, IOException cause) {
        if ("xls".equals(extension)) {
            return new CommonExceptions(
                    ExceptionEnum.FILE_READ_ERROR,
                    "Excel 97-2003(.xls) 파일을 읽지 못했습니다. "
                            + "파일이 손상되었거나 Excel 97-2003 바이너리 형식이 아닐 수 있습니다. "
                            + ".xlsx로 저장 후 다시 업로드해 주세요."
            );
        }
        return new CommonExceptions(ExceptionEnum.FILE_READ_ERROR);
    }

    private boolean looksLikeMarkup(String contentPrefix) {
        String normalized = contentPrefix.stripLeading().toLowerCase(Locale.ROOT);
        return normalized.startsWith("<!doctype")
                || normalized.startsWith("<html")
                || normalized.startsWith("<table")
                || normalized.startsWith("<?xml");
    }

    private String peekAsciiPrefix(byte[] content, int maxLength) {
        int length = Math.min(content.length, maxLength);
        return new String(content, 0, length, StandardCharsets.US_ASCII);
    }

    private void validateExtension(String extension) {
        if (extension == null || extension.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.FILE_EXTENSION_NOT_ALLOW);
        }
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new CommonExceptions(ExceptionEnum.FILE_EXTENSION_NOT_ALLOW);
        }
    }

    private String extractExtension(String originalFilename) {
        if (originalFilename == null || !originalFilename.contains(".")) {
            return null;
        }
        return originalFilename.substring(originalFilename.lastIndexOf('.') + 1)
                .toLowerCase(Locale.ROOT);
    }
}