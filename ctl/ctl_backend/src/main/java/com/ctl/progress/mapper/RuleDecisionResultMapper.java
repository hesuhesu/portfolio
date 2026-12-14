package com.ctl.progress.mapper;

import com.ctl.common.entity.RuleDecisionResult;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface RuleDecisionResultMapper {

    void deleteByProgressStatusId(@Param("progressStatusId") Long progressStatusId);

    void insertRuleDecisionResults(@Param("results") List<RuleDecisionResult> results);
}
