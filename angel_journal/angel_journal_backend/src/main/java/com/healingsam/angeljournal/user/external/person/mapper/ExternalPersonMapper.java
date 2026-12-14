package com.healingsam.angeljournal.user.external.person.mapper;

import com.healingsam.angeljournal.user.domain.ExternalPerson;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonHealthModifyReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonModifyReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonReq;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonDeleteCheckRes;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonRes;
import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ExternalPersonMapper {

    Optional<ExternalPerson> selectByOid(Integer oid);

    Optional<ExternalPerson> selectByOidAndSchoolOid(int oid, int schoolOid);

    List<ExternalPersonRes> selectAll(ExternalPersonReq externalPersonReq);

    int insertExternalPerson(ExternalPerson externalPerson);

    /**
     * 동일 학교·학교구분·연도·유형(ES/EP)에서 이름(암호문 일치)·성별 중복.
     * 외부학생(ES)은 grade가 넘어올 때만 학년까지 일치할 때 중복으로 본다.
     */
    int countDuplicateForRegister(@Param("schoolOid") Integer schoolOid,
        @Param("schoolSub") SchoolSubType schoolSub, @Param("year") String year,
        @Param("externalType") ExternalType externalType, @Param("grade") String grade,
        @Param("name") String name, @Param("gender") String gender);

    int updateExternalPersonHealth(ExternalPersonHealthModifyReq externalPersonHealthModifyReq);

    int updateExternalPerson(ExternalPersonModifyReq req);

    int deleteByOidList(@Param("schoolOid") Integer schoolOid, @Param("oids") List<Integer> oids);

    List<ExternalPersonDeleteCheckRes> selectExternalPersonsWithRecords(List<Integer> oid);

    List<ExternalPerson> selectBasicByOidList(List<Integer> oid);
}
