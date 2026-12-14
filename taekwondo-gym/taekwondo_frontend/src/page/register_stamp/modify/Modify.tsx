import { FormProvider, set, useForm } from 'react-hook-form';
import { usePostV1MySelect } from '../../../hooks/master_management/usePostV1MySelect';
import { globalLoadingAtom, jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import List from "./features/List";
import Header from "./features/Header";
import { defaultGetV1GymGymInfoImageViewApiForm, defaultPostV1GymUpdateApiForm, GetV1GymGymInfoImageViewApiForm, PostV1GymUpdateApiForm } from '../../../interface/stamp_admin_management';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useParams } from 'react-router-dom';
import { usePostV1GymUpdate } from '../../../hooks/stamp_admin_management/usePostV1GymUpdate';
import { usePostV1GymSelect } from '../../../hooks/stamp_admin_management/usePostV1GymSelect';
import { useEffect, useState } from 'react';
import { useGetV1GymGymInfoImageViewLogo } from '../../../hooks/stamp_admin_management/useGetV1GymGymInfoImageView';
import { useGetV1GymGymInfoImageViewSign } from '../../../hooks/stamp_admin_management/useGetV1GymGymInfoImageSign';
import { requiredFieldModifyLabels } from '../../../common/utils/requiredFieldLabels';
import { usePostV1GymAdmSelect } from '../../../hooks/account/usePostV1GymAdmSelect';
import { PostV1MyAdmSelectApiForm } from '../../../interface/account';
import { useTranslation } from 'react-i18next';

const Modify = () => {

    const { t } = useTranslation();

    const { id } = useParams<{ id: string }>();
    const { goToNavigation } = useGoToNavigation();
    const setGlobalLoading = useSetAtom(globalLoadingAtom);
    const jwt = useAtomValue(jwtInfo);
    const email = localStorage.getItem('t-nectEmail');
    const [error, setError] = useState<boolean>(false);
    const [passBizReg, setPassBizReg] = useState<boolean>(false);
    const showToast = useSetAtom(showToastAtom);
    const [logoParams, setLogoParams] = useState({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'A' });
    const [signParams, setSignParams] = useState({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'B' });
    const [adminData, setAdminData] = useState<PostV1MyAdmSelectApiForm>({ // 관리자 / 사범 계정 params
        g_master_id: '',
        gym_id: localStorage.getItem('t-nectGym') || '',
        gym_adm_id: localStorage.getItem('t-nectAdm') || '',
    });
    const { data: postV1MyAdmSelect } = usePostV1GymAdmSelect(adminData); // 관리자 / 사범 계정
    const { data: postV1MySelect } = usePostV1MySelect({ g_master_id: jwt?.sub || null, g_master_eml: email || null });
    const { data: postV1GymSelect } = usePostV1GymSelect({ g_master_id: jwt?.sub || null, gym_id: id || null });
    const { data: logoImg } = useGetV1GymGymInfoImageViewLogo(logoParams);
    const { data: signImg } = useGetV1GymGymInfoImageViewSign(signParams);
    const { mutate: postV1GymUpdate } = usePostV1GymUpdate(t('gymInfoUpdateSuccess'));
    const form = useForm<PostV1GymUpdateApiForm>({ defaultValues: defaultPostV1GymUpdateApiForm });

    useEffect(() => {
        if (!id) return;
        setLogoParams({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'A' });
        setSignParams({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'B' });
    }, [id])

    useEffect(() => {
        if (!jwt) return;
        setLogoParams({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'A' });
        setSignParams({
            gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'B'
        });
        if (jwt?.auth !== 'ROLE_G_MASTER') {
            setAdminData({
                g_master_id: jwt?.sub || '',
                gym_id: localStorage.getItem('t-nectGym') || '',
                gym_adm_id: localStorage.getItem('t-nectAdm') || '',
            });
            return;
        }
    }, [jwt]);

    useEffect(() => {
        const trySetFiles = async () => {
            const info = postV1GymSelect?.data?.info;
            if (!info || !logoImg || !signImg) return;

            const { gym_logo_img, gym_seal_img } = info;

            if (gym_logo_img && logoImg) {
                const logoFile = new File([logoImg], gym_logo_img.split('_')[0] + '.png', {
                    type: logoImg.type || 'image/png',
                    lastModified: Date.now(),
                });
                form.setValue('gym_logo_img_file', logoFile);
                await form.trigger('gym_logo_img_file'); // 꼭 await
            }

            if (gym_seal_img && signImg) {
                const sealFile = new File([signImg], gym_seal_img.split('_')[0] + '.png', {
                    type: signImg.type || 'image/png',
                    lastModified: Date.now(),
                });
                form.setValue('gym_seal_img_file', sealFile);
                await form.trigger('gym_seal_img_file');
            }
        };

        trySetFiles();
    }, [postV1GymSelect?.data?.info, logoImg, signImg]);

    useEffect(() => {
        // 아직 데이터를 받아오지 않았으면 무시
        if (!postV1GymSelect) return;

        if (Number(postV1GymSelect?.code) !== 1000) { // 서비스 가입이 안되었을 때 로직
            console.log("??");
            showToast({
                string: t('serviceSignUpRequired'),
                type: 1, // 0: success, 1: error
            });
            goToNavigation('service/apply', {}, true);
            return;
        }
        if (postV1GymSelect?.data?.info) {
            const { gym_logo_img_file, gym_seal_img_file, ...rest } = postV1GymSelect.data.info;
            form.reset(rest); // 이미지 파일 제외하고 reset
            if (postV1GymSelect?.data?.info?.gym_biz_reg) setPassBizReg(true);
            return;
        }
    }, [postV1GymSelect]);

    const getJpgFromSvg = (
        svgElement: SVGSVGElement,
        targetWidth = 2480, // A4 300DPI 기준
        targetHeight = 3508
    ): Promise<File> => {
        return new Promise((resolve, reject) => {
            const serializer = new XMLSerializer();
            const svgString = serializer.serializeToString(svgElement);
            const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
            const url = URL.createObjectURL(svgBlob);

            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = targetWidth;
                canvas.height = targetHeight;

                const ctx = canvas.getContext("2d");
                if (!ctx) return reject(new Error("Canvas context error"));

                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // SVG 원본 비율을 유지하면서 중앙에 그리기
                const ratio = Math.min(targetWidth / img.width, targetHeight / img.height);
                const newWidth = img.width * ratio;
                const newHeight = img.height * ratio;
                const offsetX = (targetWidth - newWidth) / 2;
                const offsetY = (targetHeight - newHeight) / 2;

                ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);

                canvas.toBlob(blob => {
                    if (blob) {
                        const file = new File([blob], "preview.jpg", { type: "image/jpeg" });
                        resolve(file);
                    } else {
                        reject(new Error("Blob 생성 실패"));
                    }
                }, "image/jpeg", 0.95);
            };
            img.onerror = () => reject(new Error("이미지 로딩 실패"));
            img.src = url;
        });
    };

    const getSvgFile = (svgElement: SVGSVGElement): File => {
        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svgElement);
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        return new File([svgBlob], "preview.svg", { type: "image/svg+xml" });
    };

    const exportAndDownloadSvgFile = (svgElement: SVGSVGElement): File => {
        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svgElement);
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        const file = new File([svgBlob], "preview.svg", { type: "image/svg+xml" });

        // 다운로드 처리
        const url = URL.createObjectURL(svgBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "preview.svg";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        return file;
    };

    const onSubmit = async (data: PostV1GymUpdateApiForm) => {
        // if (!data?.gym_zip_code && data?.gym_addr) {
        //     showToast({
        //         string: '해당 도장 주소는 우편번호 검색 시 정보가 없습니다.',
        //         type: 1
        //     })
        //     return;
        // }
        // else if (!data?.gym_biz_reg) {
        //     showToast({
        //         string: '사업자 등록번호 인증을 마무리 후 도장 등록을 진행해주세요.',
        //         type: 1
        //     })
        //     return;
        // }

        console.log("data : ", data);
        // 모든 필수 항목 누락 검사
        const missingFields: string[] = [];

        // 검사 제외 필드
        const excludedFields = ['reg_dt', 'reg_id', 'chg_dt', 'chg_id', 'gym_daddr', 'gym_pdf_bg_file', 'gym_logo_img', 'gym_seal_img', 'gym_pdf_bg_file', 'gym_info', 'gym_hours_e', 'gym_hours_s', 'prom_sch_ymd',];

        for (const key of Object.keys(requiredFieldModifyLabels)) {
            if (excludedFields.includes(key)) continue;
            const value = (data as any)[key];
            if (
                value === '' ||
                value === null ||
                value === undefined ||
                (typeof value === 'object' && !(value instanceof File) && Object.keys(value).length === 0) ||
                (value instanceof File && value.size === 0)
            ) {
                missingFields.push(t(requiredFieldModifyLabels[key]));
            }
        }

        if (!data?.gym_biz_reg) {
            showToast({
                string: t('authBeforeGymRegister'),
                type: 1
            });
            setError(true);
            return;
        };
        if (!passBizReg) {
            showToast({
                string: t('authBeforeGymRegister'),
                type: 1
            });
            setError(true);
            return;
        };

        if (missingFields.length > 0) {
            showToast({
                string: t("missingRequiredFields", { fields: missingFields.join(", ") }),
                type: 1,
                delay: 10000
            });
            return;
        }

        const svgElement = document.getElementById("my-svg-preview") as SVGSVGElement | null;
        if (!svgElement) return;

        setGlobalLoading(true);
        try {
            const jpgFile = await getJpgFromSvg(svgElement);
            // const svgFile = getSvgFile(svgElement);
            postV1GymUpdate(
                {
                    ...data,
                    g_master_id: String(jwt?.sub),
                    gym_id: String(id),
                    gym_pdf_bg_file: jpgFile,
                },
                {
                    onSuccess: (res) => {
                        if (Number(res?.data?.code) === 1000) {
                            const gymDataStr = localStorage.getItem('t-nectGym');
                            const gymData = gymDataStr ? JSON.parse(gymDataStr) : {};
                            localStorage.setItem('t-nectGym', JSON.stringify({ ...gymData, gymName: data?.gym_name }));
                            window.location.href = `/register_stamp/modify/${id}`;
                        }
                    },
                    onSettled: () => {
                        setGlobalLoading(false);
                    },
                }
            );
        } catch (error) {
            setGlobalLoading(false);
            showToast({
                string: t('pdfBgCreateFailed'),
                type: 1
            });
        }
    }

    return (
        <FormProvider {...form}>
            <div className="body-box">
                <Header img={logoImg || null} postV1MySelect={postV1MySelect} postV1MyAdmSelect={postV1MyAdmSelect} />
                <List onSubmit={onSubmit} error={error} setError={setError} passBizReg={passBizReg} setPassBizReg={setPassBizReg} postV1GymSelect={postV1GymSelect} />
            </div>
        </FormProvider>
    )
}

export default Modify;