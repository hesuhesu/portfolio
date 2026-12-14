package com.healingsam.angeljournal.user.health.management.method.mapper;

import com.healingsam.angeljournal.user.domain.HealthManagementMethod;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface HealthManagementMethodMapper {

    Optional<HealthManagementMethod> selectByOid(int oid);

    Optional<HealthManagementMethod> selectByDiaryLogOid(int diaryLogOid);

    int insertHealthManagementMethod(HealthManagementMethod healthManagementMethod);

    int updateHealthManagementMethod(HealthManagementMethod healthManagementMethod);
}
