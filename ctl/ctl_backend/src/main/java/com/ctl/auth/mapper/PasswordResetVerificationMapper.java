package com.ctl.auth.mapper;

import com.ctl.common.model.PasswordResetVerification;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Optional;

@Mapper
public interface PasswordResetVerificationMapper {

    void insert(PasswordResetVerification verification);

    /** 미사용(used_at IS NULL) 기록 중 가장 최근 1건 */
    Optional<PasswordResetVerification> findLatestPendingByMemberId(@Param("memberId") Long memberId);

    void markUsed(@Param("id") Long id);
}
