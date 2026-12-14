import { useMutation } from '@tanstack/react-query';
import { PostV1GymAdmCreateApiForm } from '../../interface/stamp_admin_management';
import { postV1GymAdmCreateApi } from '../../api/stamp_admin_management';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직
export const usePostV1GymAdmCreate = () => {
  return useMutation({
    mutationFn: (data: PostV1GymAdmCreateApiForm) =>
      postV1GymAdmCreateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000)
        console.log(String(res?.data?.message)); // 성공 로직은 다음곽 같이 지정
      else console.log(String(res?.data?.message)); // 실패 시 호출할 메세지
    },
    onError: () => {},
  });
};
