package com.hanahearing.customer.mapper;

import com.hanahearing.domain.Audiogram;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;


@Mapper
public interface CustomerAudiogramMapper {

    Audiogram getDefaultAudiogram(Long customerId);
    List<Audiogram> getAudiogramList(Long customerId);
    int insertAudiogram(Audiogram audiogram);
    int updateAudiogram(Audiogram audiogram);
    int deleteAudiogram(Long audiogramId);
}
