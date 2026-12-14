package com.healingsam.angeljournal.user.bang1004.mapper;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.bang1004.dto.req.DrugItemReq;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugItemRes;
import com.healingsam.angeljournal.user.bang1004.enums.ItemType;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.domain.bang1004.G5Write1004Doc;
import com.healingsam.angeljournal.user.domain.bang1004.G5Write1004Drug;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface Bang1004Mapper {

    Optional<G5Member> selectById(int mbNo);

    List<G5Member> selectByIdList(List<Integer> list);

    Optional<G5Member> selectByMemberId(String memberId, Integer oid);

    G5Member check(String pw);

    List<G5Write1004Drug> selectRecentDrugQnaList(int limit);

    List<G5Write1004Doc> selectRecentPlanFormList(int limit);

    int updateInfo(G5Member g5Member);

    String password(String password);

    List<DrugItemRes> selectMedicineList(@Param("req") DrugItemReq req,
        @Param("page") PaginationReq page);

    List<DrugItemRes> selectMedicineListByOid(List<Integer> list);

    Optional<DrugItemRes> selectShopItemByOid(String oid);
}
