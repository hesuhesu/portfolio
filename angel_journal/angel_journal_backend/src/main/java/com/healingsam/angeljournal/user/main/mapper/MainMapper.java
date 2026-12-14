package com.healingsam.angeljournal.user.main.mapper;

import com.healingsam.angeljournal.user.main.dto.res.MainRes;
import com.healingsam.angeljournal.user.main.dto.res.MainUserRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MainMapper {

    MainRes selectMainData(Integer schoolOid, String date);

    List<MainUserRes> selectUserInMain(String name, Integer schoolOid, String year,
        String schoolSub);

}
