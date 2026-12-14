package com.healingsam.angeljournal.user.file.controller;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.file.dto.req.FileModifyReq;
import com.healingsam.angeljournal.user.file.dto.req.FileReq;
import com.healingsam.angeljournal.user.file.dto.req.FileSaveReq;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileTemplate;
import com.healingsam.angeljournal.user.file.service.FileService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/file")
@Tag(name = "파일 API")
public class FileController {

    private final FileService fileService;

    @Operation(summary = "도메인별 파일 목록 조회", description = "도메인별 파일 목록 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<List<FileRes>>> fileList(
        @ParameterObject @Valid FileReq request) {

        List<FileRes> response = fileService.fileList(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "도메인별 파일 다운로드 (단일)")
    @GetMapping("/download/{oid}")
    public ResponseEntity<byte[]> fileDownload(
        @Parameter(description = "BANNER의 경우, 2: 큰배너, 3: 작은배너1, 4: 작은배너2") @PathVariable Integer oid,
        @Schema(description = "파일 도메인 타입(종류 지속 추가될 예정)", example = "DIARY_LOG", allowableValues = {
            "DIARY_LOG", "HEALTH_ROOM_PASS", "MEMBER", "BANNER", "HEALTH_CONSULTATION_CARD",
            "HOSPITAL_TRANSFER"})
        @RequestParam FileDomain fileDomain) {

        return fileService.downloadFile(oid, fileDomain);
    }

    @Operation(summary = "도메인별 파일 업로드", description = "도메인별 파일 업로드")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> fileUpload(@ParameterObject @Valid FileSaveReq request,
        @RequestPart List<MultipartFile> files) {

        fileService.saveFile(request, files);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "도메인별 파일 수정", description = "도메인별 파일 수정")
    @PatchMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> fileUpload(
        @ParameterObject @Valid FileModifyReq request,
        @RequestPart MultipartFile file) {

        fileService.modifyFile(request, file);

        return DefaultRes.buildUpdateMsg();
    }


    @Operation(summary = "도메인별 파일 삭제", description = "도메인별 파일 삭제")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> fileRemove(
        @Parameter(description = "파일 도메인") @RequestParam FileDomain fileDomain,
        @Parameter(description = "파일 oid") @RequestParam Integer oid) {

        fileService.removeFile(fileDomain, oid);

        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "파일 양식(엑셀) 다운로드")
    @GetMapping("/template")
    public void excelDownload(
        @Parameter(description = "양식 파일 종류(지속 추가 예정)") @RequestParam FileTemplate type,
        HttpServletResponse response) throws IOException {

        byte[] file = fileService.downloadTemplate(type);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
    
    @Operation(summary = "공통 양식 다운로드")
    @GetMapping("/common")
    public void commonDownload(
        @RequestParam FileTemplate type,
        HttpServletResponse response
    ) throws IOException {

        byte[] file = fileService.downloadCommon(type);

        String encodedFileName =
            URLEncoder.encode(type.getFileName(), StandardCharsets.UTF_8)
                      .replaceAll("\\+", "%20");

        response.setContentType("application/pdf");
        response.setHeader(
            "Content-Disposition",
            "attachment; filename*=UTF-8''" + encodedFileName
        );
        response.setContentLength(file.length);

        try (ServletOutputStream os = response.getOutputStream()) {
            os.write(file);
            os.flush();
        }
    }


}
