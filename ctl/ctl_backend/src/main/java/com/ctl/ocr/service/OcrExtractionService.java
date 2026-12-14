package com.ctl.ocr.service;

import com.ctl.common.ai.OpenAiClient;
import com.ctl.ocr.support.OcrPromptFactory;
import com.ctl.ocr.support.OcrTemplateContext;
import com.ctl.ocr.support.ShippingDocumentType;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class OcrExtractionService {

    private final OpenAiClient openAiClient;
    private final OcrPromptFactory ocrPromptFactory;

    public String extractJsonFromMarkdown(
            String fileName,
            ShippingDocumentType documentType,
            OcrTemplateContext templateContext,
            String markdownText,
            int pageCount
    ) {
        String secondStagePrompt = ocrPromptFactory.buildFromTranscribedText(
                documentType,
                templateContext,
                markdownText
        );
        secondStagePrompt = ocrPromptFactory.appendMultiPageScanReminder(
                secondStagePrompt,
                documentType,
                pageCount
        );

        log.info(
                "OCR 2차 추출 프롬프트 - fileName: {}, documentType: {}\n{}",
                fileName,
                documentType,
                secondStagePrompt
        );

        return openAiClient.askText(secondStagePrompt);
    }
}
