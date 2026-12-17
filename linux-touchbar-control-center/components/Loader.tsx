import React, { useState, useEffect } from 'react';
import { Box, Svg } from 'react-drm';
import { THEME } from '@/lib/utils/configLoader';
import { imageSource } from '@/lib/utils/imageSource';
import path from 'path';

interface LoaderProps {
  width?: number;
  height?: number;
}

export function Loader({ width = 120, height = 60 }: LoaderProps) {
  const logo = imageSource(
    THEME.logo || path.resolve(process.cwd(), 'public/logo.png'),
    300,
    40,
    'xMidYMid meet',
  );

  if (logo) return <Svg src={logo} width={300} height={40} />;
  return <Spinner width={width} height={height} />;
}

function Spinner({ width, height }: Required<LoaderProps>) {
  const [offset, setOffset] = useState(685);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const progress = ((Date.now() - start) % 2000) / 2000;
      setOffset(685 - progress * 1370);
    }, 33);
    return () => clearInterval(id);
  }, []);

  return (
    <Box width={width} height={height} style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg
        src={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150"><path fill="none" stroke="#cccccc" stroke-width="6" stroke-linecap="round" stroke-dasharray="300 385" stroke-dashoffset="${offset}" d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"/></svg>`}
        width={width}
        height={height}
      />
    </Box>
  );
}
