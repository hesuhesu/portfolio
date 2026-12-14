import { useAtomValue } from 'jotai';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { scInfo } from '../../../../common/state';
import { GetCommcodeForm } from '../../../../interface/commcode';
import {
  GetMedicineForm,
  GetMedicineFormSymptomCategoryInfo,
} from '../../../../interface/medicine';

const SymptomModifyModal = ({
  data,
  isOpen,
  onClose,
  editValues,
  setEditValues,
}: {
  data: GetMedicineForm;
  isOpen: boolean;
  onClose: () => void;
  editValues: {
    abbrName: string;
    qttyDose: string;
    unitDose: string;
    symptomCategoryInfo: GetMedicineFormSymptomCategoryInfo[];
  };
  setEditValues: Dispatch<
    SetStateAction<{
      [key: number]: {
        abbrName: string;
        qttyDose: string;
        unitDose: string;
        symptomCategoryInfo: GetMedicineFormSymptomCategoryInfo[];
      };
    }>
  >;
}) => {
  const sc = useAtomValue(scInfo);

  const [scList, setScList] = useState<GetMedicineFormSymptomCategoryInfo[]>(
    editValues?.symptomCategoryInfo || [],
  );

  useEffect(() => {
    if (!isOpen || !data?.oid) return;

    setScList(editValues?.symptomCategoryInfo || []);
  }, [isOpen, data?.oid]);

  const handleCheckboxChange = (
    symptomCategory: string,
    code: string,
    checked: boolean,
  ) => {
    if (checked) {
      setScList((prev) => {
        if (prev.some((item) => item.symptomCategoryCode === code)) {
          return prev;
        }
        return [...prev, { symptomCategoryCode: code, symptomCategory }];
      });
    } else {
      setScList((prev) =>
        prev.filter((item) => item.symptomCategoryCode !== code),
      );
    }
  };

  const onSubmit = () => {
    setEditValues((prev) => ({
      ...prev,
      [data.oid]: {
        ...prev[data.oid],
        symptomCategoryInfo: scList,
      },
    }));
    onClose();
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='640px'>
        <ModalHeader title='증상 수정' onClose={onClose} />
        <div className='modal_body'>
          <div className='bg_wwrap mt-10px pd-20px '>
            <div className='checkbox_sec_grid2'>
              {sc?.map((item: GetCommcodeForm) => (
                <div className='checkbox_group' key={item.code}>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id={item.code}
                    checked={scList.some(
                      (sc) => sc.symptomCategoryCode === item.code,
                    )}
                    onChange={(e) =>
                      handleCheckboxChange(
                        item.codeValue,
                        item.code,
                        e.target.checked,
                      )
                    }
                  />
                  <label htmlFor={item.code} className='popup_check_label'>
                    {item.codeValue}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className='flex_row_between g-8px mt-20px'>
            <div className='flex_row g-8px'></div>
            <div className='flex_row g-8px'>
              <TotalBtn
                btnText='취소'
                className='line w-95px h-46px'
                onClick={onClose}
              />
              <TotalBtn
                btnText='저장'
                className='color-1 w-95px h-46px'
                onClick={onSubmit}
              />
            </div>
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default SymptomModifyModal;
