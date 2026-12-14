package com.hanahearing.insurance.mapper;

import com.hanahearing.domain.FranchiseFax;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface FranchiseFaxMapper {

    FranchiseFax getFax(int franchiseId);
    
    void insertFax(@Param("franchiseId") int franchiseId, @Param("fax") String fax);
    
    void updateFax(@Param("franchiseId") int franchiseId, @Param("fax") String fax);
}
