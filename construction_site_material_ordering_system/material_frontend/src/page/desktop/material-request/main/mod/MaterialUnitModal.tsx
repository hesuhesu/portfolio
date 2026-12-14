import { useState } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import CompleteModal from './CompleteModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { toQuantityNumber } from '../../../../../common/utils/unformatNumber';

const MaterialUnitModal = ({
  defaultQuantity,
  data,
}: {
  defaultQuantity: number;
  data: any;
}) => {
  const { handleModal } = useModal();

  const initialQty = toQuantityNumber(data?.quantity);
  const [quantity, setQuantity] = useState<string>(
    Number.isFinite(initialQty) ? String(initialQty) : '',
  );

  const handleSubmit = () => {
    const qty = toQuantityNumber(quantity);
    // if (!quantity) {
    //   handleModal({
    //     isOpen: true,
    //     title: '알림',
    //     contents: '지급수량을 입력해주세요.',
    //     type: 'alert',
    //     depth: 3,
    //   });
    //   return;
    // }

    // if (quantity > defaultQuantity) {
    //   handleModal({
    //     isOpen: true,
    //     title: '확인',
    //     contents: '지급수량이 요청수량보다 많습니다.',
    //     type: 'alert',
    //     depth: 3,
    //   });
    //   return;
    // }

    if (qty < defaultQuantity) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: (
          <>
            지급수량이 요청수량보다 적습니다.
            <br />
            나머지 수량{' '}
            <span className='point'>{formatNumberComma(defaultQuantity - qty)}</span>
            (단위)은 구매요청으로 처리할까요?
            <br />
            <span className='t-mini mt-20px'>
              아니오 선택시 입력한 수량으로 완료처리 됩니다.
            </span>
          </>
        ),
        type: 'select',
        depth: 3,
        btnText: '네',
        btnText2: '아니오',
        callback: () => {
          handleModal({
            isOpen: true,
            title: `지급완료를 선택하였습니다.`,
            className: 'm_sm',
            contents: (
              <CompleteModal
                elseQuantity={defaultQuantity - qty}
                quantity={qty}
                data={data}
              />
            ),
            type: '',
            depth: 4,
          });
        },
        closeAction2: () => {
          handleModal({
            isOpen: true,
            title: `지급완료를 선택하였습니다.`,
            className: 'm_sm',
            contents: <CompleteModal quantity={qty} data={data} />,
            type: '',
            depth: 4,
          });
        },
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: `지급완료를 선택하였습니다.`,
      className: 'm_sm',
      contents: <CompleteModal quantity={qty} data={data} />,
      type: '',
      depth: 3,
    });
  };

  return (
    <>
      <section className='modal_body'>
        <div className='input_group text mb-12px disabled'>
          <span className='left'>요청수량</span>
          <input
            type='text'
            className='my_input t-right'
            disabled
            value={defaultQuantity}
          />
          <span className='right'>(단위)</span>
        </div>
        <div className='input_group text'>
          <span className='left'>지급수량</span>
          <input
            type='number'
            className='my_input t-right'
            value={quantity}
            onChange={(e) => {
              const onlyNumber = e.target.value.replace(/[^0-9]/g, '');
              setQuantity(onlyNumber);
            }}
          />
          <span className='right'>(단위)</span>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='지급완료'
            className='color1'
            onClick={handleSubmit}
          />
        </div>
      </footer>
    </>
  );
};

export default MaterialUnitModal;
