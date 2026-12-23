import { memo } from 'react';

export type PixelItemName =
  | 'emerald'
  | 'chest'
  | 'cube3d'
  | 'phone'
  | 'command'
  | 'sword'
  | 'fishing_rod'
  | 'coin'
  | 'book'
  | 'database'
  | 'shield'
  | 'wheat'
  | 'backpack'
  | 'converter'
  | 'jar'
  | 'furniture';

interface PixelSpriteProps {
  grid: readonly string[];
  palette: Record<string, string>;
  size?: number;
  className?: string;
  label?: string;
}

const PixelSprite = memo(function PixelSprite({
  grid,
  palette,
  size = 24,
  className = '',
  label,
}: PixelSpriteProps) {
  const height = grid.length;
  const width = grid[0]?.length ?? 16;

  return (
    <svg
      width={size}
      height={Math.round((size * height) / width)}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`pixel-art block shrink-0 ${className}`}
    >
      {grid.map((row, y) =>
        row.split('').map((cell, x) => {
          const fill = palette[cell];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
});

const CAPY_GRID = [
  '...........gg.......',
  '..........ggG.......',
  '........ooOOo.......',
  '.......oOYYYYo......',
  '.......oOOOOOo......',
  '....kk..oOOOo..kk...',
  '...kDDk.kkkkk.kDDk..',
  '...kBBDkLLLLLkDBBk..',
  '..kBBBBBBBBBBBBBBk..',
  '..kBBkBBLLLLLBBkBk..',
  '..kBBBBBMMMMMBBBBk..',
  '..kBBBBMMkMkMMBBBk..',
  '..kBBDDMMMMMMMDDDk..',
  '...kBBBDDMMMDDDBk...',
  '...kBBBBBBBBBBBBk...',
  '....kDDBB..BBDDk....',
  '....kDDk....kDDk....',
  '.....kk......kk.....',
] as const;

const CAPY_PALETTE: Record<string, string> = {
  k: '#1c1510',
  L: '#d9a574',
  B: '#b37a4e',
  D: '#80502e',
  M: '#5c361d',
  o: '#9c561a',
  O: '#e39a4b',
  Y: '#ffd080',
  g: '#2e8b57',
  G: '#46c47e',
};

const LANTERN_GRID = [
  '......kkkk......',
  '......k..k......',
  '.....kkkkkk.....',
  '....kSSSSSSk....',
  '...kkkkkkkkkk...',
  '...kIYYWWYYIk...',
  '...kIYWWWWYIk...',
  '...kIYYWWYYIk...',
  '...kIOYYYYOIk...',
  '...kIIOOOOIIk...',
  '...kkkkkkkkkk...',
  '....kSSSSSSk....',
  '.....kkkkkk.....',
] as const;

const LANTERN_PALETTE: Record<string, string> = {
  k: '#191614',
  I: '#3d3834',
  S: '#5e5650',
  O: '#d9822b',
  Y: '#f3b756',
  W: '#fff0bd',
};

const ITEM_GRIDS: Record<
  PixelItemName,
  { grid: readonly string[]; palette: Record<string, string> }
> = {
  emerald: {
    grid: [
      '......kkkk......',
      '.....kGGGGk.....',
      '....kGWGGMGk....',
      '...kGWWGGMMGk...',
      '...kGWGGGGMMk...',
      '...kGGGGGMMDk...',
      '...kGGGGMMDDk...',
      '...kGGGMMDDDk...',
      '....kGMMDDDk....',
      '.....kDDDDk.....',
      '......kkkk......',
    ],
    palette: {
      k: '#0d2116',
      W: '#a6f7c8',
      G: '#46c47e',
      M: '#229154',
      D: '#165e37',
    },
  },
  chest: {
    grid: [
      '..kkkkkkkkkkkk..',
      '.kLLLLLLLLLLLLk.',
      '.kLBBBBBBBBBBBk.',
      '.kLBBBBYYBBBBBk.',
      '.kkkkkkkkkkkkkk.',
      '.kDDDDDYYDDDDDk.',
      '.kDDDDDyyDDDDDk.',
      '.kDDDDDDDDDDDDk.',
      '.kDSSSSSSSSSSDk.',
      '.kDDDDDDDDDDDDk.',
      '..kkkkkkkkkkkk..',
    ],
    palette: {
      k: '#1a120b',
      L: '#b8844c',
      B: '#946334',
      D: '#6e4723',
      S: '#573619',
      Y: '#e39a4b',
      y: '#8f5d24',
    },
  },
  cube3d: {
    grid: [
      '......kkkk......',
      '....kkLLLLkk....',
      '..kkLLLLLLLLkk..',
      '.kLLLLLLLLLLLLk.',
      '.kBkkLLLLLLkkDk.',
      '.kBBBkkLLkkDDDk.',
      '.kBBBBkkkkDDDDk.',
      '.kBBGBBkkDDGDDk.',
      '.kBBBBk..kDDDDk.',
      '..kkBBk..kDDkk..',
      '....kkk..kkk....',
    ],
    palette: {
      k: '#161310',
      L: '#f2ece1',
      B: '#b8ab99',
      D: '#7a6e5e',
      G: '#46c47e',
    },
  },
  phone: {
    grid: [
      '....kkkkkkkk....',
      '...kSSSSSSSSk...',
      '...kSCCCCCCSk...',
      '...kSCWWWWCSk...',
      '...kSCCGGCCSk...',
      '...kSCCGGCCSk...',
      '...kSCCCCCCSk...',
      '...kSCCCCCCSk...',
      '...kSSSkkSSSk...',
      '...kSSSSSSSSk...',
      '....kkkkkkkk....',
    ],
    palette: {
      k: '#141210',
      S: '#615950',
      C: '#253c4a',
      W: '#58b4e3',
      G: '#46c47e',
    },
  },
  command: {
    grid: [
      '..kkkkkkkkkkkk..',
      '.kBBBBBBBBBBBBk.',
      '.kBGGGGGGGGGGDk.',
      '.kBGk..kk..kGDk.',
      '.kBGk.kYYk.kGDk.',
      '.kBG..kGGk..GDk.',
      '.kBGk.kYYk.kGDk.',
      '.kBGk..kk..kGDk.',
      '.kBGGGGGGGGGGDk.',
      '.kDDDDDDDDDDDDk.',
      '..kkkkkkkkkkkk..',
    ],
    palette: {
      k: '#1a1410',
      B: '#b3835a',
      D: '#7a5233',
      G: '#3e352e',
      Y: '#e39a4b',
    },
  },
  sword: {
    grid: [
      '...........kkkk.',
      '..........kWWCk.',
      '.........kWCCCk.',
      '........kWCCCk..',
      '.......kWCCCk...',
      '..kk..kWCCCk....',
      '..kYk.kCCCk.....',
      '...kYkCCCk......',
      '....kYYkk.......',
      '...kBkkYk.......',
      '..kBk..kk.......',
      '..kk............',
    ],
    palette: {
      k: '#141210',
      W: '#c9f5dc',
      C: '#46c47e',
      Y: '#e39a4b',
      B: '#7a5233',
    },
  },
  fishing_rod: {
    grid: [
      '..........kkkk..',
      '.........kBBBbk.',
      '........kBBk.Sk.',
      '.......kBBk..Sk.',
      '......kBBk...Sk.',
      '.....kBBk....Sk.',
      '....kBBk...kkSk.',
      '...kBBk...kCCSk.',
      '..kDDk....kCCCk.',
      '.kDDk......kkk..',
      '.kkk............',
    ],
    palette: {
      k: '#161310',
      B: '#b8844c',
      b: '#d4a36a',
      D: '#6e4723',
      S: '#c9c2b8',
      C: '#4ea8de',
    },
  },
  coin: {
    grid: [
      '.....kkkkkk.....',
      '...kkYYYYYYkk...',
      '..kYYOOOOOOYYk..',
      '..kYOYYWWYYOYk..',
      '.kYOYYOYYOYYOYk.',
      '.kYOYYOOOOYYOYk.',
      '.kYOYYOYYOYYOYk.',
      '..kYOYYYYYYOYk..',
      '..kYYOOOOOOYYk..',
      '...kkYYYYYYkk...',
      '.....kkkkkk.....',
    ],
    palette: {
      k: '#261a0a',
      Y: '#f2b84b',
      O: '#bd7a1c',
      W: '#fff0bd',
    },
  },
  book: {
    grid: [
      '...kkkkkkkkkk...',
      '..kRRBBBBBBBRk..',
      '.kRRBBBBBBBBBk..',
      '.kRBBYYYYYYBBk..',
      '.kRBBBBBBBBBBk..',
      '.kRBBWWWWWWBBk..',
      '.kRBBBBBBBBBBk..',
      '.kRPPPPPPPPPPk..',
      '.kRPWWWWWWWWPk..',
      '..kkkkkkkkkkkk..',
    ],
    palette: {
      k: '#1a120d',
      R: '#8c3b32',
      B: '#b5564a',
      Y: '#e39a4b',
      W: '#f2ece1',
      P: '#bfb5a4',
    },
  },
  database: {
    grid: [
      '...kkkkkkkkkk...',
      '..kLLLLLLLLLLk..',
      '.kLBBBBBBBBBBBk.',
      '.kBBBBGGGBBBBBk.',
      '.kSSSSSSSSSSSSk.',
      '.kBBBBGGGBBBBBk.',
      '.kSSSSSSSSSSSSk.',
      '.kBBBBYYBBBBBBk.',
      '.kDDDDDDDDDDDDk.',
      '..kkkkkkkkkkkk..',
    ],
    palette: {
      k: '#141210',
      L: '#8a8278',
      B: '#635c54',
      S: '#3d3833',
      D: '#292522',
      G: '#46c47e',
      Y: '#e39a4b',
    },
  },
  shield: {
    grid: [
      '..kkkkkkkkkkkk..',
      '.kLLLLLLLLLLLLk.',
      '.kLBBBBBBBBBBBk.',
      '.kLBBGGGGGGGBBk.',
      '.kLBBGWWGGGGGBk.',
      '.kLBBGGGGGGGBBk.',
      '..kBBGGDDDGBBk..',
      '..kBBBDDDDDBBk..',
      '...kBBBDDDBBk...',
      '....kkBBBBkk....',
      '......kkkk......',
    ],
    palette: {
      k: '#141210',
      L: '#c9bfb2',
      B: '#7a7168',
      G: '#46c47e',
      W: '#a6f7c8',
      D: '#26784b',
    },
  },
  wheat: {
    grid: [
      '...........kk...',
      '..........kYYk..',
      '........kkYOOk..',
      '.......kYYOYk...',
      '.....kkYOOk.....',
      '....kYYOYk......',
      '...kOOYkk.......',
      '..kYYkk.........',
      '.kGGk...........',
      '.kGk............',
      '..k.............',
    ],
    palette: {
      k: '#241b0c',
      Y: '#f2c14e',
      O: '#c98a24',
      G: '#46c47e',
    },
  },
  backpack: {
    grid: [
      '.....kkkkkk.....',
      '....kDDDDDDk....',
      '..kkLLLLLLLLkk..',
      '.kLBBBBBBBBBBBk.',
      '.kBBBBYYYYBBBBk.',
      '.kBBBBYYYYBBBBk.',
      '.kBDDDDDDDDDDDk.',
      '.kBDSSSSSSSSSDk.',
      '.kBDDDDDDDDDDDk.',
      '.kBBBBBBBBBBBBk.',
      '..kkkkkkkkkkkk..',
    ],
    palette: {
      k: '#1c120d',
      L: '#cf7c55',
      B: '#a85936',
      D: '#7a3b20',
      S: '#592914',
      Y: '#e39a4b',
    },
  },
  converter: {
    grid: [
      '....kkkkkk......',
      '...kYYYYYYk.....',
      '..kYYGGGGYYk....',
      '.kk..kGGk..kk...',
      'kCCk..kk..kOOOk.',
      'kCCCCk..kOOOOOk.',
      'kCCk..kk..kOOOk.',
      '.kk..kGGk..kk...',
      '..kYYGGGGYYk....',
      '...kYYYYYYk.....',
      '....kkkkkk......',
    ],
    palette: {
      k: '#141210',
      C: '#4ea8de',
      O: '#e39a4b',
      G: '#46c47e',
      Y: '#f2ece1',
    },
  },
  jar: {
    grid: [
      '....kkkkkkkk....',
      '....kBBBBBBk....',
      '....kDDDDDDk....',
      '...kkGGGGGGkk...',
      '..kGWGGGGGGGMk..',
      '..kGWGGEEGGMMk..',
      '..kGGGGEEGGMMk..',
      '..kGGGGGGGGMMk..',
      '..kGMMMMMMMDDk..',
      '...kDDDDDDDDk...',
      '....kkkkkkkk....',
    ],
    palette: {
      k: '#121c16',
      B: '#c99768',
      D: '#245238',
      G: '#46c47e',
      M: '#2b8a55',
      W: '#a6f7c8',
      E: '#e39a4b',
    },
  },
  furniture: {
    grid: [
      '..kkkk....kkkk..',
      '.kBBBBkkkkBBBBk.',
      '.kBLLLLLLLLLLBk.',
      '.kBLGGGGGGGGLBk.',
      '.kBLGGGGGGGGLBk.',
      '.kBBBBBBBBBBBBk.',
      '.kDDDDDDDDDDDDk.',
      '.kDDkkkkkkkkDDk.',
      '.kDDk......kDDk.',
      '..kk........kk..',
    ],
    palette: {
      k: '#1a120d',
      L: '#b8844c',
      B: '#8f5e32',
      D: '#5e3c1e',
      G: '#3d8f62',
    },
  },
};

export function PixelCapybara({
  size = 64,
  className = '',
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <PixelSprite
      grid={CAPY_GRID}
      palette={CAPY_PALETTE}
      size={size}
      className={className}
      label={label}
    />
  );
}

export function PixelLantern({
  size = 36,
  className = '',
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <PixelSprite
      grid={LANTERN_GRID}
      palette={LANTERN_PALETTE}
      size={size}
      className={className}
      label={label}
    />
  );
}

export function PixelItem({
  name,
  size = 24,
  className = '',
  label,
}: {
  name: PixelItemName;
  size?: number;
  className?: string;
  label?: string;
}) {
  const def = ITEM_GRIDS[name];
  return (
    <PixelSprite
      grid={def.grid}
      palette={def.palette}
      size={size}
      className={className}
      label={label}
    />
  );
}
