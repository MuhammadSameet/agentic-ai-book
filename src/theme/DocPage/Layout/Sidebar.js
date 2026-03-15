import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { useDocsSidebar } from '@docusaurus/theme-common/internal';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useLocation } from '@docusaurus/router';
import styles from './styles.module.css';

const DocPageLayoutSidebar = ({ sidebarName, sidebarItems }) => {
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);

  // Determine if we should show the sidebar based on current path
  const shouldShowSidebar = location.pathname.includes('/docs') || location.pathname.includes('/blog');

  useEffect(() => {
    setShowSidebar(shouldShowSidebar);
  }, [location.pathname]);

  if (!shouldShowSidebar || !sidebarItems || sidebarItems.length === 0) {
    return null;
  }

  return (
    <div className={clsx(styles.sidebarContainer, 'col col--3')}>
      <aside
        className={clsx(
          ThemeClassNames.docs.docSidebarContainer,
          styles.sidebarContainer,
        )}
        onTransitionEnd={(e) => {
          if (e.propertyName === 'width' && !showSidebar) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}>
        <div className={styles.sidebar}>
          <nav className={clsx(ThemeClassNames.docs.docSidebarMenu, 'menu')}>
            <ul className={clsx('menu__list', styles.sidebarList)}>
              {sidebarItems.map((item, idx) => (
                <li key={idx} className="menu__list-item">
                  {item.type === 'category' ? (
                    <div className="menu__list-item-collapsible">
                      <span className="menu__list-item-collapsible-label">
                        {item.label}
                      </span>
                      {item.items && item.items.length > 0 && (
                        <ul className="menu__list">
                          {item.items.map((subItem, subIdx) => (
                            <li key={subIdx} className="menu__list-item">
                              <a
                                href={typeof subItem === 'string' ? subItem : subItem.href || '#'}
                                className={clsx('menu__link', {
                                  'menu__link--active': location.pathname === (typeof subItem === 'string' ? subItem : subItem.href),
                                })}>
                                {typeof subItem === 'string' ? subItem : subItem.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href || '#'}
                      className={clsx('menu__link', {
                        'menu__link--active': location.pathname === item.href,
                      })}>
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </div>
  );
};

export default DocPageLayoutSidebar;