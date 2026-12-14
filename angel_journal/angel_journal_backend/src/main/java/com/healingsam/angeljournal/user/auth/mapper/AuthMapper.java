package com.healingsam.angeljournal.user.auth.mapper;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AuthMapper {

    Optional<G5Member> selectG5MemberByOid(Integer oid);

    Optional<Member> selectMemberByOid(Integer oid);

    Optional<G5Member> selectByLoginId(String id);

    Optional<G5Member> selectByEmail(String email);

    Optional<Member> selectIlgMember(Integer oid);

    Optional<Member> selectIlgMemberByBang1004Oid(Integer oid);

    Optional<G5Member> selectMemberByNameAndEmail(String name, String email);

    Optional<G5Member> selectMemberByNameAndPhoneNumber(String name, String phoneNumber);

    Optional<G5Member> selectMemberByIdAndNameAndEmail(String id, String name, String email);

    Optional<G5Member> selectMemberByIdAndNameAndPhoneNumber(String id, String name,
        String phoneNumber);

    List<Member> selectSavedMembers(Integer schoolOid);

    Optional<Member> selectByBang1004OMemberOid(Integer bang1004OMemberOid);

    Optional<Member> selectMemberBase(int bang1004OMemberOid);

    Optional<SignInRes> login(Integer bang1004MemberOid);

    void updateLoginCount(String memId);

    boolean hasLoginToday(String memId);

    void insertLoginLog(String memId, String ip, String method, String result, Integer countryCode,
        Integer browserCode, Integer regionCode);

    int updateMemberAuthLevel(int oid, String authLevel);

    int updateLoginState(int oid);

    int updateLogoutState(int oid);

    void upsertLoginStat(String memId, G5Member g5Member);

    void upsertLoginStatMem(String memId, G5Member g5Member);

    int insertMember(Member member);

    int insertMemberSchool(MemberSchool memberSchool);

    int updatePassword(Integer oid, String password);

    int updateMemberByLogin(int memberOid, int level, YN logYn);

    boolean checkOriginAuth(String id, String password, int schoolOid);

    boolean checkOriginAuthRequire(int schoolOid);

    String getKey();
}
