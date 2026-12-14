package com.ctl.auth.support;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.model.MemberStatus;
import org.springframework.stereotype.Component;

import static com.ctl.common.exception.enums.ExceptionEnum.ERROR_USER_IDLE;
import static com.ctl.common.exception.enums.ExceptionEnum.ERROR_USER_LOCKED;

@Component
public class MemberAccountStatusValidator {

    public void validateActive(Member member) {
        MemberStatus status = member.getStatus();
        if (status == MemberStatus.IDLE) {
            throw new CommonExceptions(ERROR_USER_IDLE);
        }
        if (status == MemberStatus.LOCKED) {
            throw new CommonExceptions(ERROR_USER_LOCKED);
        }
    }
}
