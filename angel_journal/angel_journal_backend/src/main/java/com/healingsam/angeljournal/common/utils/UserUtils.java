package com.healingsam.angeljournal.common.utils;

import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class UserUtils {

    private final Bang1004Mapper bang1004Mapper;

    // 천사방 유저 PK를 받아 레벨 반환
    public int getUserLevel(int bang1004MemberOid) {

        CustomRoutingDataSource.setTenant();

        G5Member g5Member = bang1004Mapper.selectById(bang1004MemberOid)
            .orElseThrow(() -> new CommonException(
                ExceptionCode.BANG_1004_MEMBER_NOT_FOUND));

        CustomRoutingDataSource.clear();

        return g5Member.getMbLevel();
    }
}
