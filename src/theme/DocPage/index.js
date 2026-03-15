import React from 'react';
import DocPageLayout from '@theme/DocPage/Layout';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useDocRouteMetadata } from '@docusaurus/theme-common/internal';

export default function DocPage(props) {
  const { route, versionMetadata, docListPath } = props;
  const { docElement, sidebarName, sidebarItemsGenerator } = useDocRouteMetadata(
    route,
  );

  return (
    <div className={ThemeClassNames.docs.docPage}>
      <DocPageLayout
        versionMetadata={versionMetadata}
        docListPath={docListPath}
        doc={docElement.props.content}
        sidebarName={sidebarName}
        sidebarItems={sidebarItemsGenerator()}>
        {docElement}
      </DocPageLayout>
    </div>
  );
}