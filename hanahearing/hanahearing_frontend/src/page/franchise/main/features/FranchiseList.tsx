import TreeList, { FileNode } from '../../../../common/component/tree/TreeList';

const FranchiseList = ({
  data,
  selectFranchise,
  setSelectFranchise,
  editTab1Mode,
  setEditTab1Mode,
  setSelectTabs,
}: {
  data: FileNode[];
  selectFranchise: number | null;
  setSelectFranchise: (id: number | null) => void;
  editTab1Mode: number;
  setEditTab1Mode: (value: number) => void;
  setSelectTabs: (value: string) => void;
}) => {
  const handleClick = () => {
    setEditTab1Mode(3);
    setSelectTabs('가맹점 정보');
  };

  return (
    <div className="card-body">
      <div className="d-flex align-items-start justify-content-between mb-15px">
        <h3 className="card_heading">가맹점 목록</h3>
        <button
          className="btn btn-light color-3 w-54px btn_xs ms-20px"
          onClick={handleClick}
        >
          추가
        </button>
      </div>
      <div className="tree_wrap">
        <TreeList
          file={{
            franchiseId: 0,
            centerName: '전체',
            open: true,
            children: data,
          }}
          depth={1}
          selectFranchise={selectFranchise}
          editTab1Mode={editTab1Mode}
          setSelectFranchise={setSelectFranchise}
        />
      </div>
    </div>
  );
};

export default FranchiseList;
