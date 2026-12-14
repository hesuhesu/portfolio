package com.healingsam.angeljournal.user.student.service;

import org.apache.ibatis.session.ExecutorType;
import org.apache.ibatis.session.SqlSession;
import org.apache.ibatis.session.SqlSessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healingsam.angeljournal.user.student.dto.req.StudentModifyReq;
import com.healingsam.angeljournal.user.student.mapper.StudentMapper;
import com.healingsam.angeljournal.user.domain.Student;

import java.util.List;
import java.util.ArrayList;

/**
 * 🚀 MyBatis Batch Executor를 활용한 추가 최적화 서비스
 * 대량 업데이트 시 사용 (선택적 적용)
 */
@Service
public class StudentServiceOptimized {

    @Autowired
    private SqlSessionFactory sqlSessionFactory;

    /**
     * MyBatis Batch Executor를 사용한 대량 업데이트
     * 100개 이상의 학생 수정 시 권장
     */
    @Transactional
    public List<Student> modifyStudentWithBatchExecutor(List<StudentModifyReq> request) {
        
        if (request == null || request.isEmpty()) {
            return new ArrayList<>();
        }

        List<Student> results = new ArrayList<>();
        
        // Batch Executor 사용
        try (SqlSession batchSession = sqlSessionFactory.openSession(ExecutorType.BATCH)) {
            StudentMapper batchMapper = batchSession.getMapper(StudentMapper.class);
            
            // 배치 크기 설정 (1000개씩)
            final int BATCH_SIZE = 1000;
            
            for (int i = 0; i < request.size(); i++) {
                StudentModifyReq req = request.get(i);
                
                // 학생 조회 (개별 - 필요시 배치로 변경 가능)
                Student student = batchMapper.selectByOid(req.getStudentOid())
                    .orElseThrow(() -> new RuntimeException("Student not found: " + req.getStudentOid()));
                
                // 정보 업데이트
                updateStudentInfo(student, req);
                
                // 배치에 추가
                batchMapper.updateByOid(student);
                results.add(student);
                
                // 배치 크기에 도달하면 실행
                if ((i + 1) % BATCH_SIZE == 0) {
                    batchSession.flushStatements();
                }
            }
            
            // 남은 배치 실행
            batchSession.flushStatements();
            batchSession.commit();
        }
        
        return results;
    }

    /**
     * 학생 정보 업데이트 헬퍼 메서드
     */
    private void updateStudentInfo(Student student, StudentModifyReq req) {
        student.setStdidfyNo(req.getStdidfyNo());
        student.setGrade(req.getGrade());
        student.setClassName(req.getClassName());
        student.setStdNo(req.getStdNo());
        student.setName(req.getName());
        student.setGender(req.getGender().name());
        student.setSpecialYn(req.getSpecialYn().name());
        student.setTocareYn(req.getTocareYn().name());
        student.setHealthMemo(req.getHealthMemo());
        student.setCaution(req.getCaution());
    }
}