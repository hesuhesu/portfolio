package com.ctl.ocr.service;

import com.ctl.common.ai.OpenAiClient;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.ocr.support.OcrPromptFactory;
import com.ctl.ocr.support.ShippingDocumentType;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.OCR_UNSUPPORTED_FILE_FORMAT;

@Service
@RequiredArgsConstructor
@Slf4j
public class OcrMarkdownService {

    private final OpenAiClient openAiClient;
    private final OcrPromptFactory ocrPromptFactory;

    /**
     * 이미 OpenAI에 업로드된 vision file id로 1차 전사를 수행한다.
     * file id 삭제 책임은 호출부에 있다.
     */
    public String transcribeToMarkdown(
            String fileName,
            ShippingDocumentType documentType,
            List<String> imageFileIds
    ) {
        if (CollectionUtils.isEmpty(imageFileIds)) {
            throw new CommonExceptions(OCR_UNSUPPORTED_FILE_FORMAT);
        }

        String transcriptionPrompt = ocrPromptFactory.buildTranscriptionPrompt(documentType);
        log.info(
                "OCR 1차 전사 프롬프트 - fileName: {}, documentType: {}\n{}",
                fileName,
                documentType,
                transcriptionPrompt
        );

        String transcriptionText = openAiClient.askWithImages(transcriptionPrompt, imageFileIds);
        log.info(
                "OCR 1차 전사 응답 - fileName: {}, documentType: {}, textLength: {}\n{}",
                fileName,
                documentType,
                transcriptionText != null ? transcriptionText.length() : 0,
                transcriptionText
        );

        return transcriptionText;
    }
}
