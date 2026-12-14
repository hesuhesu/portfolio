import { GenericTable } from '../../../../../common/component/table/GenericTable';
import { GetBrandTemplatesListFormItem } from '../../../interface';

interface BrandTemplateTableProps {
  rows: GetBrandTemplatesListFormItem[];
}

const BrandTemplateTable = ({ rows }: BrandTemplateTableProps) => {
  const columns = [
    {
      key: 'templtName',
      title: '템플릿명',
      width: '30%',
      render: (value: string) => value ?? '-',
    },
    {
      key: 'templateCode',
      title: '템플릿 코드',
      width: '180px',
      className: 'text-center',
      render: (value: string) => (value ? <code>{value}</code> : '-'),
    },
    {
      key: 'templateStatusLabel',
      title: '상태',
      width: '120px',
      className: 'text-center',
      render: (value: string) => value ?? '-',
    },
    {
      key: 'send_variable',
      title: '치환 변수',
      render: (value: string[]) =>
        value && value.length > 0 ? value.join(', ') : '-',
    },
    {
      key: 'create_at',
      title: '생성일',
      width: '200px',
      className: 'text-center',
      render: (value: string) => value ?? '-',
    },
  ];

  return (
    <div className="table_scroll mb-25px">
      <GenericTable<GetBrandTemplatesListFormItem>
        columns={columns}
        data={rows}
        sorting={true}
        emptyTrMsg="데이터가 없습니다."
      />
    </div>
  );
};

export default BrandTemplateTable;
