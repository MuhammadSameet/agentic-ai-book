import React from 'react';
import clsx from 'clsx';
import { useDocsPreferredVersion } from '@docusaurus/theme-common/internal';
import { useDocsVersion } from '@docusaurus/plugin-content-docs/client';
import styles from './styles.module.css';

export default function DocPageLayoutMain({ children }) {
  const { versionMetadata } = useDocsVersion();
  const { savePreferredVersionName } = useDocsPreferredVersion({
    pluginId: versionMetadata.pluginId,
  });

  return (
    <main
      id="main-content"
      className={clsx(styles.docMainContainer, 'container padding-top--md')}>
      {children}
    </main>
  );
}