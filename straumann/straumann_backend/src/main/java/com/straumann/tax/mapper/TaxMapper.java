package com.straumann.tax.mapper;

import com.straumann.tax.dto.req.DeleteTaxPerIdentifyKeyReq;
import com.straumann.tax.dto.req.DeleteTaxReq;
import com.straumann.tax.dto.req.GetTaxListReq;
import com.straumann.tax.dto.req.InsertTaxReq;
import com.straumann.tax.dto.res.GetTaxListRes;
import com.straumann.user.auth.dto.res.LoginRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface TaxMapper {
    void insertTax(@Param("list") List<InsertTaxReq> insertTaxReqList);

    List<GetTaxListRes> selectTaxWithCodeAndYear(@Param("req") GetTaxListReq req, @Param("user") LoginRes user);

    long countTaxWithCodeAndYear(@Param("req") GetTaxListReq req, @Param("user") LoginRes user);

    int deleteTax(@Param("req") DeleteTaxReq req);

    int deleteTaxPerIdentifyKey(@Param("req") DeleteTaxPerIdentifyKeyReq req);
}
