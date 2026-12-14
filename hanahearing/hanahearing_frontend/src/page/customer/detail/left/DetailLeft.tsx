import { useAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { franchiseIdAtom } from '../../../../common/state';
import Default from './default/Default';
import { GetCustomerCustomerIdForm as DefaultGetCustomerCustomerIdForm } from './default/interface';
import { GetCustomerCustomerIdForm as ModifyGetCustomerCustomerIdForm } from './modify/interface';
import Modify from './modify/Modify';

type CompatibleGetCustomerCustomerIdForm = DefaultGetCustomerCustomerIdForm &
  Partial<ModifyGetCustomerCustomerIdForm>;

export default function DetailLeft({
  getCustomerCustomerId,
  editMode,
  setEditMode,
}: {
  getCustomerCustomerId: CompatibleGetCustomerCustomerIdForm;
  editMode: boolean;
  setEditMode: (editMode: boolean) => void;
}) {
  const [, setFranchiseId] = useAtom(franchiseIdAtom);
  const [previewUrls, setPreviewUrls] = useState<Record<number, string>>({});

  const triedIdsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    // 이미지 중복 api 방지용 공통 로직
    if (
      !getCustomerCustomerId?.customerHearingAidList ||
      getCustomerCustomerId.customerHearingAidList.length === 0
    )
      return;

    getCustomerCustomerId.customerHearingAidList.forEach(async (hearingAid) => {
      const id =
        hearingAid.customerHearingAidId ?? hearingAid.experienceDetailId;
      if (id === undefined) return;

      // 이미 시도한 경우 패스
      if (triedIdsRef.current.has(id)) return;
      triedIdsRef.current.add(id);

      const fileKey =
        hearingAid?.productDetailData?.filesByType?.THUMBNAIL?.[0]?.fileKey;

      if (!fileKey) {
        setPreviewUrls((prev) => ({ ...prev, [id]: '' }));
        return;
      }

      const url = `${process.env.REACT_APP_FILE_SERVER_URL}/product/${fileKey}`;
      try {
        const response = await fetch(url);
        if (!response.ok) {
          setPreviewUrls((prev) => ({ ...prev, [id]: '' }));
          return;
        }

        const blob = await response.blob();
        if (!blob || blob.size === 0) {
          setPreviewUrls((prev) => ({ ...prev, [id]: '' }));
          return;
        }

        const objectUrl = URL.createObjectURL(blob);
        setPreviewUrls((prev) => ({ ...prev, [id]: objectUrl || '' }));
      } catch (error) {
        console.error(`보청기 ID ${id} 이미지 fetch 실패:`, error);
        setPreviewUrls((prev) => ({ ...prev, [id]: '' }));
      }
    });
  }, [getCustomerCustomerId]);

  useEffect(() => {
    return () => {
      Object.values(previewUrls).forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, []);

  useEffect(() => {
    if (!getCustomerCustomerId) return;
    const nextFid = getCustomerCustomerId?.customerInfo?.franchiseId;
    // []·undefined·비숫자면 헤더 atom을 건드리지 않음 (목록 복귀 시 enabled:false 방지)
    if (typeof nextFid !== 'number' || !Number.isFinite(nextFid)) return;
    setFranchiseId(nextFid);
  }, [getCustomerCustomerId]);

  return (
    <>
      {editMode ? (
        <Modify
          editMode={editMode}
          setEditMode={setEditMode}
          getCustomerCustomerId={getCustomerCustomerId}
          previewUrls={previewUrls}
        />
      ) : (
        <Default
          setEditMode={setEditMode}
          getCustomerCustomerId={getCustomerCustomerId}
          previewUrls={previewUrls}
        />
      )}
    </>
  );
}
