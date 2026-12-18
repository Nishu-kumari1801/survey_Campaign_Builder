import Lottie from 'lottie-react';
import PreviewButton from './PreviewButton.jsx';
import { getMargin, getTextStyle } from '../../utils/styleHelpers.js';

// Thank You page: uploaded media, title, subtitle and button
export default function ThankYouPage({ thankYou, style, onButtonClick }) {
  const media = thankYou.media;
  const img = style.tyImage;

  return (
    <div>
      {media && (
        <div style={{ display: 'flex', justifyContent: 'center', margin: getMargin(img) }}>
          {media.type === 'lottie' ? (
            <div style={{ width: img.width, height: img.height }}>
              <Lottie animationData={media.data} loop />
            </div>
          ) : (
            <img src={media.src} alt="" style={{ width: img.width, height: img.height, objectFit: 'contain', maxWidth: '100%' }} />
          )}
        </div>
      )}
      <div style={getTextStyle(style.tyTitle)}>{thankYou.title}</div>
      <div style={getTextStyle(style.tySubtitle)}>{thankYou.subtitle}</div>
      <PreviewButton style={style.tyButton} onClick={onButtonClick}>{thankYou.cta}</PreviewButton>
    </div>
  );
}
