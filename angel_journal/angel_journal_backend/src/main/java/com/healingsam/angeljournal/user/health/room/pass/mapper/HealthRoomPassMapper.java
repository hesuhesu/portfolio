package com.healingsam.angeljournal.user.health.room.pass.mapper;

import com.healingsam.angeljournal.user.domain.HealthRoomPass;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface HealthRoomPassMapper {

    Optional<HealthRoomPass> selectByOid(int oid);

    Optional<HealthRoomPass> selectByDiaryLogOid(int diaryLogOid);

    int insertHealthRoomPass(HealthRoomPass healthRoomPass);

    int updateHealthRoomPass(HealthRoomPass healthRoomPass);
}
