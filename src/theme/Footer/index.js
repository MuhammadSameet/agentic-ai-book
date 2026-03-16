import React from 'react';
import { useThemeConfig } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';
import './styles.css';

function FooterLink({ to, href, label }) {
  const toUrl = useBaseUrl(to);
  const normalizedHref = useBaseUrl(href, { forcePrependBaseUrl: true });

  return (
    <li className="footer-link-item">
      <Link
        {...(href
          ? {
              href: normalizedHref,
              target: '_blank',
              rel: 'noopener noreferrer',
            }
          : {
              to: toUrl,
            })}>
        {label}
      </Link>
    </li>
  );
}

export default function Footer() {
  const { footer } = useThemeConfig();

  if (!footer) {
    return null;
  }

  const { copyright, links = [] } = footer;

  return (
    <footer className="custom-footer">
      <div className="footer-container">
        <div className="footer-cols">
          {links.map((linkItem, i) => (
            <div key={i} className="footer-col">
              {linkItem.title != null && (
                <h4 className="footer-col-title">{linkItem.title}</h4>
              )}
              {linkItem.items != null && linkItem.items.length > 0 && (
                <ul className="footer-links">
                  {linkItem.items.map((item, key) =>
                    item.html ? (
                      <li
                        key={key}
                        className="footer-link-item"
                        dangerouslySetInnerHTML={{ __html: item.html }}
                      />
                    ) : (
                      <FooterLink key={item.href || item.to} {...item} />
                    )
                  )}
                </ul>
              )}
            </div>
          ))}
        </div>
        {copyright && (
          <div className="footer-bottom">
            <p className="footer-copyright">{copyright}</p>
          </div>
        )}
      </div>
    </footer>
  );
}
