package com.healingsam.angeljournal.user.admin.program.management.mapper;

import com.healingsam.angeljournal.user.domain.AdminProgramManagement;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminProgramManagementMapper {

    Optional<AdminProgramManagement> selectByMemberOid(int memberOid);

    int insertProgramManagement(AdminProgramManagement adminProgramManagement);

    int updateProgramManagement(AdminProgramManagement adminProgramManagement);

    int deleteByMemberOid(int memberOid);
}
