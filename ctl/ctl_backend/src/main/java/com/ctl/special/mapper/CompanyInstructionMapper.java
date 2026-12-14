package com.ctl.special.mapper;

import com.ctl.common.entity.CompanyInstruction;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.special.dto.res.CompanyInstructionDetailRes;
import com.ctl.special.dto.res.CompanyInstructionListItemRes;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CompanyInstructionMapper {

    int countCompanyInstructions(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<CompanyInstructionListItemRes> findCompanyInstructions(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    Optional<CompanyInstructionDetailRes> findCompanyInstructionDetailById(@Param("id") Long id);

    Optional<CompanyInstruction> findCompanyInstructionById(@Param("id") Long id);

    boolean existsByInstructionId(@Param("instructionId") String instructionId);

    boolean existsByInstructionIdExcludingId(
            @Param("instructionId") String instructionId,
            @Param("excludeId") Long excludeId
    );

    void insertCompanyInstruction(CompanyInstruction instruction);

    void updateCompanyInstruction(CompanyInstruction instruction);

    void deleteCompanyInstructionById(@Param("id") Long id);
}
