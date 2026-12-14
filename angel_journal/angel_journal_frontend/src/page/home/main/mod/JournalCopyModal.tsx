import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { Row } from '../features/Right/TabContainer';
import {
  defaultPostDiaryLogMoveApiForm,
  PostDiaryLogMoveApiForm,
} from '../../../../interface/diary';
import { useModal } from '../../../../common/hooks/useModal';
import dayjs from 'dayjs';
import { useQueryParam } from '../../../../common/hooks/useQueryParam';
import { usePostDiaryLogMove } from '../../../../hooks/diary/usePostDiaryLogMove';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

const JournalCopyModal = ({
  rows,
  diaryOid,
}: {
  rows: Row[];
  diaryOid: number | null;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const queryDate = useQueryParam('date');
  const form = useForm<PostDiaryLogMoveApiForm>({
    defaultValues: {
      ...defaultPostDiaryLogMoveApiForm,
      schoolOid: school?.oid,
      diaryOid: diaryOid,
      memberOid: Number(jwt?.['1004IlgUserOid']),
      startDate: queryDate || dayjs().format('YYYY-MM-DD'),
    },
  });

  const today = dayjs();

  // 기준 연도 (오늘이 속한 학년도)
  const startYear = today.month() + 1 >= 3 ? today.year() : today.year() - 1;

  // 선택 가능 범위
  const minDate = dayjs(`${startYear}-03-01`);
  // 내년 2월 마지막 날 (윤년 자동 반영됨)
  const maxDate = dayjs(`${today.year() + 1}-03-01`).subtract(1, 'day');

  const { mutate: PostDiaryLogMove } = usePostDiaryLogMove();

  const onSubmit = (data: PostDiaryLogMoveApiForm) => {
    // 시작 일자가 현재 일지와 다를 때
    if (!data?.endDate || !data?.startDate) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '이동 또는 복사하실 날짜를 선택하세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }
    // 날짜가 동일할 때
    if (data?.startDate === data?.endDate) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '같은 날짜입니다. 이동 또는 복사하시겠습니까?',
        type: 'select',
        depth: 3,
        callback: () => {
          PostDiaryLogMove({ ...data, diaryOid: diaryOid });
        },
      });
      return;
    }
    if (data.startDate !== queryDate) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: `선택한 데이터가 현재 일지의 데이터가 아닙니다. 데이터가 전체 일지로 ${data.type === 'M' ? '이동' : '복사'} 됩니다. 계속 진행하시겠습니까?`,
        type: 'select',
        depth: 3,
        callback: () => {
          PostDiaryLogMove({ ...data, diaryOid: diaryOid });
        },
      });
      return;
    }
    // 선택된 기록이 없을 때
    // if (rows?.map((row) => row.selected).filter(Boolean).length === 0) {
    //   handleModal({
    //     isOpen: true,
    //     title: '확인',
    //     contents:
    //       '기록을 선택하지 않으면\n전체 기록이 복사(이동) 됩니다.\n전체 기록을 복사(이동) 하시겠습니까?',
    //     type: 'select',
    //     depth: 2,
    //     callback: () => {
    //       PostDiaryLogMove({ ...data, diaryOid: diaryOid });
    //     },
    //   });
    //   return;
    // } else {}
    if (rows?.map((row) => row.selected).filter(Boolean).length === 0) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: `선택한 기록을 ${data.type === 'M' ? '이동' : '복사'} 하시겠습니까?`,
        type: 'select',
        depth: 3,
        callback: () => {
          PostDiaryLogMove({
            ...data,
            diaryLogOidList: rows
              ?.map((row) => row.diaryLogOid)
              .filter((id): id is number => id !== null && id !== undefined),
          });
        },
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '확인',
      contents: `선택한 기록을 ${data.type === 'M' ? '이동' : '복사'} 하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        PostDiaryLogMove({
          ...data,
          diaryLogOidList: rows
            .filter((row) => row.selected)
            .map((row) => row.diaryLogOid)
            .filter((id): id is number => id !== null && id !== undefined),
        });
      },
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className='modal_body'>
        <div className='input_group'>
          <span className='mb-0px'>일지 이동/복사</span>
          <div className='checkbox_wrap'>
            <div className='checkbox_group '>
              <input
                type='checkbox'
                className='my_checkbox'
                id='jcm_op1'
                checked={form.watch('type') === 'M'}
                onChange={() => form.setValue('type', 'M')}
              />
              <label
                htmlFor='jcm_op1'
                className='login_label'
                onClick={() => form.setValue('type', 'M')}
              >
                이동
              </label>
            </div>
            <div className='checkbox_group'>
              <input
                type='checkbox'
                className='my_checkbox'
                id='jcm_op2'
                checked={form.watch('type') === 'C'}
                onChange={() => form.setValue('type', 'C')}
              />
              <label
                htmlFor='jcm_op2'
                className='login_label'
                onClick={() => form.setValue('type', 'C')}
              >
                복사
              </label>
            </div>
          </div>
        </div>
        <div className='input_group mb-0px'>
          <span>이동 또는 복사하실 날짜를 선택하세요.</span>
          <div className='flex_row_center'>
            <div className='input_date_group'>
              <span className='date_icon' />
              <SingleDatepicker
                className='my_input w-145px h-44px'
                placeholder='날짜 선택'
                value={form.watch('startDate')}
                onChange={(date) => form.setValue('startDate', date)}
                disabled
              />
            </div>
            <span className='my-5px'>{'→'}</span>
            <div className='input_date_group'>
              <span className='date_icon' />
              <SingleDatepicker
                className='my_input w-145px h-44px'
                placeholder='날짜 선택'
                value={form.watch('endDate')}
                min={minDate.format('YYYY-MM-DD')}
                max={maxDate.format('YYYY-MM-DD')}
                onChange={(date) => {
                  if (!date) return;

                  const d = dayjs(date);

                  if (d.isBefore(minDate) || d.isAfter(maxDate)) {
                    handleModal({
                      isOpen: true,
                      title: '확인',
                      contents: `${minDate.format('YYYY-MM-DD')} ~ ${maxDate.format('YYYY-MM-DD')} 사이만 선택할 수 있습니다.`,
                      type: 'alert',
                      depth: 2,
                    });

                    // ❗ 아무 것도 setValue 하지 않음
                    return;
                  }

                  form.setValue('endDate', date);
                }}
              />
            </div>
            <TotalBtn
              btnText={form.watch('type') === 'M' ? '이동' : '복사'}
              className='color1 w-64px me-10px'
              onClick={form.handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </div>
    </form>
  );
};

export default JournalCopyModal;
