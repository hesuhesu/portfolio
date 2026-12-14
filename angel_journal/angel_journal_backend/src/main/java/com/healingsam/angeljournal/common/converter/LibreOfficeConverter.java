package com.healingsam.angeljournal.common.converter;

import com.healingsam.angeljournal.user.exception.CommonException;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import lombok.RequiredArgsConstructor;
import org.jodconverter.core.DocumentConverter;
import org.jodconverter.core.office.OfficeException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class LibreOfficeConverter {

    private final DocumentConverter converter;

    public byte[] convertToPdf(byte[] bytes, String filename) {
        try {
            File in = File.createTempFile("in-", filename);
            File out = new File(in.getParent(), "out.pdf");

            Files.write(in.toPath(), bytes);
            converter.convert(in).to(out).execute();
            return Files.readAllBytes(out.toPath());
        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException("파일 변환에 실패하였습니다", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
