package com.ctl.company.mapper;

import com.ctl.common.entity.PartMaster;
import com.ctl.common.entity.PartMasterColumnDef;
import com.ctl.common.entity.PartMasterRow;
import com.ctl.common.entity.PartMasterValue;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.company.dto.res.PartMasterColumnRes;
import com.ctl.company.dto.res.PartMasterRowRes;
import com.ctl.company.dto.res.PartMasterRowValueRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CompanyPartMasterMapper {

    boolean existsCompanyById(@Param("companyId") Long companyId);

    Optional<PartMaster> findPartMasterByCompanyId(@Param("companyId") Long companyId);

    void insertPartMasterColumnDef(PartMasterColumnDef columnDef);

    boolean existsByPartMasterIdAndLabel(
            @Param("partMasterId") Long partMasterId,
            @Param("label") String label
    );

    boolean existsByPartMasterIdAndLabelExcludingId(
            @Param("partMasterId") Long partMasterId,
            @Param("label") String label,
            @Param("columnDefId") Long columnDefId
    );

    Optional<PartMasterColumnRes> findColumnResById(
            @Param("partMasterId") Long partMasterId,
            @Param("columnDefId") Long columnDefId
    );

    void updatePartMasterColumnDef(PartMasterColumnDef columnDef);

    int countNonNullValuesByColumnDefId(@Param("columnDefId") Long columnDefId);

    int deleteValuesByColumnDefId(@Param("columnDefId") Long columnDefId);

    int deleteColumnDefById(
            @Param("partMasterId") Long partMasterId,
            @Param("columnDefId") Long columnDefId
    );

    List<PartMasterColumnRes> findColumnResByIds(@Param("ids") List<Long> ids);

    List<PartMasterColumnRes> findColumnsByPartMasterId(@Param("partMasterId") Long partMasterId);

    void insertPartMasterRow(PartMasterRow row);

    void insertPartMasterValues(@Param("values") List<PartMasterValue> values);

    void updatePartMasterRow(PartMasterRow row);

    void upsertPartMasterValue(PartMasterValue value);

    int deletePartMasterRowById(
            @Param("partMasterId") Long partMasterId,
            @Param("rowId") Long rowId
    );

    Optional<PartMasterRowRes> findRowResById(
            @Param("partMasterId") Long partMasterId,
            @Param("rowId") Long rowId
    );

    List<PartMasterRowValueRes> findRowValueResByRowId(@Param("rowId") Long rowId);

    int countRowsByPartMasterId(
            @Param("partMasterId") Long partMasterId,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<PartMasterRowRes> findRowsByPartMasterId(
            @Param("partMasterId") Long partMasterId,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size
    );

    List<PartMasterRowValueRes> findRowValueResByRowIds(@Param("rowIds") List<Long> rowIds);
}
