package com.ctl.auth.mapper;

import com.ctl.common.model.Member;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Optional;

@Mapper
public interface AuthMapper {
    Optional<Member> signIn(@Param("loginId") String userId);

    Optional<Member> findByLoginIdAndEmail(
            @Param("loginId") String loginId,
            @Param("email") String email
    );

    void updateLastLoginTime(@Param("id") Long id);

    void updatePassword(
            @Param("id") Long id,
            @Param("identifyKey") String identifyKey,
            @Param("password") String password
    );
}
