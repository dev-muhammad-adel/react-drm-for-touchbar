import React from 'react';
import { Box, SAFE_INSET_X, SAFE_INSET_Y, Svg } from 'react-drm';
import { THEME } from '@/lib/utils/configLoader';
import { SELECTED_THEME } from '@/lib/theme';
import { imageSource } from '@/lib/utils/imageSource';

interface SafeAreaProps {
  width: number;
  height: number;
  fontFamily?: string;
  children: (width: number, height: number) => React.ReactNode;
}

export function SafeArea({ width, height, fontFamily, children }: SafeAreaProps) {
  const background = THEME.backgroundMode === 'color'
    ? THEME.backgroundColor
    : SELECTED_THEME.background;
  const image = THEME.backgroundMode === 'image'
    ? imageSource(THEME.backgroundImage, width, height, 'xMidYMid slice')
    : null;

  return (
    <Box style={{
      paddingTop:    SAFE_INSET_Y,
      paddingBottom: SAFE_INSET_Y,
      paddingLeft:   SAFE_INSET_X,
      paddingRight:  SAFE_INSET_X,
      width, height,
      backgroundColor: background,
      ...(fontFamily ? { fontFamily } : {}),
    }}>
      {image && (
        <Svg
          x={0}
          y={0}
          width={width}
          height={height}
          src={image}
          style={{ position: 'absolute', zIndex: -1 }}
        />
      )}
      {children(width - SAFE_INSET_X * 2, height - SAFE_INSET_Y * 2)}
    </Box>
  );
}
