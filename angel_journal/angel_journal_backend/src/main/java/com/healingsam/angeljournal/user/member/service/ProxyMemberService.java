package com.healingsam.angeljournal.user.member.service;

import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.auth.mapper.AuthMapper;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(propagation = Propagation.REQUIRES_NEW)
@RequiredArgsConstructor
@Slf4j
public class ProxyMemberService {

    private final AuthMapper authMapper;

    /**
     * 천사방 DB에서 비밀번호 업데이트
     *
     * @param bang1004MemberOid 천사방 회원 OID
     * @param hashedPassword PBKDF2 해시된 비밀번호
     * @throws CommonException 업데이트 실패 시
     */
    public void updatePasswordInBang1004(Integer bang1004MemberOid, String hashedPassword) {
        log.info("천사방 DB 비밀번호 업데이트 시작 - bang1004MemberOid: {}", bang1004MemberOid);

        try {
            int result = authMapper.updatePassword(bang1004MemberOid, hashedPassword);
            if (result < 1) {
                log.error("천사방 DB 비밀번호 업데이트 실패 - bang1004MemberOid: {}", bang1004MemberOid);
                throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
            }
            log.info("천사방 DB 비밀번호 업데이트 완료 - bang1004MemberOid: {}", bang1004MemberOid);
        } finally {}
    }
}
