import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import AutoCompleteInput from '../../../../common/components/basic/AutoCompleteInput';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useGetSchoolSchoolOidMember } from '../../../../hooks/school/useGetSchoolSchoolOidMember';
import {
  defaultGetSchoolSchoolOidMemberApiForm,
  GetSchoolSchoolOidMemberApiForm,
  GetSchoolSchoolOidMemberForm,
} from '../../../../interface/school';
import { usePopup } from '../hooks/usePopup';
import HealthUtilizationRecordPopup from '../popups/HealthUtilizationRecordPopup';
import { yearChanging } from '../../../../common/utils/yearChanging';

const Top1 = ({
  day,
  setDay,
  activeTab,
}: {
  day: string;
  setDay: React.Dispatch<React.SetStateAction<string>>;
  activeTab: string;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const [selectMan, setSelectMan] =
    useState<GetSchoolSchoolOidMemberForm | null>(null);

  const { popups, openPopup, closePopup } = usePopup();

  const [memberParams, setMemberParams] =
    useState<GetSchoolSchoolOidMemberApiForm>({
      ...defaultGetSchoolSchoolOidMemberApiForm,
      year: yearChanging(day),
    });
  const { data: getSchoolSchoolOidMember } =
    useGetSchoolSchoolOidMember(memberParams);

  useEffect(() => {
    if (!school) return;
    if (!jwt) return;
    setMemberParams({
      ...memberParams,
      schoolOid: Number(school?.oid),
      schoolSub:
        school?.type === 'A'
          ? school?.mySchoolSubList?.[0]
          : String(school?.type),
    });
  }, [jwt, school]);

  useEffect(() => {
    if (activeTab === '') return;
    setMemberParams((prev) => ({
      ...prev,
      schoolSub: activeTab,
    }));
  }, [activeTab]);

  useEffect(() => {
    if (!selectMan) return;
    openPopup('healthRecord', {
      x: 1,
      y: 2,
    });
  }, [selectMan]);

  useEffect(() => {
    setMemberParams((prev) => ({
      ...prev,
      year: yearChanging(day),
    }));
  }, [day]);

  // react-select용 옵션
  const selectOptions = getSchoolSchoolOidMember?.map((value: any) => ({
    value: value.oid,
    label: `${value.type === 'W' && value.category === 'T' ? '교원 ' : value.type === 'W' && value.category === 'E' ? '직원 ' : value.classroom ? value.classroom + ' ' : '-'}${value.name}${value.gender === 'M' ? '(남)' : value.gender === 'F' ? '(여)' : ''}`,
    data: value,
  }));

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!selectMan) {
      // handleModal({
      //   isOpen: true,
      //   title: '환자 선택',
      //   contents: '환자를 선택해주세요.',
      //   type: 'alert',
      // });
      return;
    }
    openPopup('healthRecord', {
      x: e.clientX + window.scrollX,
      y: e.clientY + window.scrollY,
    });
  };

  return (
    <>
      {/** 진료 이력 팝업 */}
      {popups.healthRecord.show &&
        popups.healthRecord.position &&
        selectMan && (
          <HealthUtilizationRecordPopup
            onClose={() => {
              closePopup('healthRecord');
            }}
            // position={popups.healthRecord.position}
            patientOid={selectMan?.oid || 0}
            target={selectMan?.type || ''}
            zIndex={Number(sessionStorage.getItem('popup1'))}
            type={'popup1'}
            year={Number(yearChanging(day))}
          />
        )}
      <article className='main_top1'>
        <div className='top1_wrap'>
          <span>
            <b>{jwt?.name}</b>님
          </span>
          <p>{school?.schoolName}</p>
          <div className='input_btn_group'>
            <div className='input_date_group date_btns'>
              <span className='date_icon' />
              <SingleDatepicker
                className='my_input custom-input-form'
                placeholder='날짜 선택'
                value={day}
                onChange={(date) => {
                  setDay(dayjs(date).format('YYYY-MM-DD'));
                }}
              />
              <div className='date_control_btns_wrap'>
                <button
                  type='button'
                  className='up_btn'
                  onClick={() => {
                    setDay(dayjs(day).add(1, 'day').format('YYYY-MM-DD'));
                  }}
                ></button>
                <button
                  type='button'
                  className='down_btn'
                  onClick={() => {
                    setDay(dayjs(day).subtract(1, 'day').format('YYYY-MM-DD'));
                  }}
                ></button>
              </div>
            </div>
            <button
              className='input_btn color1 w-95px'
              onClick={() => {
                setDay(dayjs().format('YYYY-MM-DD'));
              }}
            >
              오늘 일지
            </button>
          </div>
          <div className='input_btn_group'>
            {/* <input
                        type='text'
                        className='my_input'
                        placeholder='이름을 입력해주세요.'
                      /> */}
            <AutoCompleteInput
              options={selectOptions || []}
              onSelect={(selected) => {
                if (sessionStorage.getItem('popup2')) {
                  sessionStorage.setItem('popup1', '600');
                  setSelectMan(selected ? selected.data : null);
                  return;
                }
                sessionStorage.setItem('popup1', '500');
                setSelectMan(selected ? selected.data : null);
              }}
            />
            <button
              className='input_btn color3 w-95px'
              type='button'
              onClick={(e) => handleSubmit(e)}
            >
              검색
            </button>
          </div>
        </div>
      </article>
    </>
  );
};

export default Top1;
