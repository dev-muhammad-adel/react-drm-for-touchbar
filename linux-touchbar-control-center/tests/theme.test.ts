import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import os from 'os';
import path from 'path';
import { resolveTheme } from '../lib/theme';
import { imageSource } from '../lib/utils/imageSource';

test('theme resolution preserves presets and applies custom palette overrides when enabled', () => {
  const preset = resolveTheme('adwaitadark', false, { primary: '#123456' });
  assert.equal(preset.primary, '#3584e4');

  const custom = resolveTheme('adwaitadark', true, {
    primary: '#123456',
    background: '#010203',
  });
  assert.equal(custom.primary, '#123456');
  assert.equal(custom.background, '#010203');
});

test('image source wraps raster images with fit settings and passes SVG files through', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'touchbar-image-'));
  try {
    const png = path.join(dir, 'background.png');
    const svg = path.join(dir, 'logo.svg');
    writeFileSync(png, Buffer.from([1, 2, 3]));
    writeFileSync(svg, '<svg/>');

    const background = imageSource(png, 2008, 60, 'xMidYMid slice');
    assert.ok(background?.includes('preserveAspectRatio="xMidYMid slice"'));
    assert.ok(background?.includes('data:image/png;base64,AQID'));
    assert.equal(imageSource(svg, 300, 40, 'xMidYMid meet'), svg);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
