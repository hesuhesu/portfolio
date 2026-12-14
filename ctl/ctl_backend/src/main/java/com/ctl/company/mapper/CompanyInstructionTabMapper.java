package com.ctl.company.mapper;

import com.ctl.common.entity.Instruction;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.company.dto.res.InstructionDetailRes;
import com.ctl.company.dto.res.InstructionListItemRes;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 업체관리 요청사항(지시사항) — instruction 테이블 */
@Mapper
public interface CompanyInstructionTabMapper {

    boolean existsCompanyById(@Param("companyId") Long companyId);

    int countInstructions(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<InstructionListItemRes> findInstructions(
            @Param("companyId") Long companyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    Optional<InstructionDetailRes> findInstructionDetailById(@Param("instructionId") Long instructionId);

    Optional<Instruction> findInstructionById(@Param("instructionId") Long instructionId);

    boolean existsByInstructionIdAndCompanyId(
            @Param("instructionId") String instructionId,
            @Param("companyId") Long companyId
    );

    boolean existsByInstructionIdAndCompanyIdExcludingId(
            @Param("instructionId") String instructionId,
            @Param("companyId") Long companyId,
            @Param("excludeId") Long excludeId
    );

    void insertInstruction(Instruction instruction);

    void updateInstruction(Instruction instruction);

    void deleteInstructionById(@Param("instructionId") Long instructionId);
}
