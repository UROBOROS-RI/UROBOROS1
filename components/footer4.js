import React, { Fragment } from 'react'
import Link from 'next/link'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Footer4 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <footer className="footer4-footer7 thq-section-padding">
        <div className="footer4-max-width thq-section-max-width">
          <div className="footer4-content">
            <div className="footer4-logo"></div>
            <div className="footer4-links">
              <Link href="/">
                <a className="footer4-link1 thq-body-small">
                  {props.link2 ?? (
                    <Fragment>
                      <span className="footer4-text7">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_9x1aYz'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </a>
              </Link>
              <a
                href="mailto:contact@uroboros.ee?subject="
                className="footer4-link2 thq-body-small"
              >
                {props.link4 ?? (
                  <Fragment>
                    <span className="footer4-text8">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_nFGbu3'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </a>
            </div>
          </div>
          <div className="footer4-credits">
            <div className="thq-divider-horizontal"></div>
            <div className="footer4-row">
              <div className="footer4-container">
                <span className="thq-body-small">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_O6QNVC'),
                    }}
                  ></span>
                </span>
              </div>
              <div className="footer4-footer-links">
                <span className="footer4-text2 thq-body-small">
                  {props.privacyLink ?? (
                    <Fragment>
                      <span className="footer4-text9">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_2lAzrZ'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
                <span className="thq-body-small">
                  {props.termsLink ?? (
                    <Fragment>
                      <span className="footer4-text5">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_dsjHfJ'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
                <span className="thq-body-small">
                  {props.cookiesLink ?? (
                    <Fragment>
                      <span className="footer4-text6">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_kW3Lvv'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <style jsx>
        {`
          .footer4-footer7 {
            width: 100%;
            height: auto;
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .footer4-max-width {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .footer4-content {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .footer4-logo {
            gap: 24px;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            overflow: hidden;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer4-links {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-items: flex-start;
          }
          .footer4-link1 {
            text-decoration: none;
          }
          .footer4-link2 {
            text-decoration: none;
          }
          .footer4-credits {
            gap: var(--dl-layout-space-twounits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .footer4-row {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
            justify-content: space-between;
          }
          .footer4-container {
            display: flex;
            align-items: flex-start;
          }
          .footer4-footer-links {
            gap: 24px;
            display: flex;
            align-items: flex-start;
          }
          .footer4-text2 {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
          }
          .footer4-text5 {
            display: inline-block;
          }
          .footer4-text6 {
            display: inline-block;
          }
          .footer4-text7 {
            display: inline-block;
          }
          .footer4-text8 {
            display: inline-block;
          }
          .footer4-text9 {
            display: inline-block;
          }
          @media (max-width: 767px) {
            .footer4-row {
              gap: var(--dl-layout-space-oneandhalfunits);
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
          }
          @media (max-width: 479px) {
            .footer4-max-width {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
            .footer4-links {
              flex-direction: column;
            }
            .footer4-footer-links {
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
          }
        `}
      </style>
    </>
  )
}

Footer4.defaultProps = {
  termsLink: undefined,
  cookiesLink: undefined,
  link2: undefined,
  link4: undefined,
  privacyLink: undefined,
}

Footer4.propTypes = {
  termsLink: PropTypes.element,
  cookiesLink: PropTypes.element,
  link2: PropTypes.element,
  link4: PropTypes.element,
  privacyLink: PropTypes.element,
}

export default Footer4
