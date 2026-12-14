package com.straumann.vendor.balance.mapper;

import com.straumann.common.PaginationRes;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.vendor.balance.dto.req.DeleteBalancePerKeyReq;
import com.straumann.vendor.balance.dto.req.DeleteBalanceReq;
import com.straumann.vendor.balance.dto.req.GetBalanceReq;
import com.straumann.vendor.balance.dto.req.UploadBalanceReq;
import com.straumann.vendor.balance.dto.res.GetBalanceRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BalanceMapper {
    void insertBalanceList(@Param("list") List<UploadBalanceReq> uploadBalanceReqList);
    List<GetBalanceRes> selectBalanceWithCode(@Param("req") GetBalanceReq req, @Param("user") LoginRes user);
    Long selectBalanceWithCodeCount(@Param("req") GetBalanceReq req, @Param("user") LoginRes user);
    int deleteBalance(@Param("req") DeleteBalanceReq req);
    int deleteBalancePerKey(@Param("req") DeleteBalancePerKeyReq req);
}
