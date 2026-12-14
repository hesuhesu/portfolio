import Table from './features/Table';
import Footer from './features/Footer';
import { useGetBoardNoticeNoticesId } from '../hooks/useGetBoardNoticeNoticesId';
import { useParams } from 'react-router-dom';
import {
  defaultPutBoardNoticeApiForm,
  PutBoardNoticeApiForm,
} from '../interface';
import { useModal } from '../../../../common/hooks/useModal';
import { usePutBoardNoticeNoticesId } from '../hooks/usePutBoardNoticeNoticesId';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  isDirectFranchiseCode,
  resolveFranchiseNoticeTargetBrand,
} from '../constants/noticeTargetBrandOptions';
import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';

const Modify = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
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
  const lastErrorModalKey = useRef<string | null>(null);
  const form = useForm<PutBoardNoticeApiForm>({
    defaultValues: defaultPutBoardNoticeApiForm,
  });
  const { id } = useParams<{ id: string }>();
  const {
    data: getBoardNoticeNoticesId,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetBoardNoticeNoticesId(Number(id));
  const { mutate: putBoardResource } = usePutBoardNoticeNoticesId();
  useEffect(() => {
    if (getBoardNoticeNoticesId?.boardData) {
      const bd = getBoardNoticeNoticesId.boardData;
      const isHeadquarters = jwt?.role === '1';
      form.reset({
        title: bd.title,
        content: bd.content,
        excludeStaff: isHeadquarters
          ? String(bd.excludeStaff ?? false)
          : 'false',
        category:
          bd.category != null && String(bd.category).trim() !== ''
            ? String(bd.category)
            : '',
        targetBrand: isHeadquarters
          ? bd.targetBrand != null && String(bd.targetBrand).trim() !== ''
            ? String(bd.targetBrand)
            : 'ALL'
          : isDirectFranchise &&
              (bd.targetBrand === 'HANA' || bd.targetBrand === 'CARE')
            ? String(bd.targetBrand)
            : resolveFranchiseNoticeTargetBrand(franchiseBrand),
        createdAt: bd.createdAt,
      });
    }
  }, [
    getBoardNoticeNoticesId,
    jwt?.role,
    franchiseBrand,
    isDirectFranchise,
    form,
  ]);

  useEffect(() => {
    lastErrorModalKey.current = null;
  }, [id]);

  useEffect(() => {
    if (!isError || !error) return;
    const msg =
      error instanceof Error
        ? error.message
        : '공지사항을 불러오지 못했습니다.';
    const key = `${id}:${msg}`;
    if (lastErrorModalKey.current === key) return;
    lastErrorModalKey.current = key;
    handleModal({
      isOpen: true,
      title: '안내',
      contents: msg,
      type: 'error',
      closeAction: () => {
        goToNavigation('board/announcement/main', {}, false);
      },
    });
  }, [isError, error, id, handleModal, goToNavigation]);

  const onSubmit = (data: PutBoardNoticeApiForm) => {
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
      title: '공지사항 수정',
      contents: '해당 내용을 수정하시겠습니까?',
      type: 'warning',
      callback: () => {
        const formData = new FormData();

        formData.append('title', data.title);
        formData.append('content', data.content);
        const excludeStaffForApi =
          jwt?.role === '1' &&
          (data.excludeStaff === 'true' || data.excludeStaff === true);
        formData.append('excludeStaff', String(excludeStaffForApi));
        formData.append('category', data.category.trim());
        // 본부: 선택값, 직영: HANA/CARE, 일반 가맹: 소속 브랜드 고정
        if (jwt?.role === '1' && data.targetBrand?.trim()) {
          formData.append('targetBrand', data.targetBrand.trim());
        } else if (isDirectFranchise && data.targetBrand?.trim()) {
          formData.append('targetBrand', data.targetBrand.trim());
        } else if (jwt?.role !== '1') {
          formData.append(
            'targetBrand',
            resolveFranchiseNoticeTargetBrand(franchiseBrand),
          );
        }

        if (
          Array.isArray(data.deleteFileKeyList) &&
          data.deleteFileKeyList.length > 0
        ) {
          data.deleteFileKeyList.forEach((key) => {
            formData.append('deleteFileKeyList', key);
          });
        }

        if (Array.isArray(data.fileList) && data.fileList.length > 0) {
          data.fileList.forEach((file) => {
            formData.append('fileList', file);
          });
        }
        putBoardResource({ id: Number(id), data: formData });
      },
    });
  };
  return (
    <FormProvider {...form}>
      <LoadingWrapper isLoading={(isLoading || isFetching) && !isError}>
        <h3 className="page_title mb-20px">공지사항 수정</h3>
        {!isError && getBoardNoticeNoticesId ? (
          <div className="card mycard mb-20px">
            <div className="card-body">
              <div className="d-flex align-items-start justify-content-between">
                <h3 className="card_heading">게시물 수정</h3>
              </div>
              <Table getBoardNoticeNoticesId={getBoardNoticeNoticesId} />
              <Footer id={String(id)} onSubmit={onSubmit} />
            </div>
          </div>
        ) : null}
      </LoadingWrapper>
    </FormProvider>
  );
};

export default Modify;
