package com.ctl.ocr.support;

import com.ctl.common.exception.CommonExceptions;
import java.util.Locale;
import org.springframework.stereotype.Component;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_FORMAT;

@Component
public class ShippingDocumentFileNameSupport {

    public ShippingDocumentType resolveType(String originalFilename) {
        if (originalFilename == null || originalFilename.isBlank()) {
            throw new CommonExceptions(INVALID_FORMAT, " [파일명]");
        }

        String nameWithoutExtension = stripExtension(originalFilename).toUpperCase(Locale.ROOT);

        if (nameWithoutExtension.endsWith("_BL")) {
            return ShippingDocumentType.BL;
        }
        if (nameWithoutExtension.endsWith("_INV")) {
            return ShippingDocumentType.INV;
        }
        if (nameWithoutExtension.endsWith("_IP")) {
            return ShippingDocumentType.IP;
        }
        if (nameWithoutExtension.endsWith("_PL")) {
            return ShippingDocumentType.PL;
        }

        throw new CommonExceptions(INVALID_FORMAT, " [파일명은 _BL, _INV, _IP, _PL 접미사가 필요합니다]");
    }

    private String stripExtension(String filename) {
        int dotIndex = filename.lastIndexOf('.');
        if (dotIndex <= 0) {
            return filename;
        }
        return filename.substring(0, dotIndex);
    }
}
