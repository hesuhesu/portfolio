import useGetDepositExcelDownload from '../../hooks/excel/useGetDepositExcelDownload';
import useGetInventoryExcelDownload from '../../hooks/excel/useGetInventoryExcelDownload';
import useGetOrdersFranchiseIdExcelDownload from '../../hooks/excel/useGetOrdersFranchiseIdExcelDownload';
import useGetPostpaidFranchiseIdExcelDownload from '../../hooks/excel/useGetPostpaidFranchiseIdExcelDownload';
import useGetRepairExcelDownload from '../../hooks/excel/useGetRepairExcelDownload';
import useGetSaleExcelDownload from '../../hooks/excel/useGetSaleExcelDownload';
import { usePostCustomerExcel } from '../../hooks/excel/usePostCustomerExcel';

// C : 고객
// O : 주문
// I : 재고
// D : 예치금
// PD : 후입금
// P : 상품
// F : 가맹점
// S : 판매

const ExcelButton = ({
  type,
  payload,
  disable = false,
}: {
  type: string;
  payload: any;
  disable?: boolean;
}) => {
  const { mutate: postCustomerExcel } = usePostCustomerExcel(); // 고객 관리 엑셀
  const { mutate: getOrdersFranchiseIdExcelDownload } =
    useGetOrdersFranchiseIdExcelDownload();
  const { mutate: getInventoryExcelDownload } = useGetInventoryExcelDownload();
  const { mutate: getSaleExcelDownload } = useGetSaleExcelDownload();
  const { mutate: getRepairExcelDownload } = useGetRepairExcelDownload();
  const { mutate: getDepositExcelDownload } = useGetDepositExcelDownload();
  const { mutate: getPostpaidFranchiseIdExcelDownload } =
    useGetPostpaidFranchiseIdExcelDownload();

  const handleDownload = () => {
    if (type === 'C') postCustomerExcel(payload);
    else if (type === 'O') getOrdersFranchiseIdExcelDownload(payload);
    else if (type === 'I') getInventoryExcelDownload(payload);
    else if (type === 'S') getSaleExcelDownload(payload);
    else if (type === 'R') getRepairExcelDownload(payload);
    else if (type === 'D') getDepositExcelDownload(payload);
    else if (type === 'PD') getPostpaidFranchiseIdExcelDownload(payload);
  };

  return (
    <button
      className="btn btn-light color-3 w-120px btn_md ms-5px"
      type="button"
      onClick={handleDownload}
      disabled={disable}
    >
      <img
        src={process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'}
        alt=""
        className="me-5px"
      />
      엑셀 다운로드
    </button>
  );
};

export default ExcelButton;
