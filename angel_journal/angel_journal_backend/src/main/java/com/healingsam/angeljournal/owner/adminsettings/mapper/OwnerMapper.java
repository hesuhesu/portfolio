package com.healingsam.angeljournal.owner.adminsettings.mapper;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface OwnerMapper {

    boolean checkMasterPass(String password);
}
