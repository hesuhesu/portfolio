package com.healingsam.angeljournal.user.commcode.mapper;

import com.healingsam.angeljournal.user.commcode.dto.req.SolutionReq;
import com.healingsam.angeljournal.user.commcode.dto.res.SolutionRes;
import com.healingsam.angeljournal.user.domain.Commcode;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface CommcodeMapper {

    List<Commcode> selectAllByCategory(String category);

    List<SolutionRes> selectSolutionList(SolutionReq solutionReq);
    
    // 🚀 계통전체 매칭 디버깅용
    List<String> debugCategoryMatching(SolutionReq solutionReq);
    
    // 🚀 실제 등록된 계통전체 처방 확인용
    List<String> debugRegisteredCategoryTreatments(SolutionReq solutionReq);
    
    // 🚀 실제 매칭되는 처방 상세 확인용
    List<String> debugMatchedTreatments(SolutionReq solutionReq);

    Optional<Commcode> selectCategoryAndCodeValue(String category, String codeValue);

    Optional<Commcode> selectByCategoryAndCode(String category, String code);
}
