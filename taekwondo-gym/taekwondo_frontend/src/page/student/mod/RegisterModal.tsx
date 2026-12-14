import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';
import { defaultPostV1StudentCreateApiForm, PostV1StudentCreateApiForm } from '../../../interface/student_management';
import { GetV1CommonNationCodeForm } from '../../../interface/common';
import { useEffect, useMemo, useRef, useState } from 'react';
import { gymInfo, jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { usePostV1StudentCreate } from '../../../hooks/student_management/usePostV1StudentCreate';
import { useQueryClient } from '@tanstack/react-query';
import { usePostV1PromSystemList } from '../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { useTranslation } from 'react-i18next';

const RegisterModal = ({ getV1CommonNationCode }: { getV1CommonNationCode: GetV1CommonNationCodeForm[] }) => {

    const { t, i18n } = useTranslation();

    const { resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const qc = useQueryClient();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const [memo, setMemo] = useState('');
    const { register, handleSubmit, setValue, watch } = useForm<PostV1StudentCreateApiForm>({ defaultValues: { ...defaultPostV1StudentCreateApiForm, g_master_id: jwt?.sub || undefined, gym_id: gym?.gymId || undefined } });

    const [danPoomOptions, setDanPoomOptions] = useState<string[]>([]);
    const [geubMap, setGeubMap] = useState<Record<string, string[]>>({});
    const { data: postV1PromSystemList } = usePostV1PromSystemList({
        gym_id: gym?.gymId ?? null,
        g_master_id: jwt?.sub ?? null,
        search_dan_yn: "N",
        search_poom_yn: "N",
        search_geub_yn: "N"
    });
    const { mutate: postV1StudentCreate } = usePostV1StudentCreate();

    const [previewUrl, setPreviewUrl] = useState<string | null>(null); // 미리보기용 상태 추가
    const fileInputRef = useRef<HTMLInputElement>(null); // 숨겨진 input 참조

    const selectedDanPoom = watch('gym_user_dan');

    useEffect(() => {
        const tmpList = postV1PromSystemList?.bdg_tmp_list ?? [];

        const tempMap: Record<string, Set<string>> = {};
        const options = new Set<string>();

        const noDanPoomSet = new Set<string>();

        tmpList.forEach((item: any) => {
            const { DAN, POOM, GEUB } = item;

            if (DAN > 0) {
                const key = `${DAN}${t('dan')}`;
                options.add(key);
                if (!tempMap[key]) tempMap[key] = new Set();
                tempMap[key].add(`${GEUB}`);
            }

            if (POOM > 0) {
                const key = `${POOM}${t('poom')}`;
                options.add(key);
                if (!tempMap[key]) tempMap[key] = new Set();
                tempMap[key].add(`${GEUB}`);
            }

            // ✅ 품/단이 모두 0인 경우
            if (DAN === 0 && POOM === 0) {
                noDanPoomSet.add(`${GEUB}`);
            }
        });

        const optionList = [...Array.from(options)].sort((a, b) => {
            const isPoomA = a.includes(t('poom'));
            const isPoomB = b.includes(t('poom'));

            if (isPoomA && !isPoomB) return -1;
            if (!isPoomA && isPoomB) return 1;

            const numA = Number(a.replace(/[^0-9]/g, ''));
            const numB = Number(b.replace(/[^0-9]/g, ''));
            return numA - numB;
        });

        const finalMap: Record<string, string[]> = {};
        Object.entries(tempMap).forEach(([key, val]) => {
            finalMap[key] = Array.from(val).sort((a, b) => Number(a) - Number(b));
        });

        // ✅ 품/단이 없는 항목도 저장
        finalMap["noDanPoom"] = Array.from(noDanPoomSet).sort((a, b) => Number(a) - Number(b));

        setDanPoomOptions(optionList);
        setGeubMap(finalMap);
    }, [postV1PromSystemList, t]);

    const geubOptions = useMemo(() => {
        if (selectedDanPoom && selectedDanPoom !== t('notApplicable')) {
            return geubMap[selectedDanPoom] || [];
        }

        // ✅ 품/단이 없는 항목만 반환
        return geubMap["noDanPoom"] || [];
    }, [selectedDanPoom, geubMap, t]);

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

    const onSubmit = (data: PostV1StudentCreateApiForm) => {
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

        const convertedData: PostV1StudentCreateApiForm = {
            ...data,
            gym_user_geub: data?.gym_user_geub || '9',
            gym_user_poom: poom,
            gym_user_dan: dan,
            gym_user_memo: memo
        };

        console.log("data: ", convertedData);

        postV1StudentCreate(convertedData, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) resetModal(1);
            }
        })
    }

    return (
        <>
            {/* popup cross button */}
            <Modal.Header closeButton className='border-0'> </Modal.Header>

            <Modal.Header className='justify-content-center border-0 py-0'>
                <Modal.Title id="contained-modal-title-vcenter" className="popupHeader center">
                    {t('insertStd')}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body className="popup_body">
                {/* First Row */}
                <div className="row">
                    <div className="col-12 col-md-6">
                        <h2 className="popup_field_heading">{t('attachImage')}</h2>
                        <div className="d-flex align-items-center">

                            {/* unselect img */}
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
                            {/* <div className="user_profile_img_upload">
                                <img src="/assets/images/user_profile_img.png" alt="aa" />
                            </div> */}

                            <div className="user_profile_img_info ps-4">
                                <p className='mb-0'>
                                    {t('pngJpgImage')} <br />
                                    {t('recommendedImageSize')} <br />
                                    {t('fileSizeLimit')}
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
                                {/* <SingleDatepicker className="form-control inputField" value={getValues('gym_user_brth_ymd')} onChange={(value) => setValue('gym_user_brth_ymd', value)} placeholder="생년월일 선택" /> */}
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

                {/* Second Row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">{t('stdNationality')}</label>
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
                                    <label className="form-label form_lable">{t('level')}</label>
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
                                        <option value="">{t('notApplicable')}</option>
                                        {danPoomOptions.map((item) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ps-0">
                                <div className="form_row">
                                    <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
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
                                        <select className="form-select formSelectField" {...register('gym_user_geub')}>
                                            <option value="">{t('select')}</option>
                                            {geubOptions.map((item) => (
                                                <option key={item} value={item}>{item}{t('geub')}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* third row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">{t('phoneNo')}</label>
                            <input type="text" className="form-control inputField"
                                placeholder={t('phonePattern2')}
                                {...register('gym_user_mbl')} />
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">{t('emlLabel')}</label>
                            <input type="text" className="form-control inputField" placeholder={t('emailPlaceholder')} {...register('gym_user_eml')} />
                        </div>
                    </div>
                </div>

                {/* forth row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="row align-items-end">
                            <div className="col-12 col-md-6 pr8">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('entryDate')}</label>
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
                                    <label className="form-label form_lable">{t('status')}</label>
                                    <select className="form-select formSelectField" {...register('gym_user_srvc_stts')}>
                                        <option value='A'>{t('student')}</option>
                                        {/* <option value='B'>추천생</option> */}
                                        <option value='C'>{t('inactiveStudent')}</option>
                                        {/* <option value='D'>퇴관생</option> */}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">{t('paymentDate')}</label>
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
                                    placeholder="1~31"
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
                            <label className="form-label form_lable">{t('memo')}</label>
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

                <div className='d-flex align-items-center justify-content-center m-0'>
                    <button onClick={handleSubmit(onSubmit)} className='all_btn blue_btn width_95'>{t('registerComplete')}</button>
                </div>
            </Modal.Footer>
        </>

    );
}

export default RegisterModal;
