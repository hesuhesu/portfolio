package com.hanahearing.user.mapper;

import com.baroservice.ws.UpdateUserInfo;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFile;
import com.hanahearing.domain.UserTermsAgreement;
import com.hanahearing.domain.enums.UserStatus;
import com.hanahearing.user.dto.FindAccountReq;
import com.hanahearing.user.dto.UpdatePasswordReq;
import com.hanahearing.user.dto.UpdateUserInfoReq;
import com.hanahearing.user.dto.UpdateUserStatusReq;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface UserMapper {
    /*로그인용*/
    Integer readUserByLoginId(@Param("loginId") String loginId);
    User getUserInfo(int userId);
    /*로그인용*/

    int findByFranchiseSTORECount(Integer franchiseId);

    Integer findFranchiseIdByUserId(Integer userId);

    User findUserByUpdatePasswordReq(UpdatePasswordReq req);
    User findById(int id);
    User findByEmail(String email);
    void updatePassword(User user);

    boolean existsByLoginId(String loginId);
    boolean existsByEmail(String email);

    List<User> readPendingUser(FindAccountReq req);
    int readPendingUserCount(FindAccountReq req);



    void insertUser(User user);
    void insertUserFranchiseMapping(@Param("userId") int userId, @Param("franchiseId") int franchiseId);
    List<User> findAllUsers();
    List<User> findUsersByStatus(UserStatus status);
//    void updateUser(User user);
    void updateUserStatus(UpdateUserStatusReq req);
    void markUserAsDeleted(int userId);
    void insertUserTermsAgreementWithSignature(UserTermsAgreement agreement);
    List<String> findPermissionsByRoleName(String roleName);

    // HQ: 가맹점주 가입 요청 조회
    List<User> findByRoleAndStatus(String role, String status);

    // STORE: 내 가맹점 직원 가입 요청 조회
    List<User> findPendingEmployeesByFranchiseIds(@Param("franchiseIds") List<Integer> franchiseIds);


    //
    List<Franchise> findFranchiseByUser(User user);


//    첨부파일

    UserFile selectUserFilesByType(@Param("userId") Long userId,
        @Param("fileType") String  fileType);


    void createUserFile(UserFile file);

    void deleteUserFilesByType(@Param("userId") Long userId,
        @Param("fileType") String  fileType);

    User selectUserById(@Param("userId") Long userId);

    Integer findStoreOwnerIdByFranchiseId(@Param("franchiseId") Integer franchiseId);

    void updateMyInfo(UpdateUserInfoReq updateUserInfo);

    int validateUserInfo(@Param("loginId") String loginId,
        @Param("email") String email,
        @Param("name") String name);

}
