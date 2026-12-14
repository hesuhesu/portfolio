import Modal from 'react-bootstrap/Modal';

import { useModal } from '../../../common/hooks/useModal';
import DeleteStudent from './DeleteStudent';
import { usePostV1StudentSelect } from '../../../hooks/student_management/usePostV1StudentSelect';
import { gymInfo, jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { useForm } from 'react-hook-form';
import { PostV1StudentUpdateApiForm } from '../../../interface/student_management';
import { useEffect, useMemo, useRef, useState } from 'react';
import { usePostV1StudentUpdate } from '../../../hooks/student_management/usePostV1StudentUpdate';
import { GetV1CommonNationCodeForm } from '../../../interface/common';
import { useGetV1StudentStudentPhotoView } from '../../../hooks/student_management/useGetV1StudentStudentPhotoView';
import { usePostV1PromSystemList } from '../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

interface PhotoReqData {
  gym_id: string;
  student_id: string;
  gym_user_img: string;
}

const DetailModal = ({ id, getV1CommonNationCode }: { id: string, getV1CommonNationCode: GetV1CommonNationCodeForm[] }) => {

  const { t, i18n } = useTranslation();

  const { handleModal, resetModal } = useModal();
  const showToast = useSetAtom(showToastAtom);
  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  const [memo, setMemo] = useState('');
  const [photoReqData, setPhotoReqData] = useState<PhotoReqData>({ gym_id: gym?.gymId || '', student_id: '', gym_user_img: '' });
  const { register, setValue, handleSubmit, watch, reset } = useForm<PostV1StudentUpdateApiForm>({ defaultValues: {} });

  const [danPoomOptions, setDanPoomOptions] = useState<string[]>([]);
  const [geubMap, setGeubMap] = useState<Record<string, string[]>>({});
  const { data: postV1StudentSelect } = usePostV1StudentSelect({ g_master_id: jwt?.sub || null, gym_id: gym?.gymId || null, gym_user_seq: id });
  const { data: getV1StudentStudentPhotoView } = useGetV1StudentStudentPhotoView(photoReqData);
  const { data: postV1PromSystemList } = usePostV1PromSystemList({
    gym_id: gym?.gymId ?? null,
    g_master_id: jwt?.sub ?? null,
    search_dan_yn: "N",
    search_poom_yn: "N",
    search_geub_yn: "N"
  });
  const { mutate: postV1StudentUpdate } = usePostV1StudentUpdate();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null); // 미리보기용 상태 추가
  const fileInputRef = useRef<HTMLInputElement>(null); // 숨겨진 input 참조

  const selectedDanPoom = watch('gym_user_dan');

  useEffect(() => {

    setValue('gym_user_geub', '');
  }, [selectedDanPoom]);

  useEffect(() => {
    if (!id) {
      reset(); // Modal이 닫혔다면 form 상태도 초기화
    }
  }, [id]);

  useEffect(() => {
    const info = postV1StudentSelect?.info?.[0];
    if (!info || danPoomOptions.length === 0) return;

    const dan = info.GYM_USER_DAN;
    const poom = info.GYM_USER_POOM;

    const danPoom = dan !== 0 ? dan + t('dan') : poom !== 0 ? poom + t('poom') : '';

    reset({
      g_master_id: info.G_MASTER_ID || '',
      gym_user_seq: Number(id),
      gym_id: info.GYM_ID || '',
      gym_user_name: info.GYM_USER_NAME || '',
      gym_user_brth_ymd: info.GYM_USER_BRTH_YMD || '',
      gym_user_ntn_cd: info.GYM_USER_NTN_CD || '',
      gym_user_mbl: info.GYM_USER_MBL || '',
      gym_user_eml: info.GYM_USER_EML || '',
      gym_user_entry_ymd: info.GYM_USER_ENTRY_YMD || '',
      gym_user_srvc_stts: info.GYM_USER_SRVC_STTS === 'B' ? undefined : info.GYM_USER_SRVC_STTS,
      gym_user_pmt_d: info.GYM_USER_PMT_D || '',
      gym_user_geub: String(info.GYM_USER_GEUB ?? ''),
      gym_user_dan: danPoom
    });

    setPhotoReqData({
      ...photoReqData,
      student_id: info.STUDENT_ID,
      gym_user_img: info.GYM_USER_IMG
    });

    setMemo(info.GYM_USER_MEMO || '');
  }, [postV1StudentSelect, danPoomOptions, id]);


  useEffect(() => {
    const info = postV1StudentSelect?.info?.[0];

    const hasValidImage =
      info?.GYM_USER_IMG &&
      getV1StudentStudentPhotoView instanceof Blob &&
      getV1StudentStudentPhotoView.size > 0;

    if (!hasValidImage) return;

    const url = URL.createObjectURL(getV1StudentStudentPhotoView);
    setPreviewUrl(url);

    // 확장자 분리
    const rawFileName = info.GYM_USER_IMG;
    const dotIndex = rawFileName.lastIndexOf('.');
    const extension = dotIndex !== -1 ? rawFileName.slice(dotIndex) : ''; // .jpg, .png 등

    // 언더바 기준으로 앞부분 추출
    const baseName = rawFileName.split('_')[0];

    // 최종 파일명
    const cleanFileName = `${baseName}${extension}`;

    console.log("info?.GYM_USER_IMG.split('_')[0] : ", cleanFileName);
    const file = new File(
      [getV1StudentStudentPhotoView],
      cleanFileName,
      {
        type: getV1StudentStudentPhotoView.type || 'image/jpeg',
        lastModified: Date.now(),
      }
    );
    setValue('gym_biz_reg_img_file', file);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [getV1StudentStudentPhotoView, postV1StudentSelect]);

  useEffect(() => {
    const tmpList = postV1PromSystemList?.bdg_tmp_list ?? [];

    const tempMap: Record<string, Set<string>> = {};
    const poomSet = new Set<string>();
    const danSet = new Set<string>();

    const noDanPoomSet = new Set<string>();

    tmpList.forEach((item: any) => {
      const { DAN, POOM, GEUB } = item;

      if (DAN > 0) {
        const key = `${DAN}${t('dan')}`;
        danSet.add(key);
        if (!tempMap[key]) tempMap[key] = new Set();
        tempMap[key].add(`${GEUB}`);
      }

      if (POOM > 0) {
        const key = `${POOM}${t('poom')}`;
        poomSet.add(key);
        if (!tempMap[key]) tempMap[key] = new Set();
        tempMap[key].add(`${GEUB}`);
      }

      // ✅ 품/단이 모두 0인 경우
      if (DAN === 0 && POOM === 0) {
        noDanPoomSet.add(`${GEUB}`);
      }
    });

    // 정렬: 품 > 단
    const sortedPoom = Array.from(poomSet).sort((a, b) => Number(a.replace(/\D/g, '')));
    const sortedDan = Array.from(danSet).sort((a, b) => Number(a.replace(/\D/g, '')));
    const optionList = [...sortedPoom, ...sortedDan];

    const finalMap: Record<string, string[]> = {};
    Object.entries(tempMap).forEach(([key, val]) => {
      finalMap[key] = Array.from(val).sort((a, b) => Number(a) - Number(b));
    });

    // ✅ 품/단이 없는 항목도 저장
    finalMap["noDanPoom"] = Array.from(noDanPoomSet).sort((a, b) => Number(a) - Number(b));

    setGeubMap(finalMap);
    setDanPoomOptions(optionList);
  }, [postV1PromSystemList, t, i18n.language]);

  const geubOptions = useMemo(() => {
    // ✅ 품/단 없는 데이터에서 급 추출
    const defaultGeubs = Array.isArray(geubMap["noDanPoom"])
      ? geubMap["noDanPoom"].sort((a, b) => Number(a) - Number(b))
      : [];

    if (!selectedDanPoom || selectedDanPoom === t('notApplicable')) {
      return defaultGeubs;
    }

    const geubs = geubMap[selectedDanPoom];
    return Array.isArray(geubs) ? geubs : [];
  }, [selectedDanPoom, geubMap, t, i18n.language]);


  useEffect(() => {
    const info = postV1StudentSelect?.info?.[0];
    if (!info || geubOptions.length === 0) return;

    const danPoom = info.GYM_USER_DAN !== 0
      ? info.GYM_USER_DAN + t('dan')
      : info.GYM_USER_POOM !== 0
        ? info.GYM_USER_POOM + t('poom')
        : '';

    if (danPoom && geubOptions.includes(String(info.GYM_USER_GEUB))) {
      setValue('gym_user_geub', String(info.GYM_USER_GEUB));
    } else if (!danPoom && info.GYM_USER_GEUB) {
      // 단/품이 없고 급수만 있는 경우도 처리
      setValue('gym_user_geub', String(info.GYM_USER_GEUB));
    }
  }, [geubOptions, postV1StudentSelect, t, setValue]);

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const invalidNameRegex = /[^a-zA-Z0-9가-힣 .-]/g; // 공백( ), 마침표(.), 하이픈(-), 한글까지 허용

    if (invalidNameRegex.test(file.name)) {
      showToast({
        string: t('invalidFileName'),
        type: 2,
      });
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setValue('gym_biz_reg_img_file', file);
  };

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      className: 'delete_trainee_modal',
      contents: <DeleteStudent postV1StudentSelect={postV1StudentSelect} previewUrl={previewUrl} />,
      type: '',
      depth: 2,
    })
  }

  const onSubmit = (data: PostV1StudentUpdateApiForm) => {
    if (data?.gym_user_geub === '') {
      showToast({
        string: t('pleaseSelectGrade'),
        type: 1
      })
      return;
    }

    const danPoomValue = data?.gym_user_dan ?? '';
    let dan = '0';
    let poom = '0';

    if (danPoomValue.includes(t('dan'))) {
      dan = danPoomValue.replace(/[^0-9]/g, '');
    } else if (danPoomValue.includes(t('poom'))) {
      poom = danPoomValue.replace(/[^0-9]/g, '');
    }

    const convertedData: PostV1StudentUpdateApiForm = {
      ...data,
      gym_user_geub: data?.gym_user_geub || '9',
      gym_user_poom: poom,
      gym_user_dan: dan,
      gym_user_memo: memo
    };


    postV1StudentUpdate(convertedData, {
      onSuccess: (res) => {
        if (Number(res?.data?.code) === 1000) resetModal(1);
      }
    })
  }

  return (
    <>
      <Modal.Header closeButton className="border-0">
        {' '}
      </Modal.Header>

      <Modal.Header className="justify-content-center border-0 py-0">
        <Modal.Title
          id="contained-modal-title-vcenter"
          className="popupHeader center"
        >
          {t('insertStd')}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="popup_body">
        {/* First Row */}
        <div className="row">
          <div className="col-12 col-md-6">
            <h2 className="popup_field_heading"> {t('attachImage')} </h2>
            <div className="d-flex align-items-center">
              <div className="user_profile_img">
                {previewUrl ? (
                  <div className="user_profile_img_upload">
                    <img src={previewUrl} alt="preview" />
                  </div>
                ) : (
                  // <div className="user_profile_img_icon">
                  //     <img
                  //         alt=""
                  //         src={`${import.meta.env.VITE_URL_PATH}/assets/icons/img_icon.svg`}
                  //     />
                  //     <span>이미지 업로드</span>
                  // </div>
                  <img className="rounded-circle mx-auto d-block"
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                  />
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleImageChange}
                />
              </div>

              <div className="user_profile_img_info ps-4">
                <p className="mb-0">
                  {t('pngJpgImage')} <br />
                  {t('recommendedImageSize')} <br /> {t('fileSizeLimit')}
                </p>
                <button type="button" className="all_btn width_109" onClick={handleAddImage}>
                  {t('attachImage')}
                </button>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="form_row">
              <label className="form-label form_lable">{t('stdName')}</label>
              <input
                type="text"
                placeholder={t('enterStdName')}
                className="form-control inputField ps-2"
                {...register('gym_user_name')}
              />
            </div>
            <div className="form_row pt-4">
              <label className="form-label form_lable">{t('birthDayLabel')}</label>
              <div className="inputWithIcon">
                <input
                  type="date"
                  placeholder={t('selectBirthDate')}
                  className="form-control inputField"
                  {...register('gym_user_brth_ymd')}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="row pt24">
          <div className="col-12 col-md-6">
            <div className="form_row">
              <label className="form-label form_lable"> {t('stdNationality')} </label>
              <select className="form-select formSelectField" {...register('gym_user_ntn_cd')}>
                {getV1CommonNationCode?.map((item) => {
                    return (
                        i18n.language === 'ko'
                            ? <option key={item.ISO_ALPHA_2} value={item.ISO_ALPHA_2}>{item.ISO_NM_KR}</option>
                            : <option key={item.ISO_ALPHA_2} value={item.ISO_ALPHA_2}>{item.ISO_NM}</option>
                    );
                })}
              </select>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="row">
              <div className="col-12 col-md-6">
                <div className="form_row">
                  <label className="form-label form_lable"> {t('level')} </label>
                  {/* <select
                    className="form-select formSelectField"
                    value={levelNumber.level}
                    onChange={(e) => {
                      const selectedLevel = e.target.value;
                      let defaultNumber = '9';

                      if (selectedLevel === 'poom' || selectedLevel === 'dan') {
                        defaultNumber = '1';
                      }

                      setLevelNumber({ level: selectedLevel, number: defaultNumber });
                    }}
                  >
                    <option value="geub">해당 안됨</option>
                    <option value="poom">품</option>
                    <option value="dan">단</option>
                  </select> */}
                  <select className="form-select formSelectField" {...register('gym_user_dan')}>
                    <option value=""> {t('notApplicable')} </option>
                    {danPoomOptions.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-12 col-md-6 ps-0">
                <div className="form_row">
                  <label
                    className="form-label d-none d-md-block mb7"
                    style={{ visibility: 'hidden' }}
                  >
                    {t('input')}
                  </label>
                  <div className="">
                    {/* <select
                      className="form-select formSelectField"
                      value={levelNumber.number}
                      onChange={(e) =>
                        setLevelNumber({ ...levelNumber, number: e.target.value })
                      }
                    >
                      {levelOptions.map((index) => (
                        <option key={index} value={index.toString()}>
                          {index}
                        </option>
                      ))}
                    </select> */}
                    <select
                      className="form-select formSelectField"
                      {...register('gym_user_geub')}
                      value={watch('gym_user_geub') ?? ''}
                    >
                      <option value=""> {t('select')} </option>
                      {geubOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}{t('geub')}
                        </option>
                      ))}
                    </select>
                    {/* <input
                      type="text"
                      value={levelNumber.number}
                      onChange={(e) => setLevelNumber({ ...levelNumber, number: e.target.value })}
                      placeholder="입력"
                      className="inputField input_text_left"
                    /> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row pt24">
          <div className="col-12 col-md-6">
            <div className="form_row">
              <label className="form-label form_lable"> {t('phoneNo')} </label>
              <input
                type="text"
                className="form-control inputField"
                placeholder={t('phonePattern2')}
                {...register('gym_user_mbl')} />
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="form_row">
              <label className="form-label form_lable"> {t('email')} </label>
              <input
                type="text"
                className="form-control inputField"
                placeholder={t('emailPlaceholder')}
                {...register('gym_user_eml')}
              />
            </div>
          </div>
        </div>

        <div className="row pt24">
          <div className="col-12 col-md-6">
            <div className="row align-items-end">
              <div className="col-12 col-md-6 pr8">
                <div className="form_row">
                  <label className="form-label form_lable"> {t('entryDate')} </label>
                  <div className="inputWithIcon">
                    <input
                      type="date"
                      placeholder={t('selectEntryDate')}
                      className="form-control inputField"
                      {...register('gym_user_entry_ymd')}
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 ps-0">
                <div className="form_row">
                  <label className="form-label form_lable"> {t('status')} </label>
                  <select className="form-select formSelectField" {...register('gym_user_srvc_stts')}>
                    <option value=''> {t('select')} </option>
                    <option value='A'> {t('student')} </option>
                    {/* <option value='B' disabled>초대코드 발송</option> */}
                    <option value='C'> {t('inactiveStudent')} </option>
                    {/* <option value='D'>퇴관생</option> */}
                  </select>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="form_row">
              <label className="form-label form_lable"> {t('paymentDate')} </label>
              <div
                className="addNumIcon"
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  width: '100%',
                }}
              >
                <input
                  type="text"
                  className="inputField input_text_left"
                  placeholder={t('paymentDatePlaceholder')}
                  {...register('gym_user_pmt_d')}
                  style={{
                    width: '100%',
                    paddingRight: '24px',
                  }}
                />
                <span className="Ill-css"
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                  }}
                >
                  {t('day')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* fifth row */}
        <div className="row pt24">
          <div className="col-12 col-md-12">
            <div className="form_row">
              <label className="form-label form_lable"> {t('memo')} </label>
              <div style={{ position: 'relative', width: '100%' }}>
                <input
                  type="text"
                  maxLength={60}
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  className="form-control inputField"
                  placeholder={t('memoPlaceholder')}
                  style={{ paddingRight: '60px' }} // 오른쪽 공간 확보
                />
                <span
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '12px',
                    color: '#999',
                    pointerEvents: 'none',
                  }}
                >
                  {memo.length}/60
                </span>
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="popup_footer flex justify-content-center border-0">
        {/* <Button onClick={props.onHide} className=' m-0'>등록 완료</Button> */}

        <div className="d-flex align-items-center justify-content-center m-0">
          {/* delete trainee button */}
          <button
            className="all_btn light_blue_btn width_109 mr10"
            onClick={handleDelete}
          >
            {t('deleteStudent2')}
          </button>
          {/* edit completed button */}
          <button onClick={handleSubmit(onSubmit)} className="all_btn blue_btn width_92">
            {t('editCompleted')}
          </button>
        </div>
      </Modal.Footer>

      {/* big toast msg show */}
      {/* {showSuccess && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center'>
                    <div className='show_info_text'>
                        <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                            />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        양식이 성공적으로 다운로드되었습니다. <br />
                        다운로드 폴더에서 파일을 확인하신 후, 양식에 맞춰 수련생 정보를 작성해 주세요. <br />
                        작성 완료 후, [수련생 일괄 등록] 메뉴에서 업로드하시면 됩니다.
                    </h4>
                </div>
            )}; */}

    </>
  );
}

export default DetailModal;
