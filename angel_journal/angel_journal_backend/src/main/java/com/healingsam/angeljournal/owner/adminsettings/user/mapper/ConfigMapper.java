package com.healingsam.angeljournal.owner.adminsettings.user.mapper;

import com.healingsam.angeljournal.user.domain.Config;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 시스템 설정 Mapper
 */
@Mapper
public interface ConfigMapper {

    /**
     * type='AUTH_WAY'인 설정 조회
     * @return 인증 방식 설정
     */
    Config selectAuthWayConfig();

    /**
     * 인증 방식 설정 업데이트
     * @param type 설정 타입 (AUTH_WAY)
     * @param value 설정 값 (EMAIL, SMS, EMAIL|SMS)
     * @return 업데이트된 행 수
     */
    int updateConfigValue(@Param("type") String type, @Param("value") String value);
}
