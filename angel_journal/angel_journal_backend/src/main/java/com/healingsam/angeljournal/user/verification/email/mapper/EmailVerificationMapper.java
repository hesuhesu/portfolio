package com.healingsam.angeljournal.user.verification.email.mapper;

import com.healingsam.angeljournal.user.domain.EmailVerification;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface EmailVerificationMapper {

    EmailVerification findByOid(int oid);

    EmailVerification findByEmail(String email);

    EmailVerification findByEmailAndCode(String email, String code);

    int insertEmailVerification(EmailVerification emailVerification);

    int updateEmailVerification(EmailVerification emailVerification);
}
