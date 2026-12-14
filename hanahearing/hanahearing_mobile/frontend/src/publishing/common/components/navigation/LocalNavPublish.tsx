import PageBreadcrumb, {
  type BreadcrumbItem,
} from '@/common/navigation/PageBreadcrumb';

/** 퍼블 호환 breadcrumb — to1/to2 로 상위 경로 클릭 이동 */
const LocalNavPublish = ({
  className,
  menu1,
  menu2,
  menu3,
  to1,
  to2,
}: {
  className?: string;
  menu1?: string;
  menu2?: string;
  menu3?: string;
  to1?: string;
  to2?: string;
}) => {
  const items: BreadcrumbItem[] = [];

  if (menu1) items.push({ label: menu1, to: to1 });
  if (menu2) items.push({ label: menu2, to: to2 });
  if (menu3) items.push({ label: menu3 });

  return <PageBreadcrumb items={items} className={className} />;
};

export default LocalNavPublish;
