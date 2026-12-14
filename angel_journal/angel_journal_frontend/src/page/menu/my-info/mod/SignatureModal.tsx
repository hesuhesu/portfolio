import { Tab, Tabs } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import SignaturePad from '../../../../common/components/signature-pad/SignaturePad';
import FileUploader from '../../../../common/components/file-uploader/FileUploader';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useGetFile } from '../../../../hooks/file/useGetFile';
import { usePatchFile } from '../../../../hooks/file/usePatchFile';
import { usePostFile } from '../../../../hooks/file/usePostFile';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';

const SignatureModal = ({
  id,
  isOpen,
  onClose,
}: {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { handleModal, resetModal } = useModal();
  const [signatureData, setSignatureData] = useState<string>(''); // dataURL 저장
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [activeTab, setActiveTab] = useState<string>('tab1');

  const { data: getFile } = useGetFile({
    fileDomain: 'MEMBER',
    fileType: 'SIGN',
    parentDomainOid: Number(id),
  });
  const { mutate: postFile } = usePostFile();
  const { mutate: patchFile } = usePatchFile();

  useEffect(() => {
    if (!getFile || getFile.length === 0) return;
    const fileItem = getFile[0];
    if (!fileItem.file) return;

    // base64 → File
    const file = base64ToFile(fileItem.file, 'signature.png');

    // FileUploader가 인식할 수 있도록 preview URL 생성
    const previewFile = Object.assign(file, {
      preview: URL.createObjectURL(file),
    });

    setUploadedFiles([previewFile]);
    setActiveTab('tab2');

    // 메모리 누수 방지용 cleanup
    return () => URL.revokeObjectURL(previewFile.preview);
  }, [getFile]);

  function base64ToFile(base64String: string, fileName: string) {
    let mimeType = 'image/png';
    let base64Data = base64String;

    // data:image/png;base64,... 형태라면 prefix 분리
    if (base64String.includes(',')) {
      const parts = base64String.split(',');
      const mimeMatch = parts[0].match(/:(.*?);/);
      if (mimeMatch) mimeType = mimeMatch[1];
      base64Data = parts[1];
    }

    // 순수 base64 데이터 디코딩
    const byteString = atob(base64Data);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }

    const blob = new Blob([ab], { type: mimeType });
    return new File([blob], fileName, { type: mimeType });
  }

  const handleClose = () => resetModal(1);

  const handleConfirm = () => {
    if (activeTab === 'tab1' && signatureData) {
      // 1️⃣ dataURL → Blob
      const byteString = atob(signatureData.split(',')[1]);
      const mimeString = signatureData
        .split(',')[0]
        .split(':')[1]
        .split(';')[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      const blob = new Blob([ab], { type: mimeString });

      // 2️⃣ Blob → File 객체 생성 (업로드용)
      const file = new File([blob], 'signature.png', { type: mimeString });

      // 3️⃣ 서버 업로드 로직 (기존 tab2 로직과 동일)
      if (!getFile || getFile.length === 0) {
        postFile(
          {
            fileDomain: 'MEMBER',
            fileType: 'SIGN',
            parentDomainOid: Number(id),
            files: [file],
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200)
                onClose();
            },
          },
        );
      } else {
        patchFile(
          {
            fileDomain: 'MEMBER',
            fileType: 'SIGN',
            fileOid: getFile[0]?.oid,
            parentDomainOid: Number(id),
            file,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200)
                onClose();
            },
          },
        );
      }

      // 4️⃣ 다운로드 처리 (기존 로직 그대로 유지)
      // const url = URL.createObjectURL(blob);
      // const link = document.createElement('a');
      // link.href = url;
      // link.download = 'signature.png';
      // document.body.appendChild(link);
      // link.click();
      // document.body.removeChild(link);
      // URL.revokeObjectURL(url);
    } else if (activeTab === 'tab2') {
      if (uploadedFiles.length === 0) {
        handleModal({
          isOpen: true,
          title: '서명 등록',
          contents: '업로드 파일이 없습니다.',
          type: 'alert',
          depth: 2,
        });
        return;
      }

      if (getFile.length === 0) {
        postFile(
          {
            fileDomain: 'MEMBER',
            fileType: 'SIGN',
            parentDomainOid: Number(id),
            files: [uploadedFiles[0]],
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200)
                onClose();
            },
          },
        );
        return;
      }
      patchFile(
        {
          fileDomain: 'MEMBER',
          fileType: 'SIGN',
          fileOid: getFile[0]?.oid,
          parentDomainOid: Number(id),
          file: uploadedFiles[0],
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200)
              onClose();
          },
        },
      );
    }
  };

  return (
    <ReusableModal isOpen={isOpen} onClose={onClose} width='640px'>
      <ModalHeader title='서명 등록' onClose={onClose} />
      <div className='modal_body'>
        <Tabs
          activeKey={activeTab}
          onSelect={(k) => setActiveTab(k || 'tab1')}
          className='my_mini_tabs'
          mountOnEnter={true} // 처음 접근할 때만 mount
          unmountOnExit={false} // 탭 전환 시 제거하지 않음
        >
          <Tab eventKey='tab1' title='직접 서명'>
            <div className='sign_sec'>
              <SignaturePad onChange={setSignatureData} />
            </div>
          </Tab>
          <Tab eventKey='tab2' title='서명 업로드'>
            <FileUploader
              maxFiles={1}
              emptyView={
                <div className='sign_sec sign_upload'>
                  <span>
                    클릭하거나 영역에 드롭다운하여 이미지 파일을 업로드해주세요.
                  </span>
                </div>
              }
              initialFiles={uploadedFiles} // ✅ 추가
              onFileSelect={(files) => setUploadedFiles(files)}
            />
          </Tab>
        </Tabs>
        <div className='flex_row g-10px'>
          <TotalBtn btnText='취소' className='line h-46px' onClick={onClose} />
          <TotalBtn
            btnText='확인'
            className='color1 h-46px'
            onClick={handleConfirm}
          />
        </div>
      </div>
    </ReusableModal>
  );
};

export default SignatureModal;
