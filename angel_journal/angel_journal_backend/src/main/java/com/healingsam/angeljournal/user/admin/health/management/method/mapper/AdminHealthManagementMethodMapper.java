package com.healingsam.angeljournal.user.admin.health.management.method.mapper;

import com.healingsam.angeljournal.user.domain.AdminHealthManagementMethod;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminHealthManagementMethodMapper {

    Optional<AdminHealthManagementMethod> selectByOid(int oid);

    List<AdminHealthManagementMethod> selectAll(int schoolOid);

    int insert(AdminHealthManagementMethod adminHealthManagementMethod);

    int update(AdminHealthManagementMethod adminHealthManagementMethod);

    int deleteByOid(int oid);
}
