package com.hanahearing.call.history.controller;

import com.hanahearing.call.history.dto.CallCardData;
import com.hanahearing.call.history.dto.req.*;
import com.hanahearing.call.history.dto.res.CallHistoryAddRes;
import com.hanahearing.call.history.dto.res.CallHistoryModifyRes;
import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.call.history.service.CallHistoryService;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.exception.CommonException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/call-history")
@Tag(name = "통화 기록")
public class CallHistoryController {

    private final CallHistoryService callHistoryService;

    @Operation(summary = "특정 전화번호 정보 목록 조회")
    @GetMapping("/number-list")
    public ResponseEntity<List<CallHistoryPhoneNumberListRes>> phoneNumberList(
        @Parameter(description = "전화번호 (- 제외)")
        @RequestParam String phoneNumber,
        @RequestParam Integer franchiseId) {

        List<CallHistoryPhoneNumberListRes> result = callHistoryService.getPhoneNumberList(
            phoneNumber, franchiseId);

        return DefaultRes.build(result);
    }

    @Operation(summary = "통화 기록 신규 등록/수정")
    @PostMapping
    public ResponseEntity<List<CallHistoryAddRes>> callHistoryAdd(
        @Valid @RequestBody CallHistoryAddReqWrap request) {

        List<CallHistoryAddRes> response = new ArrayList<>();
        for (CallHistoryAddReq req : request.getList()) {
            try {
                CallHistoryAddRes result = callHistoryService.setCallHistory(req);
                response.add(result);
            } catch (CommonException e) {
                // merge 오염 방지: callStatus·franchiseTxt를 비우지 않음
                response.add(
                    CallHistoryAddRes.builder()
                        .status(0)
                        .phoneNumber(req.getPhoneNumber())
                        .eventId(req.getEventId())
                        .callStatus(req.getCallStatus())
                        .franchiseTxt("")
                        .build());
            }
        }

        return DefaultRes.build(response);
    }

    @Operation(summary = "통화기록 - 고객전화 연결", description = "고객 전화번호를 등록하거나 선택 시 해당 정보를 기존 통화 기록과 연결합니다.")
    @PatchMapping("/{callHistoryId}/phone-number")
    public ResponseEntity<?> callHistoryConnect(@PathVariable Integer callHistoryId,
        @Valid @RequestBody CallHistoryConnectionReq request) {

        callHistoryService.connectCallHistory(callHistoryId, request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "통화 기록 상태 수정")
    @PatchMapping
    public ResponseEntity<List<CallHistoryModifyRes>> callHistoryModify(
        @Valid @RequestBody CallHistoryModifyReqWrap request) {

        List<CallHistoryModifyRes> response = callHistoryService.modifyCallHistory(
            request.getList());

        return DefaultRes.build(response);
    }

    @Operation(summary = "통화 기록 삭제")
    @DeleteMapping("/{callHistoryId}")
    public ResponseEntity<?> callHistoryRemove(@PathVariable Integer callHistoryId,
        @Parameter(description = "통화 이벤트 ID")
        @RequestParam String eventId) {

        callHistoryService.removeCallHistory(callHistoryId, eventId);

        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "통화 기록 일정관리 우측")
    @GetMapping("/card")
    public ResponseEntity<List<CallCardData>> callHistoryCard(@ParameterObject GetCallHistoryCalendarReq req) {
        var response = callHistoryService.getCallHistoryForCardRight(req);
        return DefaultRes.build(response);
    }

    @Operation(summary = "통화 기록 메모 수정")
    @PatchMapping("/{id}/memo")
    public ResponseEntity<?> patchMemo(@PathVariable Long id,
                                       @RequestBody PatchMemo req) {
        req.setId(id);
        callHistoryService.patchMemo(req);
        return DefaultRes.build();
    }
}
