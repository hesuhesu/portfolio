package com.ctl.notification.mapper;

import com.ctl.common.entity.Notification;
import com.ctl.notification.dto.res.NotificationListItemRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface NotificationMapper {
    void insert(@Param("req") Notification notification);

    List<NotificationListItemRes> findAll(Long id);

    int read(@Param("memberId") Long memberId, @Param("notificationId") Long notificationId);

    int delete(@Param("memberId") Long memberId, @Param("notificationId") Long notificationId);
}
