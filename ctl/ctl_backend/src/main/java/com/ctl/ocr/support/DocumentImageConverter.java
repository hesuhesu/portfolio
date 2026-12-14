package com.ctl.ocr.support;

import com.ctl.common.exception.CommonExceptions;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.geom.AffineTransform;
import java.awt.image.BufferedImage;
import java.awt.image.RescaleOp;
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import javax.imageio.ImageIO;
import lombok.extern.slf4j.Slf4j;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.rendering.ImageType;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.springframework.stereotype.Component;

import static com.ctl.common.exception.enums.ExceptionEnum.FILE_READ_ERROR;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_FORMAT;
import static com.ctl.common.exception.enums.ExceptionEnum.OCR_UNSUPPORTED_FILE_FORMAT;

@Component
@Slf4j
public class DocumentImageConverter {

    /** Vision OCR용 PDF 렌더 DPI. 작은 Material No 가독성을 위해 300 → 400 유지. */
    private static final int OCR_RENDER_DPI = 400;
    private static final double OCR_PADDING_RATIO = 0.06;

    /** 대비는 약하게만 (과도한 선명화는 숫자 윤곽 왜곡·혼동을 키움). */
    private static final float OCR_CONTRAST_SCALE = 1.06f;
    private static final float OCR_CONTRAST_OFFSET = -4f;

    public List<File> convertToImages(File file, String originalFilename) {
        if (originalFilename == null || originalFilename.isBlank()) {
            throw new CommonExceptions(INVALID_FORMAT, " [파일명]");
        }

        String lowerName = originalFilename.toLowerCase();

        try {
            if (lowerName.endsWith(".pdf")) {
                return convertPdfToImages(file);
            }

            if (isImageFile(lowerName)) {
                return List.of(normalizeImageFileForOcr(file, originalFilename));
            }

            throw new CommonExceptions(OCR_UNSUPPORTED_FILE_FORMAT);

        } catch (CommonExceptions e) {
            throw e;
        } catch (Exception e) {
            log.error("파일 이미지 변환 실패 - fileName: {}, cause: {}", originalFilename, e.getMessage(), e);
            throw new CommonExceptions(FILE_READ_ERROR);
        }
    }

    private List<File> convertPdfToImages(File pdfFile) throws IOException {
        List<File> imageFiles = new ArrayList<>();

        try (PDDocument document = Loader.loadPDF(pdfFile)) {
            PDFRenderer renderer = new PDFRenderer(document);
            renderer.setSubsamplingAllowed(false);
            int pageCount = document.getNumberOfPages();

            for (int pageIndex = 0; pageIndex < pageCount; pageIndex++) {
                PDPage page = document.getPage(pageIndex);
                BufferedImage image = renderer.renderImageWithDPI(pageIndex, OCR_RENDER_DPI, ImageType.RGB);
                BufferedImage normalized = normalizeRenderedPageForOcr(
                        image,
                        pageIndex + 1,
                        page.getRotation()
                );

                File tempImageFile = File.createTempFile(
                        "preview_page_" + (pageIndex + 1) + "_",
                        ".png"
                );

                ImageIO.write(normalized, "png", tempImageFile);
                imageFiles.add(tempImageFile);
            }
        }

        return imageFiles;
    }

    private File normalizeImageFileForOcr(File imageFile, String originalFilename) throws IOException {
        BufferedImage image = ImageIO.read(imageFile);
        if (image == null) {
            throw new CommonExceptions(FILE_READ_ERROR);
        }

        // localTemp와 동일 File을 imageFiles에 넣지 않는다 — DocumentContent.close()가 원본을 지울 여지 제거
        BufferedImage normalized = normalizeRenderedPageForOcr(image, 1, 0);
        File tempImageFile = File.createTempFile("ocr_image_", ".png");
        ImageIO.write(normalized, "png", tempImageFile);
        return tempImageFile;
    }

    /**
     * P/L 등 일부 페이지가 90° 돌아가 스캔·저장된 PDF는 Vision OCR에서 표 열(PIECES) 인식이 어렵다.
     * PDFBox가 /Rotate 메타를 반영한 뒤에도 가로가 더 길면 세로 읽기 방향으로 90° 보정한다.
     * 이후 Material No 등 작은 글자용으로 약한 대비·선명화를 적용한다.
     */
    private BufferedImage normalizeRenderedPageForOcr(BufferedImage image, int pageNumber, int pdfRotation) {
        BufferedImage rgb = toRgb(image);
        BufferedImage oriented = rgb;
        if (image.getWidth() > image.getHeight()) {
            log.info(
                    "OCR 이미지 세로 보정 - page: {}, size: {}x{}, pdfRotation: {}",
                    pageNumber,
                    image.getWidth(),
                    image.getHeight(),
                    pdfRotation
            );
            oriented = rotateCounterClockwise(rgb);
        }

        BufferedImage enhanced = enhanceForOcr(oriented);
        return addWhitePadding(enhanced);
    }

    /**
     * 약한 대비만 적용한다. unsharp/강한 선명화는 하이픈·유사 숫자(8/3, 6/8) 오독을
     * 키울 수 있어 사용하지 않는다.
     */
    private BufferedImage enhanceForOcr(BufferedImage source) {
        BufferedImage contrasted = new BufferedImage(source.getWidth(), source.getHeight(), BufferedImage.TYPE_INT_RGB);
        RescaleOp contrastOp = new RescaleOp(OCR_CONTRAST_SCALE, OCR_CONTRAST_OFFSET, null);
        contrastOp.filter(source, contrasted);
        return contrasted;
    }

    private BufferedImage rotateCounterClockwise(BufferedImage source) {
        int width = source.getWidth();
        int height = source.getHeight();

        BufferedImage rotated = new BufferedImage(height, width, BufferedImage.TYPE_INT_RGB);
        Graphics2D graphics = rotated.createGraphics();
        graphics.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BILINEAR);
        graphics.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
        graphics.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        AffineTransform transform = new AffineTransform();
        transform.translate(0, width);
        transform.rotate(-Math.PI / 2);
        graphics.drawImage(source, transform, null);
        graphics.dispose();

        return rotated;
    }

    private BufferedImage toRgb(BufferedImage image) {
        if (image.getType() == BufferedImage.TYPE_INT_RGB) {
            return image;
        }

        BufferedImage rgb = new BufferedImage(image.getWidth(), image.getHeight(), BufferedImage.TYPE_INT_RGB);
        Graphics2D graphics = rgb.createGraphics();
        graphics.drawImage(image, 0, 0, null);
        graphics.dispose();
        return rgb;
    }

    private BufferedImage addWhitePadding(BufferedImage source) {
        int width = source.getWidth();
        int height = source.getHeight();
        int padX = Math.max(16, (int) Math.round(width * OCR_PADDING_RATIO));
        int padY = Math.max(16, (int) Math.round(height * OCR_PADDING_RATIO));

        BufferedImage canvas = new BufferedImage(
                width + (padX * 2),
                height + (padY * 2),
                BufferedImage.TYPE_INT_RGB
        );
        Graphics2D graphics = canvas.createGraphics();
        graphics.setColor(Color.WHITE);
        graphics.fillRect(0, 0, canvas.getWidth(), canvas.getHeight());
        graphics.drawImage(source, padX, padY, null);
        graphics.dispose();
        return canvas;
    }

    private boolean isImageFile(String filename) {
        return filename.endsWith(".png")
                || filename.endsWith(".jpg")
                || filename.endsWith(".jpeg")
                || filename.endsWith(".webp");
    }
}
