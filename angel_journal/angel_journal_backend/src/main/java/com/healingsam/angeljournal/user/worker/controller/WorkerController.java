package com.healingsam.angeljournal.user.worker.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.user.domain.Worker;
import com.healingsam.angeljournal.user.student.dto.req.StudentOidReq;
import com.healingsam.angeljournal.user.student.dto.res.RemoveCheckRes;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerExcelReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerHealthModifyReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerListReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerListReqWrapper;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerModifyReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerOidReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerSaveReq;
import com.healingsam.angeljournal.user.worker.dto.res.WorkerSaveRes;
import com.healingsam.angeljournal.user.worker.service.WorkerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/worker")
@Tag(name = "교직원 API")
public class WorkerController {

    private final WorkerService workerService;

    @Operation(summary = "교직원 목록 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<List<Worker>>> workerList(
        @ParameterObject @Valid WorkerListReq request,
        @ParameterObject @Valid PaginationReq paginationReq) {

        paginationReq.setOffset();

        request.setLimit(paginationReq.getLimit());
        request.setOffset(paginationReq.getOffset());

        List<Worker> response = workerService.findWorkerList(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "교직원 인원 수")
    @GetMapping("/count")
    public ResponseEntity<ApiResponse<Integer>> workerList(
        @ParameterObject @Valid WorkerListReq request) {

        int response = workerService.findWorkerListCount(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "교직원 등록")
    @PostMapping
    public ResponseEntity<ApiResponse<List<WorkerSaveRes>>> workerSave(
        @RequestBody @Valid WorkerListReqWrapper req) {

        List<WorkerSaveRes> response = workerService.saveWorker(req.getList());

        return DefaultRes.build(response);
    }

    @Operation(summary = "교직원 단건 등록")
    @PostMapping(value = "/only")
    public ResponseEntity<ApiResponse<List<WorkerSaveRes>>> workerSaveOnly(
        @RequestBody @Valid WorkerSaveReq req) {

        List<WorkerSaveRes> response = workerService.saveWorkerOnly(req);

        return DefaultRes.build(response);
    }

    @Operation(summary = "교직원 건강상태/주의사항 수정")
    @PatchMapping("/{oid}/health")
    public ResponseEntity<ApiResponse<Void>> workerHealthModify(@PathVariable Integer oid,
        @RequestBody @Valid WorkerHealthModifyReq request) {

        request.setWorkerOid(oid);

        workerService.modifyHealth(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "엑셀로 교직원 추가")
    @PostMapping(value = "/excel", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<List<Worker>>> workerAddAsExcel(
        @ParameterObject @ModelAttribute @Valid WorkerExcelReq request,
        @Parameter(description = "엑셀 파일") @RequestPart MultipartFile file) {

        request.setFile(file);

        List<Worker> response = workerService.addWorkerAsFile(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "테이블 내용 엑셀 다운로드")
    @GetMapping("/excel")
    public void studentExcel(@ParameterObject @Valid WorkerListReq request,
        HttpServletResponse response) throws IOException {

        byte[] file = workerService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_교직원_목록.xlsx", "UTF-8").replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "교직원 정보 수정")
    @PatchMapping
    public ResponseEntity<ApiResponse<List<Worker>>> workerModify(
        @RequestBody @Valid List<@Valid WorkerModifyReq> request) {

        List<Worker> response = workerService.modifyWorker(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "교직원 삭제 체크")
    @PostMapping("/remove-check")
    public ResponseEntity<ApiResponse<RemoveCheckRes>> studentRemoveCheck(
        @RequestBody WorkerOidReq request) {

        RemoveCheckRes response = workerService.removeCheck(request.getWorkerOid());

        return DefaultRes.build(response);
    }

    @Operation(summary = "교직원 삭제")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> workerDelete(
        @RequestParam List<Integer> workerOid) {

        workerService.removeWorker(workerOid);

        return DefaultRes.buildDeleteMsg();
    }
}
