package com.hanahearing.insurance.mapper;

import com.hanahearing.domain.FaxResendLog;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 보조기기 급여청구 팩스 재전송 로그 Mapper
 * 적합차수 관리가 필요없는 단순 재전송용
 */
@Mapper
public interface FaxResendLogMapper {
    
    /**
     * 재전송 로그 등록
     */
    void insertLog(FaxResendLog log);
    
    /**
     * 전송 상태 업데이트
     */
    void updateStatus(@Param("sendKey") String sendKey, 
                     @Param("status") String status,
                     @Param("errorMessage") String errorMessage);
    
    /**
     * sendKey로 로그 조회
     */
    FaxResendLog findBySendKey(@Param("sendKey") String sendKey);

    /**
     * 가맹점 ID로 재전송 이력 조회
     */
    List<FaxResendLog> findByFranchiseId(@Param("franchiseId") Integer franchiseId);
    
    /**
     * 최근 재전송 이력 조회 (최근 N건)
     */
    List<FaxResendLog> findRecentLogs(@Param("limit") int limit);

    /**
     * 상태가 SENDING인 로그 조회 (스케줄러에서 최종 상태 반영용)
     * transmitted_at이 5분 이상 지난 건만 조회 (방금 전송한 건 제외)
     */
    List<FaxResendLog> findSendingLogsForSync(@Param("limit") int limit);
}