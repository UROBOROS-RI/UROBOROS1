import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner3 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div
        className={`banner3-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="banner3-container2"></div>
        <div className="banner3-max-width thq-section-max-width">
          <div className="banner3-container3"></div>
          <h3 className="banner3-heading thq-heading-3">
            {props.content1 ?? (
              <Fragment>
                <span className="banner3-text">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_7vI0xz'),
                    }}
                  ></span>
                </span>
              </Fragment>
            )}
          </h3>
        </div>
        <img
          alt={props.imageAlt5}
          src={props.imageSrc5}
          className="banner3-image"
        />
      </div>
      <style jsx>
        {`
          .banner3-container1 {
            gap: var(--dl-layout-space-unit);
            height: 888px;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .banner3-container2 {
            flex: 0 0 auto;
            width: auto;
            border: 2px dashed rgba(120, 120, 120, 0.4);
            height: auto;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .banner3-max-width {
            gap: var(--dl-layout-space-oneandhalfunits);
            top: 128px;
            right: 16px;
            width: 739px;
            height: 424px;
            display: flex;
            z-index: 100;
            position: absolute;
            align-items: center;
            flex-direction: column;
          }
          .banner3-container3 {
            gap: var(--dl-layout-space-halfunit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .banner3-heading {
            top: 136px;
            left: 0px;
            right: 0px;
            width: 575px;
            height: 0px;
            margin: auto;
            position: absolute;
            text-align: justify;
          }
          .banner3-image {
            top: 114px;
            left: 78px;
            width: 480px;
            height: 539px;
            position: absolute;
            object-fit: cover;
          }
          .banner3-text {
            color: var(--dl-color-theme-neutral-dark);
            display: inline-block;
          }
          .banner3root-class-name {
            fill: var(--dl-color-theme-neutral-dark);
            color: var(--dl-color-theme-neutral-dark);
          }
        `}
      </style>
    </>
  )
}

Banner3.defaultProps = {
  imageAlt5: 'image',
  content1: undefined,
  rootClassName: '',
  imageSrc5: '/definitiva%20logo%20uro%20(1)-600h.png',
}

Banner3.propTypes = {
  imageAlt5: PropTypes.string,
  content1: PropTypes.element,
  rootClassName: PropTypes.string,
  imageSrc5: PropTypes.string,
}

export default Banner3
