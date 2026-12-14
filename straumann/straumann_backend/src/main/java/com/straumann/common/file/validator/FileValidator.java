package com.straumann.common.file.validator;

import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.util.FileUtil;
import com.straumann.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.Row;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Set;

import static com.straumann.common.exception.enums.ExceptionEnum.BLANK_FILE;
import static com.straumann.common.exception.enums.ExceptionEnum.FILE_EXTENSION_NOT_ALLOW;

@Component
@RequiredArgsConstructor
@Slf4j
public class FileValidator {
    public void validateExcelFile (MultipartFile file, LoginRes user) {
        if (file == null || file.isEmpty()) {
            log.error("readAndUpdate 에러 - 에러메시지 : {}, 시간 : {}, user : {}", "파일이 비어있습니다.", LocalDateTime.now(), user);
            throw new CommonExceptions(BLANK_FILE);
        }

        String name = Optional.ofNullable(file.getOriginalFilename()).orElse("");
        if (!name.endsWith(".xlsx") && !name.endsWith(".XLS") && !name.endsWith(".csv") && !name.endsWith(".XLSX")) {
            log.error("readAndUpdate 에러 - 에러메시지 : {}, 시간 : {}, user : {}", ".xlsx, .XLS, .csv 파일만 지원합니다.", LocalDateTime.now(), user);
            throw new CommonExceptions(FILE_EXTENSION_NOT_ALLOW);
        }
    }

    public boolean isRowEmpty(Row row) {
        for (int c = row.getFirstCellNum(); c < row.getLastCellNum(); c++) {
            Cell cell = row.getCell(c);
            if (cell != null && cell.getCellType() != CellType.BLANK) {
                if (cell.getCellType() != CellType.STRING || !cell.getStringCellValue().isBlank()) return false;
            }
        }
        return true;
    }

    public void validateFile(MultipartFile file, Set<String> ALLOWED_EXTENSIONS, Set<String> ALLOWED_CONTENT_TYPES) throws IllegalArgumentException{
        String fileName = file.getOriginalFilename();

        if (fileName == null || fileName.isBlank()) {
            throw new IllegalArgumentException("파일명이 올바르지 않습니다.");
        }

        validateExtension(fileName, ALLOWED_EXTENSIONS);

        validateContentType(file, ALLOWED_CONTENT_TYPES);
    }

    private void validateExtension(String fileName, Set<String> ALLOWED_EXTENSIONS) throws IllegalArgumentException{
        String ext = FileUtil.getExtension(fileName).toLowerCase();

        if (!ALLOWED_EXTENSIONS.contains(ext)) {
            throw new IllegalArgumentException("허용되지 않은 파일 형식입니다.");
        }
    }

    private void validateContentType(MultipartFile file, Set<String> ALLOWED_CONTENT_TYPES) throws IllegalArgumentException{
        String contentType = file.getContentType();

        if (contentType == null || !ALLOWED_CONTENT_TYPES.contains(contentType)) {
            throw new IllegalArgumentException("허용되지 않은 파일 타입입니다.");
        }
    }
}
