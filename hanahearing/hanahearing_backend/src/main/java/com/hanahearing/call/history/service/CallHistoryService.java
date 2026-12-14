package com.hanahearing.call.history.service;

import com.hanahearing.call.history.dto.CallCardData;
import com.hanahearing.call.history.dto.req.*;
import com.hanahearing.call.history.dto.res.CallHistoryAddRes;
import com.hanahearing.call.history.dto.res.CallHistoryModifyRes;
import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.call.history.mapper.CallHistoryCustomerPhoneNumberMapper;
import com.hanahearing.call.history.mapper.CallHistoryMapper;
import com.hanahearing.call.support.CallHistoryCustomerPhoneLookup;
import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.CallHistory;
import com.hanahearing.domain.CallHistoryCustomerPhoneNumber;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
@Slf4j
public class CallHistoryService {

    private final CallHistoryMapper callHistoryMapper;
    private final CustomerMapper customerMapper;
    private final CallHistoryCustomerPhoneNumberMapper callHistoryCustomerPhoneNumberMapper;
    private final CallLegResolver callLegResolver;
    private final CallHistoryCustomerPhoneLookup customerPhoneLookup;
    private final Object lock = new Object();

    @Transactional
    public List<CallHistoryPhoneNumberListRes> getPhoneNumberList(String phoneNumber,
        Integer franchiseId) {
        return customerPhoneLookup.listByPhoneAndFranchise(phoneNumber, franchiseId);
    }

    @Transactional
    public CallHistoryAddRes setCallHistory(CallHistoryAddReq callHistoryReq)
        throws CommonException {
        CallHistoryAddRes response = new CallHistoryAddRes();
        response.setPhoneNumber(callHistoryReq.getPhoneNumber());
        response.setEventId(callHistoryReq.getEventId());

        CallHistory callHistory = callHistoryMapper.selectByPhoneNumberAndEventId(
            callHistoryReq.getPhoneNumber(), callHistoryReq.getEventId());

        // caller(발신) → callee(착신) 순으로 franchise_tel 매칭 (가맹점 발신 시 caller가 회선번호)
        Integer franchiseId = null;
        String franchiseName = "";
        Franchise franchise = callLegResolver.findFranchiseByCallLegs(
                callHistoryReq.getPhoneNumber(),
                callHistoryReq.getFranchisePhoneNumber())
                .orElse(null);
        if (franchise != null) {
            franchiseId = franchise.getFranchiseId();
            // center_name null이면 JSON null → FE 모달에 "null" 문자열로 노출됨
            String centerName = franchise.getCenterName();
            franchiseName = centerName != null ? centerName : "";
        } else if (CallLegResolver.hasCallLegPhoneNumber(callHistoryReq.getPhoneNumber())
                || CallLegResolver.hasCallLegPhoneNumber(callHistoryReq.getFranchisePhoneNumber())) {
            log.warn("Franchise not found for phone: caller={}, callee={}",
                    callHistoryReq.getPhoneNumber(),
                    callHistoryReq.getFranchisePhoneNumber());
        }

        // 고객 조회: leg 해석 번호 + 통화 가맹점 (헤더 franchiseId·caller-only 조회 방지)
        String customerPhoneLeg = callHistoryReq.getPhoneNumber();
        Integer lookupFranchiseId = callHistoryReq.getFranchiseId();
        if (franchise != null) {
            customerPhoneLeg = callLegResolver.resolveCustomerPhoneLeg(
                    callHistoryReq.getPhoneNumber(),
                    callHistoryReq.getFranchisePhoneNumber(),
                    franchise);
            lookupFranchiseId = franchiseId;
        }

        if (callHistory == null) {
            // SecurityContext에서 userId 가져오기
            Integer userId = null;
            try {
                Authentication authentication = SecurityContextHolder.getContext()
                    .getAuthentication();
                if (authentication != null && authentication.getPrincipal() instanceof User) {
                    User user = (User) authentication.getPrincipal();
                    userId = user.getUserId();
                }
            } catch (Exception e) {
                log.warn("Failed to get userId from SecurityContext", e);
            }

            // 통화기록에 저장
            callHistory = CallHistory.builder()
                .callStatus(callHistoryReq.getCallStatus())
                .eventId(callHistoryReq.getEventId()).memo(callHistoryReq.getMemo())
                .phoneNumber(callHistoryReq.getPhoneNumber())
                .franchiseId(franchiseId)
                .userId(userId)
                .build();

            if (callHistoryReq.getReceivedAt() != null) {
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern(
                    "yyyy-MM-dd HH:mm:ss");
                LocalDateTime dt = LocalDateTime.parse(callHistoryReq.getReceivedAt(),
                    formatter);
                callHistory.setReceivedAt(dt);
            }

            Integer callHistoryInsertResult = callHistoryMapper.insertCallHistory(callHistory);

            if (callHistoryInsertResult != 1) {
                throw new CommonException(ExceptionCode.DASHBOARD_CALL_HISTORY_FAILED_INSERT);
            }

            callHistory = callHistoryMapper.selectByPhoneNumberAndEventId(
                callHistoryReq.getPhoneNumber(), callHistoryReq.getEventId());

            // ON CONFLICT 등으로 매핑이 이미 있을 수 있음 — 없을 때만 INSERT
            CallHistoryCustomerPhoneNumber existingMapping =
                callHistoryCustomerPhoneNumberMapper.selectByEventId(
                    callHistory.getEventId(), callHistory.getCallHistoryId());
            if (existingMapping == null) {
                CallHistoryCustomerPhoneNumber callHistoryCustomerPhoneNumber =
                    new CallHistoryCustomerPhoneNumber();
                callHistoryCustomerPhoneNumber.setCallHistoryId(callHistory.getCallHistoryId());
                customerPhoneLookup.priorCustomerPhoneNumberId(customerPhoneLeg, lookupFranchiseId)
                    .ifPresent(callHistoryCustomerPhoneNumber::setCustomerPhoneNumberId);

                Integer insertResult = callHistoryCustomerPhoneNumberMapper
                    .insertCallHistoryCustomerPhoneNumber(callHistoryCustomerPhoneNumber);
                if (insertResult != 1) {
                    response.setStatus(0);
                    throw new CommonException(
                        ExceptionCode.DASHBOARD_CALL_HISTORY_CUSTOMER_PHONE_NUMBER_FAILED_INSERT);
                }
            }
        } else {
            callHistory.setCallStatus(callHistoryReq.getCallStatus());
            if (!StringProcessingUtils.isBlankOrNull(callHistoryReq.getMemo())) {
                callHistory.setMemo(callHistoryReq.getMemo());
            }
            if (!StringProcessingUtils.isBlankOrNull(callHistoryReq.getReceivedAt())) {
                callHistory.setReceivedAt(LocalDateTime.parse(
                    callHistoryReq.getReceivedAt(),
                    DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
            }

            // 업데이트
            callHistoryMapper.updateCallHistory(callHistory);
            callHistory = callHistoryMapper.selectByPhoneNumberAndEventId(
                callHistoryReq.getPhoneNumber(), callHistoryReq.getEventId());
        }

        // 다PC·다회선: 가맹·고객 매핑 NULL이면 이번 요청 정보로 채움
        callHistory = enrichFranchiseAndCustomerMapping(
            callHistory, franchise, customerPhoneLeg, lookupFranchiseId);

        // 응답 franchise: DB 확정값. 센터명은 이번 tel 매칭과 일치할 때만 (아니면 FE가 기존 txt 유지)
        Integer resolvedFranchiseId = callHistory.getFranchiseId();
        response.setFranchiseId(resolvedFranchiseId);
        if (franchise != null && resolvedFranchiseId != null
            && franchise.getFranchiseId() == resolvedFranchiseId.intValue()) {
            response.setFranchiseTxt(franchiseName);
        } else {
            response.setFranchiseTxt("");
        }

        CallHistoryCustomerPhoneNumber mapping = callHistoryCustomerPhoneNumberMapper.selectByEventId(
            callHistory.getEventId(), callHistory.getCallHistoryId());
        if (mapping != null) {
            response.setCallHistoryCustomerPhoneNumberId(
                mapping.getCallHistoryCustomerPhoneNumberId());
        }
        List<CallHistoryPhoneNumberListRes> phoneNumberInfo =
            customerPhoneLookup.resolvePhoneNumberInfo(customerPhoneLeg, lookupFranchiseId);
        // leg 가맹과 FE 선택 가맹이 다르고 비어 있으면 caller+선택가맹으로 재조회 (본부 오매칭 완화)
        Integer requestFranchiseId = callHistoryReq.getFranchiseId();
        if (phoneNumberInfo.isEmpty() && requestFranchiseId != null
            && !Objects.equals(lookupFranchiseId, requestFranchiseId)) {
            phoneNumberInfo = customerPhoneLookup.resolvePhoneNumberInfo(
                callHistoryReq.getPhoneNumber(), requestFranchiseId);
        }
        response.setPhoneNumberInfo(phoneNumberInfo);

        response.setStatus(1);
        response.setCallHistoryId(callHistory.getCallHistoryId());
        response.setCallStatus(callHistory.getCallStatus());
        response.setEventId(callHistory.getEventId());
        response.setMemo(callHistory.getMemo());
        response.setReceivedAt(callHistory.getReceivedAt());

        return response;
    }

    /**
     * franchise_id / customer_phone_number_id 가 NULL이면 이번 요청 해석 결과로만 채움.
     * 이미 값이 있으면 덮지 않는다.
     */
    public CallHistory enrichFranchiseAndCustomerMapping(
        CallHistory callHistory,
        Franchise franchise,
        String customerPhoneLeg,
        Integer lookupFranchiseId) {
        if (callHistory.getFranchiseId() == null && franchise != null) {
            callHistoryMapper.updateFranchiseIdIfNull(
                callHistory.getCallHistoryId(), franchise.getFranchiseId());
            callHistory = callHistoryMapper.selectByPhoneNumberAndEventId(
                callHistory.getPhoneNumber(), callHistory.getEventId());
        }

        CallHistoryCustomerPhoneNumber mapping = callHistoryCustomerPhoneNumberMapper.selectByEventId(
            callHistory.getEventId(), callHistory.getCallHistoryId());
        if (mapping != null && mapping.getCustomerPhoneNumberId() == null) {
            customerPhoneLookup.priorCustomerPhoneNumberId(customerPhoneLeg, lookupFranchiseId)
                .ifPresent(customerPhoneNumberId ->
                    callHistoryCustomerPhoneNumberMapper.updateCustomerPhoneNumberId(
                        mapping.getCallHistoryCustomerPhoneNumberId(),
                        customerPhoneNumberId));
        }
        return callHistory;
    }

    @Transactional
    public void connectCallHistory(Integer callHistoryId,
        CallHistoryConnectionReq callHistoryConnectionReq) {

        // 통화 기록 조회
        CallHistory foundCallHistory = callHistoryMapper.selectByIdAndEventIdAndPhoneNumber(
            callHistoryId,
            callHistoryConnectionReq.getEventId(), callHistoryConnectionReq.getPhoneNumber());
        if (foundCallHistory == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 고객 전화번호 조회
        CustomerPhoneNumber foundCustomerPhoneNumber = customerMapper.selectCustomerPhoneNumberById(
            Long.valueOf(callHistoryConnectionReq.getCustomerPhoneNumberId()));
        if (foundCustomerPhoneNumber == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        Integer updateResult = callHistoryCustomerPhoneNumberMapper.updateCustomerPhoneNumberId(
            callHistoryConnectionReq.getCallHistoryCustomerPhoneNumberId(),
            Math.toIntExact(foundCustomerPhoneNumber.getCustomerPhoneNumberId()));
        if (updateResult < 1) {
            throw new CommonException(ExceptionCode.DASHBOARD_CALL_HISTORY_CONNECT_FAILED);
        }

        // 동일 번호·동일 가맹점의 미연결 통화기록 일괄 연결 (이미 연결된 기록은 변경하지 않음)
        // franchise_id 조건 필수: 다른 가맹점 통화기록이 변경되지 않도록 함
        callHistoryCustomerPhoneNumberMapper.updateUnlinkedByPhoneNumberAndFranchise(
            foundCallHistory.getPhoneNumber(),
            foundCallHistory.getFranchiseId(),
            Math.toIntExact(foundCustomerPhoneNumber.getCustomerPhoneNumberId()));
    }

    public List<CallHistoryModifyRes> modifyCallHistory(List<CallHistoryModifyReq> request) {

        List<CallHistoryModifyRes> resList = new ArrayList<>();

        for (CallHistoryModifyReq callHistoryModifyReq : request) {
            CallHistoryModifyRes response = new CallHistoryModifyRes();
            response.setCallHistoryId(callHistoryModifyReq.getCallHistoryId());
            response.setEventId(callHistoryModifyReq.getEventId());

            int callHistoryId = callHistoryModifyReq.getCallHistoryId();

            CallHistory foundCallHistory = callHistoryMapper.selectCallHistoryById(
                callHistoryId);

            if (foundCallHistory == null) {
                response.setStatus(0);
                resList.add(response);
                continue;
//                throw new CommonException(ExceptionCode.DASHBOARD_CALL_HISTORY_CUSTOMER_NOT_FOUND);
            }

            foundCallHistory.setCallStatus(callHistoryModifyReq.getCallStatus());
            foundCallHistory.setEventId(callHistoryModifyReq.getEventId());
            foundCallHistory.setMemo(callHistoryModifyReq.getMemo());
            foundCallHistory.setPhoneNumber(foundCallHistory.getPhoneNumber());
            if (callHistoryModifyReq.getReceivedAt() != null) {
                foundCallHistory.setReceivedAt(LocalDateTime.parse(
                    callHistoryModifyReq.getReceivedAt(),
                    DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
            }

            Integer result = callHistoryMapper.updateCallHistory(foundCallHistory);

            if (result < 1) {
                response.setStatus(0);
                resList.add(response);
                continue;
//                throw new CommonException(
//                    ExceptionCode.DASHBOARD_CALL_HISTORY_CUSTOMER_FAILED_UPDATE);
            }

            CallHistory updatedCallHistory = callHistoryMapper.selectCallHistoryById(
                callHistoryId);
            response.setCallStatus(updatedCallHistory.getCallStatus());
            response.setStatus(1);
            resList.add(response);
        }

        return resList;
    }

    @Transactional
    public void removeCallHistory(Integer callHistoryId, String eventId) {

        Integer result;

        result = callHistoryCustomerPhoneNumberMapper.deleteCallHistoryCustomerPhoneNumber(
            callHistoryId);

        if (result < 1) {
            throw new CommonException(ExceptionCode.DASHBOARD_CALL_HISTORY_CUSTOMER_FAILED_DELETE);
        }

        result = callHistoryMapper.deleteByIdAndEventId(callHistoryId, eventId);

        if (result < 1) {
            throw new CommonException(ExceptionCode.DASHBOARD_CALL_HISTORY_CUSTOMER_FAILED_DELETE);
        }
    }

    @Transactional(readOnly = true)
    public List<CallCardData> getCallHistoryForCustomerMiddleCard(GetCustomerMiddleCardReq req) {
        var list = callHistoryMapper.selectCallHistoryForMiddleCard(null, req.getCustomerId(),req.getStartDate(), req.getEndDate(), null);
        List<CallCardData> result = new ArrayList<>();
        CallCardData now = null;
        String savedId = null;
        for(CallCardData data : list) {
            String id = String.join(data.getNumber(), "-",
                    data.getCreatedAt().toLocalDate().toString(), "-",
                    data.getReceivedNumber());
            if(now == null || savedId == null){ // 첫번째 요소
                savedId = id;
                now = data;
                result.add(data);
            }else if(savedId.equals(id)) { // 중간요소 (같음)
                now.getChildren().add(data);
            }else if(!savedId.equals(id)){ // 중간요소 (다름)
                now = data;
                savedId = id;
                result.add(data);
            }
        }
        return result;
    }

    @Transactional(readOnly = true)
    public List<CallCardData> getCallHistoryForCardRight(GetCallHistoryCalendarReq req) {
        return callHistoryMapper.selectCallHistoryForMiddleCard(req.getFranchiseId(), null,null, null, req.getDate());
    }

    @Transactional
    public void patchMemo(PatchMemo req) {
        callHistoryMapper.patchMemo(req.getId(), req.getMemo());
    }
}
