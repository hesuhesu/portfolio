import { useState } from 'react';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import dayjs from 'dayjs';
import { usePostHqInvoiceStatementFranchiseId } from '../../../bill/search/hooks/usePostHqInvoiceStatementFranchiseId';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostHqInvoiceStatementAllFranchise } from '../../../bill/search/hooks/usePostHqInvoiceStatementAllFranchise';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { useFormContext } from 'react-hook-form';
import { GetHqInvoiceApiForm } from '../interface';

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

const Header = ({
  getFranchise,
  onSubmit,
}: {
  getFranchise: ValuesForm[];
  onSubmit: (data: GetHqInvoiceApiForm) => void;
}) => {
  const { handleModal } = useModal();
  const [day, setDay] = useState<string>(dayjs().format('YYYY-MM'));
  const { watch, setValue, handleSubmit } =
    useFormContext<GetHqInvoiceApiForm>();

  const franchiseIdStr = watch('franchiseId');
  const valueForSelect =
    franchiseIdStr === '' ||
    franchiseIdStr === null ||
    franchiseIdStr === undefined
      ? -1
      : Number(franchiseIdStr);
  const { mutate: postHqInvoiceStatementFranchiseId } =
    usePostHqInvoiceStatementFranchiseId();
  const { mutate: postHqInvoiceStatementAllFranchise } =
    usePostHqInvoiceStatementAllFranchise();

  const handleInvoice = () => {
    const raw = watch('franchiseId');
    const selectedId = raw === '' || raw == null ? null : Number(raw);
    const isAll =
      selectedId == null || Number.isNaN(selectedId) || selectedId < 0;

    if (isAll) {
      handleModal({
        isOpen: true,
        title: '청구서 발행',
        contents: '전체 가맹점의 청구서를 발행하시겠습니까?',
        type: 'warning',
        callback: () =>
          postHqInvoiceStatementAllFranchise({
            statementMonth: dayjs(day).startOf('month').format('YYYY-MM-DD'),
            remark: '',
          }),
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '청구서 발행',
      contents: '해당 가맹점의 청구서를 발행하시겠습니까?',
      type: 'warning',
      callback: () =>
        postHqInvoiceStatementFranchiseId({
          franchiseId: selectedId,
          statementMonth: dayjs(day).startOf('month').format('YYYY-MM-DD'),
          remark: '',
        }),
    });
  };

  return (
    <>
      <div className="flex-start-between">
        <h3 className="page_title mb-20px">청구서관리</h3>
        <div className="title_right_wrap flex-center-between">
          <div className="frm_row">
            <FranchiseSelectForFilter
              value={Number.isNaN(valueForSelect) ? -1 : valueForSelect}
              onChange={(v) => {
                setValue(
                  'franchiseId',
                  v === null || v === -1 ? '' : String(v),
                );
                void handleSubmit(onSubmit)();
              }}
              franchiseList={getFranchise ?? []}
              label="가맹점"
              className="form-select w-135px"
              showAllOption={true}
            />
          </div>
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label ">
              기간
            </label>
            {/* <input type="date" className="form-control w-135px" /> */}
            <SingleDatepicker
              className="form-control w-135px"
              format={'month'}
              value={day}
              onChange={(date) => setDay(date)}
            />
          </div>
          <button
            className="btn btn-primary w-107px h-34px btn_md ms-20px"
            onClick={handleInvoice}
          >
            청구서 발행
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
