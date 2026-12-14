package com.hanahearing.statement.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.statement.dto.TransactionStatementMonthData;
import com.hanahearing.statement.dto.req.FindTransactionStatementReq;
import com.hanahearing.statement.dto.res.FindTransactionStatementRes;
import com.hanahearing.statement.service.StatementService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import net.sf.jasperreports.engine.JRException;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/statement")
@Tag(name = "거래명세서 컨트롤러", description = "")
public class StatementController {

    private final StatementService statementService;

    // 주문 목록 조회
//    @PostMapping("/test/{ordersId}")
//    @Operation(summary = "거래명세서 생성 테스트용", description = "")
//    public ResponseEntity<?> testStatement(@AuthenticationPrincipal User user, @PathVariable(value = "ordersId") Long ordersId) {
//        statementService.test1(ordersId);
//        return DefaultRes.buildCreateMsg();
//    }

    @PostMapping("/list")
    @Operation(summary = "거래명세서 목록 조회", description = "")
    public ResponseEntity<FindTransactionStatementRes> findStatement(@AuthenticationPrincipal User user, @RequestBody @Valid FindTransactionStatementReq req) {
        return DefaultRes.build(statementService.findTransactionStatement(req));
    }

    @GetMapping("/{transactionStatementHeaderId}")
    @Operation(summary = "거래명세서 상세 조회", description = "")
    public ResponseEntity<TransactionStatementMonthData> getStatement(@AuthenticationPrincipal User user, @PathVariable(value = "transactionStatementHeaderId") Integer transactionStatementHeaderId){
        return DefaultRes.build(statementService.getTransactionStatementData(transactionStatementHeaderId));
    }

    @GetMapping("/{transactionStatementHeaderId}/preview")
    @Operation(summary = "거래명세서 상세 조회(상세보기(미리보기))", description = "")
    public ResponseEntity<List<byte[]>> previewTransactionStatement(@AuthenticationPrincipal User user,
        @PathVariable(value = "transactionStatementHeaderId") Integer transactionStatementHeaderId)
        throws JRException {
        return statementService.previewTransactionStatement(transactionStatementHeaderId);
    }

    @GetMapping("/{transactionStatementHeaderId}/excel")
    @Operation(summary = "거래명세서 상세 조회(출력)", description = "")
    public ResponseEntity<byte[]> downloadTransactionStatementExcel(@AuthenticationPrincipal User user,
        @PathVariable(value = "transactionStatementHeaderId") Integer transactionStatementHeaderId) {
        return statementService.downloadTransactionStatement(transactionStatementHeaderId);
    }
}
