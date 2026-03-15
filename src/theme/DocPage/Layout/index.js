import React from 'react';
import clsx from 'clsx';
import { useDocsSidebar } from '@docusaurus/theme-common/internal';
import { splitColClassName } from '@site/src/utils/splitColClassName';
import DocPageLayoutSidebar from '@theme/DocPage/Layout/Sidebar';
import DocPageLayoutMain from '@theme/DocPage/Layout/Main';
import styles from './styles.module.css';

export default function DocPageLayout({ children, ...props }) {
  const sidebar = useDocsSidebar();
  const splitColumnClassName = splitColClassName('col--3', 'col--9');

  return (
    <div className={clsx(styles.docPage, 'row')}>
      {sidebar && (
        <div className={clsx(styles.sidebarContainer, splitColumnClassName[0])}>
          <DocPageLayoutSidebar {...props} />
        </div>
      )}
      <div className={clsx(splitColumnClassName[1], sidebar && styles.docWithSidebar)}>
        <DocPageLayoutMain>{children}</DocPageLayoutMain>
      </div>
    </div>
  );
}