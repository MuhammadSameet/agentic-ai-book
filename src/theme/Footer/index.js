import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useThemeConfig } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';

function FooterLink({ to, href, label, prependBaseUrlToHref, ...props }) {
  const toUrl = useBaseUrl(to);
  const normalizedHref = useBaseUrl(href, { forcePrependBaseUrl: true });

  return (
    <Link
      {...(href
        ? {
            href: prependBaseUrlToHref ? normalizedHref : href,
          }
        : {
            to: toUrl,
          })}
      {...props}>
      {label}
    </Link>
  );
}

const FooterLogo = ({ logo, alt }) => (
  <img src={useBaseUrl(logo.src)} alt={alt} role="img" />
);

function SimpleFooter() {
  const { footer } = useThemeConfig();

  if (!footer) {
    return null;
  }

  const { copyright, links = [], logo } = footer;

  return (
    <footer
      className={clsx('footer', {
        'footer--dark': footer.style === 'dark',
      })}>
      <div className="container container-fluid">
        {links && links.length > 0 && (
          <div className="row footer__links">
            {links.map((linkItem, i) => (
              <div key={i} className="col col--3">
                {linkItem.title != null ? (
                  <h4 className="footer__title">{linkItem.title}</h4>
                ) : null}
                {linkItem.items != null &&
                Array.isArray(linkItem.items) &&
                linkItem.items.length > 0 ? (
                  <ul className="footer__items">
                    {linkItem.items.map((item, key) =>
                      item.html ? (
                        <div
                          key={key}
                          className="footer__item"
                          dangerouslySetInnerHTML={{
                            __html: item.html,
                          }}
                        />
                      ) : (
                        <div key={item.href || item.to} className="footer__item">
                          <FooterLink {...item} />
                        </div>
                      )
                    )}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        )}
        {(logo || copyright) && (
          <div className="text--center">
            {logo && logo.src && (
              <div className="margin-bottom--sm">
                {logo.href ? (
                  <a
                    href={logo.href}
                    target={logo.target}
                    rel="noopener noreferrer"
                    className="footer__logo-link">
                    <FooterLogo logo={logo} alt={logo.alt} />
                  </a>
                ) : (
                  <FooterLogo logo={logo} alt={logo.alt} />
                )}
              </div>
            )}
            {copyright ? (
              <div
                className="footer__copyright"
                dangerouslySetInnerHTML={{
                  __html: copyright,
                }}
              />
            ) : null}
          </div>
        )}
      </div>
    </footer>
  );
}

function ComplexFooter() {
  const { footer } = useThemeConfig();

  if (!footer) {
    return null;
  }

  const { copyright, links = [], logo } = footer;

  return (
    <footer
      className={clsx('footer', {
        'footer--dark': footer.style === 'dark',
      })}>
      <div className="container container-fluid">
        <div className="row">
          <div className="col col--3">
            {logo && logo.src && (
              <div className="margin-bottom--sm">
                {logo.href ? (
                  <a
                    href={logo.href}
                    target={logo.target}
                    rel="noopener noreferrer"
                    className="footer__logo-link">
                    <FooterLogo logo={logo} alt={logo.alt} />
                  </a>
                ) : (
                  <FooterLogo logo={logo} alt={logo.alt} />
                )}
              </div>
            )}
          </div>
          {links && links.length > 0 && (
            <div className="col col--9">
              <div className="row footer__links">
                {links.map((linkItem, i) => (
                  <div key={i} className="col col--3">
                    {linkItem.title != null ? (
                      <h4 className="footer__title">{linkItem.title}</h4>
                    ) : null}
                    {linkItem.items != null &&
                    Array.isArray(linkItem.items) &&
                    linkItem.items.length > 0 ? (
                      <ul className="footer__items">
                        {linkItem.items.map((item, key) =>
                          item.html ? (
                            <li
                              key={key}
                              className="footer__item"
                              dangerouslySetInnerHTML={{
                                __html: item.html,
                              }}
                            />
                          ) : (
                            <li key={item.href || item.to} className="footer__item">
                              <FooterLink {...item} />
                            </li>
                          )
                        )}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        {copyright && (
          <div className="footer__bottom text--center">
            <div
              className="footer__copyright"
              dangerouslySetInnerHTML={{
                __html: copyright,
              }}
            />
          </div>
        )}
      </div>
    </footer>
  );
}

export default function Footer() {
  const { footer } = useThemeConfig();

  if (!footer) {
    return null;
  }

  // Determine if we should use the complex layout based on the number of links
  const hasManyLinks = footer.links && footer.links.some(link => link.items && link.items.length > 4);

  return hasManyLinks ? <ComplexFooter /> : <SimpleFooter />;
}