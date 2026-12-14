import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useDaumPostcode } from '../../../../common/hooks/useDaumPostCode';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolTypeMap } from '../../../../common/types';
import { usePutOwnerAdminSettingsSchoolSchoolsSchoolOid } from '../../../../hooks/owner-admin-settings/usePutOwnerAdminSettingsSchoolSchoolsSchoolOid';
import {
  GetOwnerAdminSettingsSchoolSearchFormData,
  PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm,
} from '../../../../interface/owner-admin-settings';
import { useAtomValue } from 'jotai';
import { regionInfo } from '../../../../common/state';

const ModifySchoolModal = ({
  data,
  isOpen,
  onClose,
}: {
  data: GetOwnerAdminSettingsSchoolSearchFormData;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const region = useAtomValue(regionInfo);
  const { handleModal } = useModal();

  const [schoolSub, setSchoolSub] = useState<string[]>([]);

  const form = useForm<PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm>({
    defaultValues: data,
  });

  const regionList = region.map((r) => ({
    value: r.codeValue,
    label: r.codeValue,
  }));

  const type = form.watch('type');

  useEffect(() => {
    if (type !== 'A') {
      setSchoolSub([]);
    }
  }, [type]);

  useEffect(() => {
    if (data?.schoolSub && typeof data.schoolSub === 'string') {
      setSchoolSub(
        data.schoolSub
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean),
      );
    } else {
      setSchoolSub([]);
    }
  }, [data]);

  const { mutate: putOwnerAdminSettingsSchoolSchoolsSchoolOid } =
    usePutOwnerAdminSettingsSchoolSchoolsSchoolOid();

  const handleDaumPost = useDaumPostcode({
    setValue: form.setValue,
    postalCodeField: 'zip',
    addressField: 'addr1',
  });

  const onSubmit = (
    formData: PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm,
  ) => {
    const payload = {
      ...formData,
      schoolSub: type === 'A' ? schoolSub.join(',') : null,
    };

    handleModal({
      isOpen: true,
      title: '알림',
      contents: '학교를 수정하시겠습니까?',
      type: 'select',
      callback: () => {
        putOwnerAdminSettingsSchoolSchoolsSchoolOid(
          { ...payload, schoolOid: Number(data.oid) },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                onClose();
              }
            },
          },
        );
      },
    });
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title='학교정보' onClose={onClose} />

        <div className='modal_body'>
          <div className='input_group'>
            <span>
              학교명<span className='required'>*</span>
            </span>
            {/* <SelectBox
              control={form.control}
              name='schoolList.0.schoolOid'
              placeholder='학교를 선택해주세요.'
              list={data.schoolList.map((school) => ({
                value: String(school.oid),
                label: school.schoolName,
              }))}
            /> */}
            <input
              type='text'
              className='my_input'
              {...form.register('schoolName')}
            />
          </div>
          {/* <div className='input_group'>
            <span>
              사업자번호<span className='required'>*</span>
            </span>
            <input
              type='text'
              className='my_input'
              {...form.register('businessNum')}
            />
          </div> */}
          {/* <div className='input_group'>
            <span>비밀번호</span>
            <input
              type='password'
              className='my_input'
              placeholder='변경하는 경우에만 입력하세요.'
              {...form.register('password')}
            />
          </div> */}
          <div className='input_group'>
            <span>
              학교급<span className='required'>*</span>
            </span>
            <SelectBox
              control={form.control}
              name='type'
              placeholder='학교를 선택해주세요.'
              list={Object.entries(schoolTypeMap).map(([value, label]) => ({
                value,
                label,
              }))}
            />
            {type === 'A' && (
              <CombinedSchoolCheckbox
                value={schoolSub}
                onChange={setSchoolSub}
              />
            )}
          </div>
          <div className='input_group'>
            <span>
              주소<span className='required'>*</span>
            </span>
            <div className='input_btn_group'>
              <input
                type='text'
                className='my_input postal_code'
                placeholder='우편번호'
                value={form.watch('zip') || ''}
                disabled
              />
              <input
                type='text'
                className='my_input'
                placeholder='주소를 검색해주세요.'
                value={form.watch('addr1') || ''}
                disabled
              />
              <button
                type='button'
                className='input_btn color2'
                onClick={handleDaumPost}
              >
                검색
              </button>
            </div>
            <input
              type='text'
              className='my_input mt-10px'
              placeholder='상세주소를 입력해주세요.'
              {...form.register('addr2')}
            />
          </div>
          <div className='input_group'>
            <div className='input_group'>
              <span>
                지역 / 지역(구)<span className='required'>*</span>
              </span>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                }}
              >
                <SelectBox
                  control={form.control}
                  name='region01'
                  className='w-150px'
                  list={regionList}
                />
                <input
                  type='text'
                  className='my_input postal_code ml-10px'
                  placeholder='금천구'
                  {...form.register('region02')}
                />
              </div>
            </div>
          </div>

          <div className='flex_end g-10px mt-40px'>
            <TotalBtn
              btnText='취소'
              className='line w-92px h-46px'
              onClick={onClose}
            />
            <TotalBtn
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
              onClick={form.handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default ModifySchoolModal;

const combinedSchoolOptions = {
  K: '유치원',
  E: '초등학교',
  M: '중학교',
  H: '고등학교',
  S: '특수학교',
  C: '사업체',
};
const CombinedSchoolCheckbox = ({
  value,
  onChange,
}: {
  value: string[];
  onChange: (v: string[]) => void;
}) => {
  const toggle = (key: string) => {
    onChange(
      value.includes(key) ? value.filter((v) => v !== key) : [...value, key],
    );
  };

  return (
    <div className='checkbox_wrap'>
      {Object.entries(combinedSchoolOptions).map(([key, label]) => (
        <label key={key}>
          <input
            className='my_checkbox'
            type='checkbox'
            checked={value.includes(key)}
            onChange={() => toggle(key)}
          />
          <span className='ml-5px'>{label}</span>
        </label>
      ))}
    </div>
  );
};
