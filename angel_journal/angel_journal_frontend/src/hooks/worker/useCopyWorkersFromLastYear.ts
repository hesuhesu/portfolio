import { useMutation, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getWorkerApi, postWorkerApi } from '../../api/worker';
import { useModal } from '../../common/hooks/useModal';
import { GetWorkerForm, PostWorkerApiForm } from '../../interface/worker';

interface CopyParams {
  schoolOid: number;
  toYear: string;
  fromYear?: string;
}

function buildKey(w: { category?: string; department?: string; name?: string; gender?: string }) {
  return [
    (w.category ?? '').trim(),
    (w.department ?? '').trim(),
    (w.name ?? '').trim(),
    (w.gender ?? '').trim(),
  ].join('|');
}

export const useCopyWorkersFromLastYear = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async ({ schoolOid, toYear, fromYear }: CopyParams) => {
      const srcYear =
        fromYear ??
        String(Number(toYear) - 1); // 기본 전년도

      // 전년도/올해 데이터 조회
      const [prevRes, currRes] = await Promise.all([
        getWorkerApi({
          schoolOid,
          year: srcYear,
          target: '',
          name: '',
          state: '',
        }),
        getWorkerApi({
          schoolOid,
          year: toYear,
          target: '',
          name: '',
          state: '',
        }),
      ]);

      const prevList: GetWorkerForm[] = prevRes?.data?.result ?? [];
      const currList: GetWorkerForm[] = currRes?.data?.result ?? [];

      // 중복 키셋(올해)
      const currKeySet = new Set(currList.map((w) => buildKey(w)));

      // 복사 대상(올해에 없는 전년도 항목)
      const candidates = prevList.filter((w) => !currKeySet.has(buildKey(w)));

      // 등록 payload
      const payload: PostWorkerApiForm[] = candidates.map((w) => ({
        schoolOid,
        category: (w.category ?? '') as any,
        idfyNo: w.idfyNo ?? '',
        name: w.name ?? '',
        gender: (w.gender ?? 'M') as 'M' | 'F',
        tocareYn: (w.tocareYn ?? 'N') === 'Y',
        year: toYear,
        caution: w.caution ?? '',
        healthMemo: w.healthMemo ?? '',
        type: typeof w.type === 'number' ? w.type : 0,
        class: w.department ?? '',
        className: w.department ?? '',
        department: w.department ?? '',
      }));

      if (payload.length === 0) {
        return { created: 0, skipped: prevList.length };
      }

      const res = await postWorkerApi({ list: payload } as any);
      const isOk = String(res?.data?.code) === '0000' && res?.status === 200;

      if (!isOk) {
        throw new Error(res?.data?.message ?? '교직원 복사에 실패했습니다.');
      }
      return { created: payload.length, skipped: prevList.length - payload.length };
    },
    onSuccess: (result) => {
      qc.invalidateQueries({ queryKey: ['getWorker'] });
      qc.invalidateQueries({ queryKey: ['getWorkerCount'] });
      const msg =
        result.created > 0
          ? `복사가 완료되었습니다.\n신규: ${result.created}명, 건너뜀: ${result.skipped}명`
          : '복사할 신규 항목이 없습니다.';
      handleModal({
        isOpen: true,
        title: '작년 명단 복사',
        contents: msg,
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        title: '작년 명단 복사',
        contents: err?.message ?? '작년 명단 복사에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};

