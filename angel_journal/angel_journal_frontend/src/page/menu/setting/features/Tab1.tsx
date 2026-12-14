import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useAtomValue } from 'jotai';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { schoolInfo } from '../../../../common/state';
import { useGetAdminProgramManagement } from '../../../../hooks/admin-program-management/useGetAdminProgramManagement';
import { usePatchAdminProgramManagement } from '../../../../hooks/admin-program-management/usePatchAdminProgramManagementOid';
import { defaultPatchAdminProgramManagementApiForm } from '../../../../interface/admin-program-management';
import SelectBox from '../../../../common/components/basic/SelectBox';
import {
  defaultPostDiaryLogTransferApiForm,
  PostDiaryLogTransferApiForm,
} from '../../../../interface/diary';
import { usePostDiaryLogTransfer } from '../../../../hooks/diary/usePostDiaryLogTransfer';
import { schoolTypeMap } from '../../../../common/types';
import { maskName } from '../../../../common/utils/maskName';

export interface PatchAdminProgramManagementOidApiForm {
  oid: number | null;
  type: string; // BODY_MAP, LOG_POPUP, TIME, SORT
  schoolOid: number | null;
  bodyMapYn: string;
  logPopupYn: string;
  entryOffsetMin: number;
  exitOffsetMin: number;
  exitOffsetYn: string;
  exitTimeYn: string;
  studentRegistSort: string;
  employeeRegistSort: string;
}

const Tab1 = () => {
  const school = useAtomValue(schoolInfo);
  const { data: getAdminProgramManagement } = useGetAdminProgramManagement(
    school?.oid ?? null,
  );
  const { mutate: patchAdminProgramManagementOid } =
    usePatchAdminProgramManagement(2);

  const { register, watch, setValue, handleSubmit } =
    useForm<PatchAdminProgramManagementOidApiForm>({
      defaultValues: defaultPatchAdminProgramManagementApiForm,
    });
  const form = useForm<PostDiaryLogTransferApiForm>({
    defaultValues: {
      ...defaultPostDiaryLogTransferApiForm,
      schoolOid: school?.oid,
      schoolSub: school?.mySchoolSubList[0] ?? '',
    },
  });

  const { mutate: postDiaryLogTransfer } = usePostDiaryLogTransfer();

  useEffect(() => {
    if (!school) return;
    form.setValue('schoolSub', school.mySchoolSubList[0]);
    form.setValue('schoolOid', school.oid);
  }, [school]);

  const type = form.watch('type');
  useEffect(() => {
    if (type === 'GYUTAE') {
      form.setValue('gyutaeCount', '20');
      form.setValue('hasSmileTime', null);
    } else if (type === 'SMILE') {
      form.setValue('gyutaeCount', null);
      form.setValue('hasSmileTime', 'true');
    }
  }, [type]);

  const schoolType = school?.mySchoolSubList?.map((item) => ({
    value: item,
    label: schoolTypeMap[item as keyof typeof schoolTypeMap],
  }));

  useEffect(() => {
    if (getAdminProgramManagement) {
      setValue('oid', getAdminProgramManagement.oid ?? null);
      setValue('bodyMapYn', getAdminProgramManagement.bodyMapYn || 'N');
      setValue('logPopupYn', getAdminProgramManagement.logPopupYn || 'N');
      setValue('entryOffsetMin', getAdminProgramManagement.entryOffsetMin || 0);
      setValue('exitOffsetMin', getAdminProgramManagement.exitOffsetMin || 0);
      setValue('exitOffsetYn', getAdminProgramManagement.exitOffsetYn || 'Y');
      setValue('exitTimeYn', getAdminProgramManagement.exitTimeYn || 'Y');
      setValue(
        'studentRegistSort',
        String(getAdminProgramManagement.studentRegistSort) ?? '0',
      );
      setValue(
        'employeeRegistSort',
        String(getAdminProgramManagement.employeeRegistSort) ?? '0',
      );
    }
  }, [getAdminProgramManagement, setValue]);

  const onSubmit = (formData: PatchAdminProgramManagementOidApiForm) => {
    patchAdminProgramManagementOid({
      ...formData,
    });
  };

  const formValues = watch();

  const handleTransfer = () => {
    postDiaryLogTransfer(form.getValues());
  };

  // 파일 선택 input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 파일 업로드 버튼
  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  // 파일 선택 처리
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // react-hook-form 에 값 저장
    form.setValue('file', file);
  };

  // 파일 → base64
  const convertFileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  return (
    <>
      <h3 className='title mb-25px'>프로그램 관리</h3>
      {/* 인체도 사용 설정 */}
      <div className='bg_wrap mb-20px'>
        <h5 className='sub_title underline mb-21px'>
          인체도 사용 설정<span>인체도 사용 시 원클릭 등록</span>
        </h5>
        <div className='flex_row_between'>
          <div className='flex_row'>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  value='Y'
                  {...register('bodyMapYn')}
                  id='op1'
                />
                <label htmlFor='op1'>인체도 사용</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  value='N'
                  {...register('bodyMapYn')}
                  id='op2'
                />
                <label htmlFor='op2'>인체도 미사용</label>
              </div>
            </div>
            <div className='guide_text_wrap2 me-30px'>
              <div className='guide_icon2'></div>
              <p>
                인체도 사용 시 외상, 근골격계, 피부피하계의 상처 부위 및
                치과계통의 위치를 빠르게 선택할 수 있습니다.
              </p>
            </div>
          </div>
          <TotalBtn
            btnText='저장'
            className='color1 w-77px h-38px'
            onClick={() => {
              setValue('type', 'BODY_MAP');
              handleSubmit(onSubmit)();
            }}
          />
        </div>
      </div>
      {/* 보건이용기록 팝업 */}
      <div className='bg_wrap mb-20px'>
        <h5 className='sub_title underline mb-21px'>
          보건이용기록 팝업표시 유무<span>이용자 과거 이력 팝업 관리</span>
        </h5>
        <div className='flex_row_between'>
          <div className='flex_row'>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  value='Y'
                  {...register('logPopupYn')}
                  id='op3'
                />
                <label htmlFor='op3'>표시</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  value='N'
                  {...register('logPopupYn')}
                  id='op4'
                />
                <label htmlFor='op4'>미표시</label>
              </div>
            </div>
            <div className='guide_text_wrap2 me-30px'>
              <div className='guide_icon2'></div>
              <p>건강상태의 활성화 설정페이지에서도 적용됩니다.</p>
            </div>
          </div>
          <TotalBtn
            btnText='저장'
            className='color1 w-77px h-38px'
            onClick={() => {
              setValue('type', 'LOG_POPUP');
              handleSubmit(onSubmit)();
            }}
          />
        </div>
      </div>
      <input
        type='file'
        accept='.xlsx,.xls,.csv'
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      {/** 타사 일지 */}
      <div className='bg_wrap mb-20px'>
        <h5 className='sub_title underline mb-15px'>
          타사 일지 이관
          <span>다른 보건일지의 데이터를 천사일지로 이관</span>
        </h5>
        <div className='flex_row_between'>
          <div className='flex_row'>
            <div className='text_row_wrap'>
              <span className='text_title mr-24px'>타 보건 일지</span>
              <SelectBox
                control={form.control}
                name='schoolSub'
                className='w-120px'
                list={schoolType}
                placeholder='선택하세요'
              />
              <SelectBox
                control={form.control}
                name='type'
                className='w-140px ml-5px'
                list={[
                  { value: 'GYUTAE', label: maskName('규태맘') },
                  { value: 'SMILE', label: maskName('스마일') }, // 스마일 보건
                ]}
                placeholder='선택하세요'
              />
              {form.watch('type') === 'GYUTAE' && (
                <SelectBox
                  control={form.control}
                  name='gyutaeCount'
                  className='w-px ml-5px'
                  list={[
                    { value: '20', label: '20' },
                    { value: '30', label: '30' },
                    { value: '60', label: '60' },
                  ]}
                  placeholder='선택하세요'
                />
              )}
              {form.watch('type') === 'SMILE' && (
                <SelectBox
                  control={form.control}
                  name='hasSmileTime'
                  className='w-110px ml-5px'
                  list={[
                    { value: 'true', label: '사용' },
                    { value: 'false', label: '미사용' },
                  ]}
                  placeholder='선택하세요'
                />
              )}
            </div>
            <div className='guide_text_wrap2 me-30px'>
              <div className='guide_icon2'></div>
              <p>타 보건일지 기록을 천사일지로 이관할 수 있습니다.</p>
            </div>
          </div>
          <div className='flex_end_end'>
            <TotalBtn
              btnText='파일첨부'
              className='line w-90px h-38px'
              onClick={handleUpload}
            />
            <TotalBtn
              btnText='가져오기'
              className='color1 w-90px h-38px ml-10px'
              disabled={!form.watch('file')}
              onClick={handleTransfer}
            />
          </div>
        </div>
      </div>
      {/* 입/퇴실 시간 자동설정 */}
      <div className='bg_wrap mb-20px'>
        <h5 className='sub_title underline mb-15px'>
          입/퇴실 시간 자동설정
          <span>
            입실 및 퇴실시간이 일지 기록 화면에 나타나는 시간의 기준을
            설정합니다.
          </span>
        </h5>
        <div className='text_row_wrap mb-10px'>
          <span className='text_title mr-15px'>입실시간</span>
          <span className='flex_row_center input_add_text'>
            일지작성 시작
            <input
              type='number'
              {...register('entryOffsetMin')}
              className='my_input w-50px h-44px'
            />
            분 전
          </span>
          <span className='explain_text'>
            예) 입실시간 : 일지작성 시간이 12시 10분인 경우 작성기준을 5분
            전으로 설정하면, 입실시간은 12시 05분으로 자동 입력됩니다.
          </span>
        </div>
        <div className='flex_row_between'>
          <div className='text_row_wrap'>
            <span className='text_title mr-15px'>퇴실시간</span>
            <span className='flex_row_center input_add_text'>
              일지작성 시작
              <input
                type='number'
                {...register('exitOffsetMin')}
                className='my_input w-50px h-44px'
                disabled={formValues.exitTimeYn === 'N'}
                value={
                  formValues.exitTimeYn === 'N' ? 0 : formValues.exitOffsetMin
                }
                onChange={(e) =>
                  setValue('exitOffsetMin', Number(e.target.value))
                }
              />
              분 후 퇴실
            </span>
            <div className='checkbox_group me-15px'>
              <input
                type='checkbox'
                checked={formValues.exitTimeYn === 'N'}
                onChange={(e) => {
                  const isDisabled = e.target.checked;
                  setValue('exitTimeYn', isDisabled ? 'N' : 'Y');
                  if (isDisabled) setValue('exitOffsetMin', 0);
                }}
                id='op5'
              />
              <label htmlFor='op5' className='login_label f-222'>
                사용안함
              </label>
            </div>

            <div className='guide_text_wrap2 me-30px'>
              <div className='guide_icon2'></div>
              <p>일지 작성 시 퇴실 시간을 직접 입력(수정) 할 수 있습니다.</p>
            </div>
          </div>
          <div className='flex_end_end'>
            <TotalBtn
              btnText='저장'
              className='color1 w-77px h-38px'
              onClick={() => {
                setValue('type', 'TIME');
                handleSubmit(onSubmit)();
              }}
            />
          </div>
        </div>
      </div>
      {/* 정렬설정 */}
      <div className='bg_wrap'>
        <h5 className='sub_title underline mb-31px'>
          정렬설정<span>순서 정렬 관리</span>
        </h5>
        <div className='text_row_wrap mb-15px w-293-b'>
          <span className='text_title mr-15px'>학생/요보호 등록</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input
                type='radio'
                value={0}
                {...register('studentRegistSort')}
                id='op6'
              />
              <label htmlFor='op6'>번호순</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                value={1}
                {...register('studentRegistSort')}
                id='op7'
              />
              <label htmlFor='op7'>이름순</label>
            </div>
          </div>
        </div>
        <div className='flex_row_between'>
          <div className='text_row_wrap w-293-b'>
            <span className='text_title mr-15px'>교직원 등록 및 현황</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  value={0}
                  {...register('employeeRegistSort')}
                  id='op8'
                />
                <label htmlFor='op8'>등록순</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  value={1}
                  {...register('employeeRegistSort')}
                  id='op9'
                />
                <label htmlFor='op9'>이름순</label>
              </div>
            </div>
          </div>
          <div className='flex_end_end'>
            <TotalBtn
              btnText='저장'
              className='color1 w-77px h-38px'
              onClick={() => {
                setValue('type', 'SORT');
                handleSubmit(onSubmit)();
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Tab1;
