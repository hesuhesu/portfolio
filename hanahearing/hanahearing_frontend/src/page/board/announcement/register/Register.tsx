import Table from './features/Table';
import Footer from './features/Footer';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { useModal } from '../../../../common/hooks/useModal';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import {
  defaultPostBoardNoticeApiForm,
  PostBoardNoticeApiForm,
} from '../interface';
import { usePostBoardNotice } from '../hooks/usePostBoardNotice';
import {
  isDirectFranchiseCode,
  resolveFranchiseNoticeTargetBrand,
} from '../constants/noticeTargetBrandOptions';
import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';

const Register = () => {
  const { handleModal } = useModal();
  const location = useLocation();
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { data: userFranchises } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const selectedFranchise = (
    userFranchises as
      | {
          franchiseId: number;
          franchiseBrand?: string;
          franchiseCode?: string;
        }[]
      | undefined
  )?.find((item) => item.franchiseId === franchiseId);
  const franchiseBrand = selectedFranchise?.franchiseBrand;
  const isDirectFranchise = isDirectFranchiseCode(
    selectedFranchise?.franchiseCode,
  );
  const form = useForm<PostBoardNoticeApiForm>({
    defaultValues: defaultPostBoardNoticeApiForm,
  });
  const { mutate: postBoardResource } = usePostBoardNotice();

  useEffect(() => {
    const st = location.state as { franchiseId?: number } | null;
    const fid = st?.franchiseId;
    if (fid != null && Number.isFinite(Number(fid)) && Number(fid) > 0) {
      form.setValue('franchiseId', Number(fid));
    }
  }, [location.state, form]);

  const onSubmit = (data: PostBoardNoticeApiForm) => {
    if (data?.title?.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '제목을 입력해주세요!',
        type: 'error',
      });
      return;
    }
    if (data?.content?.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '내용을 입력해주세요!',
        type: 'error',
      });
      return;
    }
    if (!data?.category?.trim()) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '구분을 선택해주세요!',
        type: 'error',
      });
      return;
    }
    const needsTargetBrandPick = jwt?.role === '1' || isDirectFranchise;
    if (needsTargetBrandPick && !data?.targetBrand?.trim()) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '대상 가맹구분을 선택해주세요!',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '공지사항 등록',
      contents: '해당 내용을 저장하시겠습니까?',
      type: 'warning',
      callback: () => {
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('content', data.content);
        // 본부만 직원 제외 선택 가능, 가맹·직원은 항상 포함(false)
        const excludeStaffForApi =
          jwt?.role === '1' &&
          (data.excludeStaff === 'true' || data.excludeStaff === true);
        formData.append('excludeStaff', String(excludeStaffForApi));
        formData.append('category', data.category.trim());
        // 본부: HANA/CARE/ALL, 직영: HANA/CARE, 일반 가맹: 소속 브랜드 고정
        const targetBrandForApi =
          jwt?.role === '1' || isDirectFranchise
            ? data.targetBrand?.trim() ||
              resolveFranchiseNoticeTargetBrand(franchiseBrand)
            : resolveFranchiseNoticeTargetBrand(franchiseBrand);
        formData.append('targetBrand', targetBrandForApi);

        if (Array.isArray(data.fileList) && data.fileList.length > 0) {
          data.fileList.forEach((file) => {
            formData.append('fileList', file);
          });
        }

        const fid = data.franchiseId;
        if (fid != null && Number(fid) > 0) {
          formData.append('franchiseId', String(fid));
        }

        postBoardResource(formData);
      },
    });
  };
  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">공지사항 등록</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 등록</h3>
          </div>
          <Table />
          <Footer onSubmit={onSubmit} />
        </div>
      </div>
    </FormProvider>
  );
};

export default Register;
