package com.ctl.declaration.prevalidation.mapper;

import com.ctl.common.entity.DeclarationPrevalidation;
import com.ctl.common.entity.DeclarationPrevalidationItem;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DeclarationPrevalidationMapper {

    void deleteItemsByProgressStatusId(@Param("progressStatusId") Long progressStatusId);

    void deleteByProgressStatusId(@Param("progressStatusId") Long progressStatusId);

    void insert(DeclarationPrevalidation entity);

    void insertItem(DeclarationPrevalidationItem item);

    DeclarationPrevalidation findByProgressStatusId(@Param("progressStatusId") Long progressStatusId);

    List<DeclarationPrevalidationItem> findItemsByPrevalidationId(@Param("prevalidationId") Long prevalidationId);
}
