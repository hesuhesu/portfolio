import { Link } from 'react-router-dom';

export type BreadcrumbItem = {
  label: string;
  to?: string;
};

type PageBreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
};

/** 클릭 가능 breadcrumb — 마지막 항목만 현재 페이지 */
function PageBreadcrumb({ items, className }: PageBreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav className={`local_nav ${className ?? ''}`.trim()} aria-label="현재 위치">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const menuClass = `local_menu menu${index + 1}`;
        const greyClass = index === 1 && items.length >= 3 ? ' grey' : '';
        const classNames = `${menuClass}${greyClass}`.trim();

        if (item.to && !isLast) {
          return (
            <Link key={`${item.label}-${index}`} to={item.to} className={classNames}>
              {item.label}
            </Link>
          );
        }

        return (
          <span key={`${item.label}-${index}`} className={classNames}>
            {item.label}
          </span>
        );
      })}
    </nav>
  );
}

export default PageBreadcrumb;
