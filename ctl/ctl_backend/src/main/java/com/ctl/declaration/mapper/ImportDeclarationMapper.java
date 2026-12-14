package com.ctl.declaration.mapper;

import com.ctl.common.entity.ImportDeclarationFile;
import com.ctl.common.entity.ImportDeclarationHeader;
import com.ctl.common.entity.ImportDeclarationLine;
import com.ctl.common.entity.ImportDeclarationSpec;
import com.ctl.declaration.dto.ImportDeclarationListSearchCondition;
import com.ctl.declaration.dto.res.ImportDeclarationListItemRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportDeclarationMapper {

    int insertFile(ImportDeclarationFile file);

    int insertHeader(ImportDeclarationHeader header);

    int insertLine(ImportDeclarationLine line);

    int insertSpec(ImportDeclarationSpec spec);

    ImportDeclarationSpec findSpecByKey(
            @Param("managementNo") String managementNo,
            @Param("lineNo") String lineNo,
            @Param("rowNo") String rowNo
    );

    int countImportDeclarations(@Param("condition") ImportDeclarationListSearchCondition condition);

    List<ImportDeclarationListItemRes> findImportDeclarations(
            @Param("condition") ImportDeclarationListSearchCondition condition,
            @Param("offset") int offset,
            @Param("size") int size
    );

    int deleteHeaderByKey(
            @Param("managementNo") String managementNo,
            @Param("lineNo") String lineNo,
            @Param("rowNo") String rowNo
    );

    int deleteLineByKey(
            @Param("managementNo") String managementNo,
            @Param("lineNo") String lineNo,
            @Param("rowNo") String rowNo
    );

    int deleteSpecByKey(
            @Param("managementNo") String managementNo,
            @Param("lineNo") String lineNo,
            @Param("rowNo") String rowNo
    );
}
