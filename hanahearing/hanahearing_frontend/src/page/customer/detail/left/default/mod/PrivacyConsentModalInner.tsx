import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../../../common/hooks/useModal';
import { usePostSignature } from '../../../../../../common/hooks/useSignature';
import {
  SavedOptionalAgrees,
  usePatchCustomerTermsOptional,
} from '../hooks/usePatchCustomerTermsOptional';
import { usePostCustomerSignCustomerId } from '../hooks/usePostCustomerSignCustomerId';
import { GetCustomerCustomerIdForm } from '../interface';
import {
  AgreeChoice,
  agreeChoiceToYn,
  buildCustomerSignFileUrl,
  ynToAgreeChoice,
} from '../utils/privacyConsentPdf';
import PrivacyConsentTermsContent from './PrivacyConsentTermsContent';

type CreateProps = {
  mode: 'create';
  item: GetCustomerCustomerIdForm;
  depth: number;
};

type EditProps = {
  mode: 'edit';
  customerId: number;
  customerName?: string;
  phoneNumber?: string;
  agreedAt?: string | null;
  signatureFileKey?: string | null;
  requireAgreeYn?: string | null;
  optional1AgreeYn?: string | null;
  optional2AgreeYn?: string | null;
  depth?: number;
  onSaved?: (saved: SavedOptionalAgrees) => void | Promise<void>;
};

type Props = CreateProps | EditProps;

/** 개인정보 수집동의 — create(서명 저장) / edit(선택동의만) 통합 */
export default function PrivacyConsentModalInner(props: Props) {
  const isCreate = props.mode === 'create';
  const depth = props.depth ?? 1;
  const { handleModal, resetModal } = useModal();

  const [allAgree, setAllAgree] = useState(false);
  const [requireAgree, setRequireAgree] = useState<AgreeChoice>(() =>
    props.mode === 'create'
      ? 'disagree'
      : ynToAgreeChoice(props.requireAgreeYn, 'agree'),
  );
  const [optional1Agree, setOptional1Agree] = useState<AgreeChoice>(() =>
    props.mode === 'create'
      ? 'disagree'
      : ynToAgreeChoice(props.optional1AgreeYn, 'disagree'),
  );
  const [optional2Agree, setOptional2Agree] = useState<AgreeChoice>(() =>
    props.mode === 'create'
      ? 'disagree'
      : ynToAgreeChoice(props.optional2AgreeYn, 'disagree'),
  );

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const { mutate: postSignature } = usePostSignature();
  const { mutate: postCustomerSignCustomerId } =
    usePostCustomerSignCustomerId();
  const editOnSaved = props.mode === 'edit' ? props.onSaved : undefined;
  const { mutate: patchOptional } = usePatchCustomerTermsOptional(
    depth,
    editOnSaved,
  );

  const handleAllAgreeChange = () => {
    const newValue = !allAgree;
    setAllAgree(newValue);
    if (newValue) {
      setRequireAgree('agree');
      setOptional1Agree('agree');
      setOptional2Agree('agree');
    }
  };

  const handleSectionChange = (
    section: 'require' | 'optional1' | 'optional2',
    value: AgreeChoice,
  ) => {
    if (section === 'require' && !isCreate) return;
    if (section === 'require') setRequireAgree(value);
    if (section === 'optional1') setOptional1Agree(value);
    if (section === 'optional2') setOptional2Agree(value);
  };

  useEffect(() => {
    if (!isCreate) return;
    if (
      requireAgree !== 'agree' ||
      optional1Agree !== 'agree' ||
      optional2Agree !== 'agree'
    ) {
      if (allAgree) setAllAgree(false);
    }
  }, [isCreate, requireAgree, optional1Agree, optional2Agree, allAgree]);

  const editSignatureFileKey =
    props.mode === 'edit' ? props.signatureFileKey : null;

  // 수정 모드: 기존 서명 이미지 표시
  useEffect(() => {
    if (props.mode !== 'edit') return;
    if (!editSignatureFileKey) {
      setPreviewUrl(null);
      return;
    }
    setPreviewUrl(buildCustomerSignFileUrl(editSignatureFileKey));
  }, [props.mode, editSignatureFileKey]);

  const handleSignatureModal = () => {
    postSignature({
      callback: (_signatureBase64, signatureBlob) => {
        const nextFile = new File([signatureBlob], 'signature.png', {
          type: 'image/png',
        });
        handleModal({
          isOpen: true,
          title: '서명',
          contents: "서명에 성공했습니다. '확인' 버튼을 눌러주세요.",
          type: 'confirm',
        });
        setFile(nextFile);
        setPreviewUrl(URL.createObjectURL(nextFile));
      },
    });
  };

  const handleCreateSubmit = () => {
    if (props.mode !== 'create') return;
    if (!file) {
      handleModal({
        isOpen: true,
        title: '서명 필요',
        contents: '서명이 필요합니다.',
        type: 'error',
        depth: depth + 1,
      });
      return;
    }
    if (requireAgree !== 'agree') {
      handleModal({
        isOpen: true,
        title: '필수 동의 필요',
        contents: '필수 항목에 동의해야 합니다.',
        type: 'error',
        depth: depth + 1,
      });
      return;
    }

    const customerId = props.item?.customerInfo?.customerId;
    handleModal({
      isOpen: true,
      title: '개인정보 이용 동의',
      contents: '개인정보 이용에 동의하시겠습니까?',
      callback: () => {
        postCustomerSignCustomerId(
          {
            customerId,
            file,
            requireAgree: agreeChoiceToYn(requireAgree),
            optional1Agree: agreeChoiceToYn(optional1Agree),
            optional2Agree: agreeChoiceToYn(optional2Agree),
          },
          {
            onSuccess: (res) => {
              if (res?.data?.code === '0000') {
                resetModal(2);
              }
            },
          },
        );
      },
      type: 'warning',
      depth: depth + 1,
    });
  };

  const handleEditSubmit = () => {
    if (props.mode !== 'edit') return;
    patchOptional({
      customerId: props.customerId,
      optional1Agree: agreeChoiceToYn(optional1Agree),
      optional2Agree: agreeChoiceToYn(optional2Agree),
    });
  };

  const customerName =
    props.mode === 'create'
      ? props.item?.customerInfo?.name
      : props.customerName;
  const customerPhone =
    props.mode === 'create'
      ? props.item?.customerPhoneNumberList?.find((p) => p.defaultFlag === true)
          ?.number || ''
      : (props.phoneNumber ?? '');

  const agreedAtLabel =
    props.mode === 'edit' && props.agreedAt
      ? `${dayjs(props.agreedAt).format('YYYY')}년 ${dayjs(props.agreedAt).format('MM')}월 ${dayjs(props.agreedAt).format('DD')}일`
      : `${dayjs().format('YYYY')}년 ${dayjs().format('MM')}월 ${dayjs().format('DD')}일`;

  const signatureSlot = (
    <>
      <h3>
        본인은 위 내용을 충분히 이해하고 개인정보 수집 및 활용에 동의합니다.
      </h3>
      <div className="privacy_agree_sign">
        <div className="sign_wrap">
          <span>동의 일자</span>
          <p>{agreedAtLabel}</p>
        </div>
        <div className="sign_wrap">
          <span>성 명</span>
          <div className="sign_name_contents">
            {customerName}
            <div className="sign_name_right">
              <p
                className="single signature"
                style={{
                  backgroundImage: previewUrl
                    ? `url(${previewUrl})`
                    : undefined,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  backgroundSize: 'contain',
                  color: '#c4c4c4',
                  width: '40px',
                }}
              >
                (인)
              </p>
              {isCreate && (
                <button
                  type="button"
                  className="btn btn-primary w-60px btn_xs"
                  onClick={handleSignatureModal}
                >
                  서명
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="sign_wrap">
          <span>연 락 처</span>
          <p className="text-right">{customerPhone}</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      {isCreate && (
        <Modal.Header closeButton>
          <Modal.Title>개인정보 수집동의</Modal.Title>
        </Modal.Header>
      )}
      <Modal.Body>
        {isCreate && (
          <div className="table_stats">
            <div className="form-check my_privacy_check_wrap">
              <input
                className="form-check-input"
                type="checkbox"
                id="allAgree"
                checked={allAgree}
                onChange={handleAllAgreeChange}
              />
              <label className="form-check-label f-bold" htmlFor="allAgree">
                전체 동의
              </label>
            </div>
          </div>
        )}
        <PrivacyConsentTermsContent
          idPrefix={isCreate ? 'pc-create' : 'pc-edit'}
          requireAgree={requireAgree}
          optional1Agree={optional1Agree}
          optional2Agree={optional2Agree}
          requireLocked={!isCreate}
          onSectionChange={handleSectionChange}
          signatureSlot={signatureSlot}
        />
      </Modal.Body>
      <Modal.Footer>
        <button
          type="button"
          className="btn btn-primary btn_sm w-60px"
          onClick={isCreate ? handleCreateSubmit : handleEditSubmit}
        >
          {isCreate ? '확인' : '저장'}
        </button>
        <button
          type="button"
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={() => resetModal(depth)}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
}
