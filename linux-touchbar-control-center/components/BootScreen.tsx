import React from 'react';
import { Box, Svg } from 'react-drm';
import { Loader } from './Loader';
import { THEME } from '@/lib/utils/configLoader';
import { SELECTED_THEME } from '@/lib/theme';
import { imageSource } from '@/lib/utils/imageSource';

interface BootScreenProps {
  width: number;
  height: number;
  opacity: number;
}

const LOGO_WIDTH = 883;
const LOGO_HEIGHT = 235;

export function BootScreen({ width, height, opacity }: BootScreenProps) {
  const logo = imageSource(
    THEME.logo || process.env.REACT_DRM_BOOT_LOGO,
    LOGO_WIDTH,
    LOGO_HEIGHT,
    'xMidYMid meet',
  );
  const background = THEME.backgroundMode === 'color'
    ? THEME.backgroundColor
    : SELECTED_THEME.background;
  const backgroundImage = THEME.backgroundMode === 'image'
    ? imageSource(THEME.backgroundImage, width, height, 'xMidYMid slice')
    : null;

  if (logo) {
    const logoHeight = Math.min(38, Math.round(height * 0.64));
    const logoWidth = Math.round(logoHeight * LOGO_WIDTH / LOGO_HEIGHT);
    return (
      <Box
        width={width}
        height={height}
        style={{
          width,
          height,
          position: 'relative',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: background,
          overflow: 'hidden',
        }}
      >
        {backgroundImage && (
          <Svg
            x={0}
            y={0}
            width={width}
            height={height}
            src={backgroundImage}
            style={{ position: 'absolute', zIndex: -1 }}
          />
        )}
        <Svg src={logo} width={logoWidth} height={logoHeight} />
        <Box
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width,
            height,
            backgroundColor: `rgba(0,0,0,${(1 - opacity).toFixed(3)})`,
          }}
        />
      </Box>
    );
  }

  return (
    <Box width={width} height={height} style={{ alignItems: 'center', justifyContent: 'center', opacity, backgroundColor: background }}>
      {backgroundImage && (
        <Svg
          x={0}
          y={0}
          width={width}
          height={height}
          src={backgroundImage}
          style={{ position: 'absolute', zIndex: -1 }}
        />
      )}
      <Loader width={120} height={height} />
    </Box>
  );
}