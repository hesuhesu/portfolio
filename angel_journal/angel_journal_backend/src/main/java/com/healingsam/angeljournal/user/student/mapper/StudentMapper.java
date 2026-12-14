package com.healingsam.angeljournal.user.student.mapper;

import com.healingsam.angeljournal.user.student.dto.res.StudentCheckRes;
import java.util.List;
import java.util.Optional;

import org.apache.ibatis.annotations.Mapper;

import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.student.dto.req.StudentHealthModifyReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentListReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentModifyReq;
import com.healingsam.angeljournal.user.student.dto.res.StudentCountRes;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface StudentMapper {

    Optional<Student> selectByOid(Integer oid);

    List<Student> selectByOidList(List<Integer> oid);

    // ⚡ 빠른 학생 기본 정보 조회 (삭제 체크용)
    List<Student> selectBasicByOidList(@Param("oid") List<Integer> oid);

    // ⚡ 일지 기록이 있는 학생 OID 목록 조회 (빠른 체크용)
    List<StudentCheckRes> selectStudentsWithRecords(@Param("oid") List<Integer> oid);

    Optional<Student> selectByOidAndSchoolOid(int oid, int schoolOid);

    List<Student> selectStudentList(StudentListReq studentListReq);

    List<Student> selectStudentListFast(StudentListReq studentListReq);

    List<StudentCountRes> selectStudentListCount(StudentListReq studentListReq);

    Optional<Student> selectBySchoolYearGradeClassName(int schoolOid, String schoolSub, String year,
        String grade, String className,
        String name);

    int insertStudent(Student student);

    List<Student> selectByAcademicInfo(Student student);

    List<Student> selectByAcademicInfoAndName(Student student);

    int updateStudentHealth(StudentHealthModifyReq healthModifyReq);

    int updateInfo(StudentModifyReq studentModifyReq);

    int updateByOid(Student student);

    int updateTransfer(Student student);

    int updateByAcademicInfo(@Param("req") Student student, String mode);

    int deleteByOid(int oid);

    boolean existsStudentTreatment(int studentOid);

    int deleteByOidList(List<Integer> studentOid);

    // 🚀 성능 최적화를 위한 배치 메서드들
    
    /**
     * 여러 학생을 OID로 한 번에 조회 (성능 최적화)
     */
    List<Student> selectByOids(@Param("oids") List<Integer> oids);
    
    /**
     * 특정 학교/학년도의 모든 학생 조회 (중복 체크용)
     */
    List<Student> selectBySchoolAndYear(@Param("schoolOid") Integer schoolOid, 
                                       @Param("schoolSub") String schoolSub,
                                       @Param("year") String year);
    
    /**
     * 배치 업데이트 (여러 학생 정보를 한 번에 수정)
     */
    int batchUpdateStudents(@Param("students") List<Student> students);
    
    /**
     * 학년/반/번호 조합으로 중복 체크 (배치)
     */
    List<Student> selectDuplicatesByAcademicInfo(@Param("students") List<Student> students);
}
