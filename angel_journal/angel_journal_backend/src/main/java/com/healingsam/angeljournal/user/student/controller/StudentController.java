package com.healingsam.angeljournal.user.student.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogExcelReq;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.file.enums.FileTemplate;
import com.healingsam.angeljournal.user.student.dto.req.StudentExcelReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentHealthModifyReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentListReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentModifyReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentOidReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentSaveReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentSaveReqWrapper;
import com.healingsam.angeljournal.user.student.dto.req.StudentTransferReq;
import com.healingsam.angeljournal.user.student.dto.res.RemoveCheckRes;
import com.healingsam.angeljournal.user.student.dto.res.StudentCountRes;
import com.healingsam.angeljournal.user.student.dto.res.StudentBatchSaveRes;
import com.healingsam.angeljournal.user.student.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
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
@RequestMapping("/api/student")
@Tag(name = "학생 API")
public class StudentController {

    private final StudentService studentService;

    @Operation(summary = "학생 목록 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<List<Student>>> studentList(
        @ParameterObject @Valid StudentListReq request,
        @ParameterObject @Valid PaginationReq paginationReq) {

        paginationReq.setOffset();

        request.setLimit(paginationReq.getLimit());
        request.setOffset(paginationReq.getOffset());

        List<Student> response = studentService.findStudentList(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학생 인원 수 정보 조회")
    @GetMapping("/count")
    public ResponseEntity<ApiResponse<List<StudentCountRes>>> studentListCount(
        @ParameterObject @Valid StudentListReq request) {

        List<StudentCountRes> response = studentService.findStudentListCount(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학생 등록")
    @PostMapping
    public ResponseEntity<ApiResponse<StudentBatchSaveRes>> studentSave(
        @RequestBody @Valid StudentSaveReqWrapper request) {

        StudentBatchSaveRes response = studentService.saveStudent2(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "테이블 내용 엑셀 다운로드")
    @GetMapping("/excel")
    public void studentExcel(@ParameterObject @Valid StudentListReq request,
        HttpServletResponse response) throws IOException {

        byte[] file = studentService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_학생_등록_및_현황.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "학생 등록 엑셀 업로드 (엑셀 내용만 반환)")
    @PostMapping(value = "/excel", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<List<Student>>> studentAddAsExcel(
        @ParameterObject @ModelAttribute @Valid StudentExcelReq request,
        @Parameter(description = "단일 파일 업로드(일반학생 전체, 요보호, 특수반의 경우) 시 파일") @RequestPart(required = false) MultipartFile file,

        @Parameter(description = "여러 파일 업로드(일반학생 학년별의 경우) 시 파일") @RequestPart(required = false) List<MultipartFile> fileList,

        @Parameter(description = "학년별 업로드 시, 학년 목록 (fileList 필드의 파일 순서와 일치하도록)") @RequestParam(required = false) List<String> gradeList)
        throws IOException {

        request.setFile(file);
        request.setFileList(fileList);
        request.setGradeList(gradeList);

        List<Student> response = studentService.addStudentAsFile(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학생 정보 수정")
    @PatchMapping
    public ResponseEntity<ApiResponse<Void>> studentModify(
        @RequestBody @Valid List<@Valid StudentModifyReq> request) {

        studentService.modifyStudent(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "학생 전출/취소")
    @PatchMapping("/transfer")
    public ResponseEntity<ApiResponse<List<Student>>> studentTransfer(
        @RequestBody @Valid List<@Valid StudentTransferReq> request) {

        List<Student> response = studentService.modifyTransfer(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학생 건강상태/주의사항 수정")
    @PatchMapping("/{oid}/health")
    public ResponseEntity<ApiResponse<Void>> studentHealthModify(@PathVariable Integer oid,
        @RequestBody @Valid StudentHealthModifyReq request) {

        request.setStudentOid(oid);

        studentService.modifyHealth(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "학생 삭제 체크")
    @PostMapping("/remove-check")
    public ResponseEntity<ApiResponse<RemoveCheckRes>> studentRemoveCheck(
        @RequestBody StudentOidReq request) {

        RemoveCheckRes response = studentService.removeCheck(request.getStudentOid());

        return DefaultRes.build(response);
    }

    @Operation(summary = "학생 삭제")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> studentDelete(@RequestBody StudentOidReq request) {

        studentService.removeStudent(request.getStudentOid());

        return DefaultRes.buildDeleteMsg();
    }
}
