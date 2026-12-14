package com.healingsam.angeljournal.user.school.mapper;

import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.domain.Worker;
import com.healingsam.angeljournal.user.school.dto.req.BannerTitleModifyReq;
import com.healingsam.angeljournal.user.school.dto.req.SearchSchoolMemberReq;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliationRes;
import com.healingsam.angeljournal.user.school.dto.res.SearchSchoolMemberRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SchoolMapper {

    List<School> searchSchoolPagination(Integer limit, Integer offset, String input);

    Optional<School> selectByOid(Integer oid);

    List<SchoolAffiliationRes> selectStudentAffiliations(Integer schoolOid, String schoolSub,
        String schoolType, String year);

    List<SchoolAffiliationRes> selectExternalStudentAffiliations(Integer schoolOid, String schoolSub,
        String schoolType, String year);

    List<String> selectSchoolGrades(Integer schoolOid, String schoolSub,
        String schoolType, String year);

    List<String> selectSchoolClasses(Integer schoolOid, String grade, String schoolSub,
        String schoolType, String year);

    List<Student> selectAffiliatedStudentList(Integer schoolOid, String year, String grade,
        String class_,
        String schoolSub,
        String schoolType, int studentRegistSort);

    List<Worker> selectAffiliatedWorkerList(Integer schoolOid, String category, String year,
        int employeeRegistSort);

    List<SearchSchoolMemberRes> searchSchoolMember(SearchSchoolMemberReq request);

    void updateBannerTitle(BannerTitleModifyReq request);

    int updateBusinessNum(School school);
}
