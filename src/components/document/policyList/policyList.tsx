// import styles from './policyList.module.css';
import type { PolicyItem } from '@/types';

type PolicyListProps = React.HTMLAttributes<HTMLDivElement> & {
  items: PolicyItem[];
};

export const PolicyList = ({ items }: PolicyListProps) => (
  <ul className="max-desktop:text-xs flex flex-col gap-2 px-4 text-base">
    {items.map((i, idx) =>
      typeof i === 'string' ? (
        <li key={idx}>{i}</li>
      ) : (
        <li key={idx}>
          {i.item}
          {i.items && <PolicyList items={i.items} />}
        </li>
      )
    )}
  </ul>
);
