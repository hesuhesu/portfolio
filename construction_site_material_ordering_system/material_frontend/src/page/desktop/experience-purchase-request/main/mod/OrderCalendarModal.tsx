import { useState } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomCalendar from '../../../../../common/components/calendar/CustomCalendar';
import { useModal } from '../../../../../common/hooks/useModal';
import CompleteModal from './CompleteModal';

const OrderCalendarModal = ({ data }: { data: any }) => {
  const { handleModal } = useModal();

  const [date, setDate] = useState<string>('');

  const handleSubmit = () => {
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

    // if (Number(quantity) > defaultQuantity) {
    //   handleModal({
    //     isOpen: true,
    //     title: '확인',
    //     contents: '지급수량이 요청수량보다 많습니다.',
    //     type: 'alert',
    //     depth: 3,
    //   });
    //   return;
    // }

    if (!date) {
      handleModal({
        isOpen: true,
        contents: '납기일자를 선택해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: `발주완료를 선택하였습니다.`,
      className: 'm_sm',
      contents: <CompleteModal data={{ ...data, dueDate: date }} />,
      type: '',
      depth: 3,
    });
  };
  return (
    <>
      <section className='modal_body w-800px h-550px'>
        <CustomCalendar
          onSelect={(selectedDate: string) => setDate(selectedDate)}
        />
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='선택완료'
            className='color1'
            onClick={handleSubmit}
          />
        </div>
      </footer>
    </>
  );
};

export default OrderCalendarModal;
