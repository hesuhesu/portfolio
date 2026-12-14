package com.ctl.company.mapper;

import com.ctl.common.entity.Company;
import com.ctl.common.entity.PartMaster;
import com.ctl.company.dto.res.CompanyDetailRes;
import com.ctl.company.dto.res.CompanyListItemRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CompanyManagementMapper {

    boolean existsByCode(@Param("code") String code);

    boolean existsByBusinessNumber(@Param("businessNumber") String businessNumber);

    boolean existsByCodeExcludingId(@Param("code") String code, @Param("companyId") Long companyId);

    boolean existsByBusinessNumberExcludingId(
            @Param("businessNumber") String businessNumber,
            @Param("companyId") Long companyId
    );

    void insertCompany(Company company);

    void insertPartMaster(PartMaster partMaster);

    int countCompanies(@Param("searchKeyword") String searchKeyword);

    List<CompanyListItemRes> findCompanies(
            @Param("searchKeyword") String searchKeyword,
            @Param("offset") int offset,
            @Param("size") int size
    );

    Optional<CompanyDetailRes> findCompanyDetailById(@Param("companyId") Long companyId);

    Optional<Company> findCompanyById(@Param("companyId") Long companyId);

    void updateCompany(Company company);

    boolean hasCompanyDependencies(@Param("companyId") Long companyId);

    void deleteCompanyById(@Param("companyId") Long companyId);
}
