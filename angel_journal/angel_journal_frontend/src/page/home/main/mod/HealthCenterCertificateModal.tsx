import dayjs from 'dayjs';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { usePutHealthRoomPassOid } from '../../../../hooks/health-room-pass/usePutHealthRoomPassOid';
import { GetDiaryLogHistorytreatmentHistory } from '../../../../interface/diary';
import { PutHealthRoomPassOidApiForm } from '../../../../interface/health-room-pass';
import { formatTime } from '../../../../common/utils/formatTime';
import { useGetFile } from '../../../../hooks/file/useGetFile';
import { globalLoadingAtom, jwtInfo } from '../../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { toJpeg } from 'html-to-image';
import { useRef } from 'react';

// 보건실 이용 확인증 모달
const HealthCenterCertificateModal = ({
  item,
  patientFlag,
}: {
  item: GetDiaryLogHistorytreatmentHistory;
  patientFlag?: string;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  // 프린트 hook
  const { printRef, handlePrint } = usePrint();

  // 범용 영수증 스타일 인쇄 설정
  const handleReceiptPrint = () => {
    handlePrint(); // 기존 프린트 함수 사용 (CSS로 스타일 제어)
  };

  const setGlobalLoading = useSetAtom(globalLoadingAtom);

  const form = useForm<PutHealthRoomPassOidApiForm>({
    defaultValues: {
      ...item?.healthRoomPass,
      usingStartTime: item?.healthRoomPass?.usingStartTime
        ? formatTime(item?.healthRoomPass?.usingStartTime)
        : null,
      usingEndTime: item?.healthRoomPass?.usingEndTime
        ? formatTime(item?.healthRoomPass?.usingEndTime)
        : null,
    },
  });

  const { data: getFile } = useGetFile({
    fileDomain: 'MEMBER',
    fileType: 'SIGN',
    parentDomainOid: Number(jwt?.['1004IlgUserOid']),
  });
  const { mutate: putHealthRoomPassOid } = usePutHealthRoomPassOid();

  const downloadRef = useRef<HTMLDivElement>(null);

  const handleDownloadJpg = async () => {
    if (!downloadRef.current) return;

    setGlobalLoading(true);

    const padding = 40;

    const rect = downloadRef.current.getBoundingClientRect();

    try {
      const dataUrl = await toJpeg(downloadRef.current, {
        quality: 0.95,
        backgroundColor: '#ffffff',
        width: rect.width + padding * 2,
        height: rect.height + padding * 2,
        style: {
          padding: `${padding}px`,
          boxSizing: 'border-box',
        },
      });

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = '보건실_이용_확인증.jpg';
      link.click();
    } catch (error) {
      console.error('JPG 다운로드 실패', error);
    } finally {
      setGlobalLoading(false);
    }
  };

  const onSubmit = (data: PutHealthRoomPassOidApiForm) => {
    putHealthRoomPassOid(data, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          handleModal({
            isOpen: true,
            title: '수정 완료',
            contents: '보건실 이용 확인증이 저장되었습니다.',
            type: 'alert',
            depth: 2,
          });
        }
      },
    });
  };

  return (
    <>
      <div className='modal_body print-area' ref={downloadRef}>
        <div className='flex_end'>
          <div className='student_info_wrap flex_row_center mb-20px'>
            {patientFlag === 'W' ? (
              <>
                <input
                  type='text'
                  className='my_input text-center'
                  style={{ width: '80px' }}
                  value={form.watch('className') === '교원' ? '교원' : '직원'}
                  readOnly
                />
                <input
                  type='text'
                  className='my_input'
                  style={{ width: '120px', marginLeft: '10px' }}
                  {...form.register('name')}
                />
              </>
            ) : (
              <>
                <input
                  type='text'
                  className='my_input text-center'
                  {...form.register('grade')}
                />
                <span>학년</span>
                <input
                  type='text'
                  className='my_input text-center'
                  {...form.register('className')}
                />
                <span>반</span>
                <input
                  type='text'
                  className='my_input'
                  {...form.register('name')}
                />
              </>
            )}
          </div>
        </div>

        <div className='input_group'>
          <span>1. 증상 및 보건실 방문 이유</span>
          <textarea
            className='my_input modal_input modal_input_multiline'
            rows={1}
            {...form.register('symptom')}
            disabled
            readOnly
          />
        </div>
        <div className='input_group'>
          <span>2. 처치 및 처방</span>
          <textarea
            className='my_input modal_input modal_input_multiline'
            rows={1}
            {...form.register('treatment')}
            disabled
            readOnly
          />
        </div>
        <div className='input_group'>
          <span>3. 이용시간</span>
          <div className='modal_card_contents_wrap2 flex_row_center'>
            <input
              type='text'
              className='my_input'
              {...form.register('usingMonth')}
            />
            <span className='t-bold mlr-4px'>월</span>
            <input
              type='text'
              className='my_input'
              {...form.register('usingDay')}
            />
            <span className='t-bold mlr-4px'>일</span>
            <div className='time_select_wrap'>
              {/* 시간 선택 input 커스텀 필요 - 라이브러리 사용? */}
              <input
                type='time'
                className='my_input w-128px time_input'
                {...form.register('usingStartTime')}
              />
              <span>-</span>
              <input
                type='time'
                className='my_input w-128px time_input'
                {...form.register('usingEndTime')}
              />
            </div>
          </div>
        </div>
        <p className='t-bold guide_text'>
          위와 같이 보건실 이용을 확인합니다.
          <br />
          증상이 호전되지 않거나 더 아플 경우 병원진료를 꼭 받기 바랍니다.
        </p>
        <span className='date-text'>{dayjs().format('YYYY년 MM월 DD일')}</span>
        <div className='sign_wrap flex_end'>
          <h6>보건교사&nbsp;</h6>
          <div className='name'></div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '30px',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <h6>{item?.treater}</h6>
            <span style={{ position: 'relative', overflow: 'visible' }}>
              <span style={{ position: 'relative', zIndex: 1 }}>(인)</span>
              {getFile && getFile[0]?.file && (
                <img
                  src={
                    getFile[0].file.startsWith('data:image')
                      ? getFile[0].file
                      : `data:image/png;base64,${getFile[0].file}`
                  }
                  alt='서명 이미지'
                  style={{
                    position: 'absolute',
                    right: '0%',
                    top: '50%',
                    transform: 'translate(0%, -50%)',
                    maxWidth: '50px',
                    width: '50px',
                    height: 'auto',
                    objectFit: 'contain',
                    pointerEvents: 'none',
                    zIndex: 2,
                    filter: 'contrast(150%) brightness(0.8) saturate(120%)',
                    mixBlendMode: 'multiply',
                  }}
                />
              )}
            </span>
          </div>
        </div>
      </div>

      <div className='modal_footer flex_end g-8px'>
        <TotalBtn
          btnText='다운로드'
          className='excel w-92px'
          onClick={handleDownloadJpg}
        />
        <TotalBtn
          btnText='인쇄'
          className='line w-92px'
          onClick={handleReceiptPrint}
        />
        <TotalBtn
          btnText='저장'
          className='color1 w-92px'
          onClick={form.handleSubmit(onSubmit)}
        />
      </div>
      <div
        ref={printRef}
        className='modal_body print-area receipt-print'
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          visibility: 'hidden',
        }}
      >
        {/* 화면과 동일하게 보이도록 제목 추가 */}
        <h2 className='print-mint-header'>보건실 이용 확인증</h2>
        <div className='flex_end'>
          <div className='student_info_wrap flex_row_center mb-20px'>
            {patientFlag === 'W' ? (
              <>
                {form.watch('className') === '교원' ? '교원' : '직원'}
                &nbsp;
                {form.watch('name')}
              </>
            ) : (
              <>
                {form.watch('grade')}
                <span>학년</span>
                {form.watch('className')}
                <span>반</span>
                {form.watch('name')}
              </>
            )}
          </div>
        </div>

        <div className='input_group'>
          <span>1. 증상 및 보건실 방문 이유</span>
          <div>{form.watch('symptom')}</div>
        </div>
        <div className='input_group'>
          <span>2. 처치 및 처방</span>
          <div>{form.watch('treatment')}</div>
        </div>
        <div className='input_group'>
          <span>3. 이용시간</span>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              flexWrap: 'nowrap',
            }}
          >
            <span style={{ whiteSpace: 'nowrap' }}>
              {form.watch('usingMonth')}월 {form.watch('usingDay')}일{' '}
              {form.watch('usingStartTime')} ~ {form.watch('usingEndTime')}
            </span>
          </div>
        </div>
        <p className='t-bold guide_text'>
          위와 같이 보건실 이용을 확인합니다.
          <br />
          증상이 호전되지 않거나 더 아플 경우 병원진료를 꼭 받기 바랍니다.
        </p>
        <span className='date-text'>{dayjs().format('YYYY년 MM월 DD일')}</span>
        <div className='sign_wrap flex_end'>
          <h6>보건교사&nbsp;</h6>
          <div className='name'></div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'visible', // 서명 이미지가 밖으로 나가도 보이게
            }}
          >
            <h6>{item?.treater}</h6>
            <span style={{ position: 'relative', overflow: 'visible' }}>
              <span style={{ position: 'relative', zIndex: 1 }}>(인)</span>
              {getFile && getFile[0]?.file && (
                <img
                  src={
                    getFile[0].file.startsWith('data:image')
                      ? getFile[0].file
                      : `data:image/png;base64,${getFile[0].file}`
                  }
                  alt='서명 이미지'
                  style={{
                    position: 'absolute',
                    left: '-5px',
                    top: '50%',
                    transform: 'translate(0%, -50%)',
                    width: '100px',
                    height: '35px',
                    objectFit: 'contain',
                    pointerEvents: 'none',
                    zIndex: 2,
                    filter: 'contrast(150%) brightness(0.8) saturate(120%)',
                    mixBlendMode: 'multiply',
                  }}
                />
              )}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default HealthCenterCertificateModal;
