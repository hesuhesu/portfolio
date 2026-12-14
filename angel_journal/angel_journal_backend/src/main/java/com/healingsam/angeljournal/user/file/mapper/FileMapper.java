package com.healingsam.angeljournal.user.file.mapper;

import com.healingsam.angeljournal.user.domain.DiaryLogFile;
import com.healingsam.angeljournal.user.file.dto.req.File;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface FileMapper {

    Optional<File> selectByOid(String table, String parentColumn, int oid);

    List<File> selectByOidList(String table, String parentColumn, List<Integer> oidList);

    List<File> selectByParentDomainOid(String parentColumn, String table, int oid);

    List<FileRes> selectFileList(String table, String parentColumn, FileType fileType,
        int parentDomainOid);

    int countByParentAndType(@Param("table") String table,
        @Param("parentColumn") String parentColumn,
        @Param("parentDomainOid") int parentDomainOid,
        @Param("fileType") FileType fileType);

    Optional<Object> selectPrentDomain(String table, int oid);

    int insertFile(String table, String parentColumn, @Param("file") File file);

    int updateFile(String table, int oid, File file);

    int deleteByOid(String table, String parentColumn, int oid);

    int deleteByOidList(String table, String parentColumn, List<Integer> oidList);
}
