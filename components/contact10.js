import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Contact10 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div
        id={props.contact10Id}
        className="contact10-container1 thq-section-padding"
      >
        <div className="contact10-max-width thq-section-max-width">
          <div className="contact10-content1 thq-flex-row">
            <div className="contact10-content2">
              <h2 className="thq-heading-2">
                {props.heading1 ?? (
                  <Fragment>
                    <span className="contact10-text7">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_Cd2mNA'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h2>
            </div>
          </div>
          <div className="contact10-container2">
            <div className="contact10-container3">
              <h3 className="contact10-text2 thq-heading-3">
                {props.location1 ?? (
                  <Fragment>
                    <span className="contact10-text4">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_2ZZE4z'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </h3>
              <p className="contact10-text3 thq-body-large">
                {props.location1Description ?? (
                  <Fragment>
                    <span className="contact10-text5">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_tqKoJh'),
                        }}
                      ></span>
                    </span>
                  </Fragment>
                )}
              </p>
              <div className="contact10-container4">
                <img
                  alt="Headquarters Image"
                  src="/istockphoto-494254150-612x612-400h.jpg"
                  className="contact10-image thq-img-ratio-16-9"
                />
                <a
                  href="mailto:contac@uroboros.ee?subject="
                  className="contact10email"
                >
                  {props.eMAIL1 ?? (
                    <Fragment>
                      <span className="contact10-text6">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_H0PJh4'),
                          }}
                        ></span>
                      </span>
                    </Fragment>
                  )}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .contact10-container1 {
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact10-max-width {
            position: relative;
            align-self: center;
          }
          .contact10-content1 {
            width: 100%;
            justify-content: flex-start;
          }
          .contact10-content2 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .contact10-container2 {
            flex: 0 0 auto;
            width: 100%;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .contact10-container3 {
            flex: 0 0 auto;
            width: 100%;
            height: auto;
            display: flex;
            position: relative;
            flex-direction: column;
          }
          .contact10-text2 {
            top: -4px;
            right: 71px;
            width: 406px;
            height: 82px;
            position: absolute;
            text-align: justify;
          }
          .contact10-text3 {
            top: 71px;
            left: 568px;
            width: 235px;
            height: 44px;
            position: absolute;
          }
          .contact10-container4 {
            flex: 0 0 auto;
            width: auto;
            height: 350px;
            display: flex;
            align-items: flex-start;
            justify-content: undefined;
          }
          .contact10-image {
            width: 554px;
            height: 350px;
            object-fit: cover;
          }
          .contact10email {
            top: 103px;
            left: 567px;
            position: absolute;
            align-self: flex-start;
            text-decoration: none;
          }
          .contact10-text4 {
            display: inline-block;
          }
          .contact10-text5 {
            display: inline-block;
          }
          .contact10-text6 {
            display: inline-block;
          }
          .contact10-text7 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .contact10-content1 {
              align-items: flex-start;
              justify-content: flex-start;
            }
          }
          @media (max-width: 767px) {
            .contact10-content1 {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
            .contact10-image {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

Contact10.defaultProps = {
  location1: undefined,
  location1Description: undefined,
  eMAIL1: undefined,
  contact10Id: '',
  heading1: undefined,
}

Contact10.propTypes = {
  location1: PropTypes.element,
  location1Description: PropTypes.element,
  eMAIL1: PropTypes.element,
  contact10Id: PropTypes.string,
  heading1: PropTypes.element,
}

export default Contact10
