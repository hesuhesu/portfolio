import { useEffect, useState } from 'react';
import { useModal } from '../../../common/hooks/useModal';
import ScheduleCustomerSearch from '../mod/ScheduleCustomerSearch';
import { ScheduleApiForm } from '../interface';
import AddChargeUserModal from '../../../common/component/modal/common/AddChargeUserModal';
import { GetCustomerChargeFranchiseIdFormItem } from '../../customer/register/left/interface';
import { franchiseIdAtom } from '../../../common/state';
import { useAtomValue } from 'jotai';

const Filter = ({
  searchParams,
  setSearchParams,
  selectfranchiseId,
}: {
  searchParams: ScheduleApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<ScheduleApiForm>>;
  selectfranchiseId: number | null;
}) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const [customerName, setCustomerName] = useState('');
  const [selectedEmployee, setSelectedEmployee] =
    useState<GetCustomerChargeFranchiseIdFormItem | null>(null);

  useEffect(() => {
    if (selectedEmployee) {
      const userIdArray = [selectedEmployee.userId];
      setSearchParams((prev) => {
        if (JSON.stringify(prev.userId) === JSON.stringify(userIdArray))
          return prev;
        return { ...prev, userId: userIdArray };
      });
    } else {
      setSearchParams((prev) => {
        if (prev.userId == null || prev.userId.length === 0) return prev;
        return { ...prev, userId: [] };
      });
    }
  }, [selectedEmployee]);

  useEffect(() => {
    setSelectedEmployee(null);
  }, [franchiseId]);

  const handleAddCustomer = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <AddChargeUserModal
          franchiseId={selectfranchiseId}
          select={setSelectedEmployee}
          depth={1}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body card_emp_list">
        <ul className="emp_list_selection">
          <li className="emp_select_btn">
            <button
              className="btn btn-light color-3 w-80px btn_sm"
              onClick={handleAddCustomer}
            >
              직원 선택
            </button>
          </li>
          {selectedEmployee && (
            <li className="emp_select">
              <div>직원명</div>
              <span></span>
              <div>{selectedEmployee?.name || ''}</div>
              <button
                className="btn btn-default p-0"
                onClick={() => {
                  setSelectedEmployee(null);
                  setSearchParams((prev) => ({
                    ...prev,
                    customerId: null,
                  }));
                }}
              >
                <img
                  className="m-0"
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/btn_del_phone.png'
                  }
                  alt=""
                />
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};
export default Filter;
