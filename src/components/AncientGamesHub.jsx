import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Crown,
  Trophy,
  Sparkle,
  Star,
  ArrowClockwise,
  Check,
  Flame,
  Gift,
  ShieldCheck,
  X,
} from './PhosphorIcons';
import { ALL_BADGES } from '../data/badgesData';
import BadgeArtwork from './BadgeArtwork';
import {
  playSealClick,
  playChime,
  playUnlockFanfare,
  playWoodStoneClack,
  playMahjongTileClick,
  playMahjongPairMatch,
  playXiangqiSlam,
  playWoodSlide,
  playTabletFlip,
} from '../utils/imperialAudio';

/* ============================================================================
   GAME GUIDES — CLEAR HOW-TO-PLAY SCROLLS FOR ALL 6 ANCIENT CHINESE GAMES
   ============================================================================ */
const GAME_GUIDES = {
  mahjong: {
    title: 'Imperial Mahjong Solitaire (麻將配對)',
    era: 'Qing Dynasty Tile Classic',
    goal: 'Clear all 36 stacked Jade & Gold tiles by matching identical pairs.',
    rules: [
      'A tile is FREE (bright & clickable) only when NO tile sits on top of it AND either its left or right side is open.',
      'Click any two free tiles with the same Chinese character to match and remove them.',
      'Stuck with no matching pairs? Click Hint to glow a pair, or Shuffle to re-deal remaining tiles for free.',
    ],
    proTip:
      'Always clear the top Layer 1 tiles and outer horizontal edges first so you unlock trapped tiles underneath!',
    reward: '+1 Sovereign Level • +550 Empire Points • +30% Badge Surge',
  },
  wuziqi: {
    title: 'Wuziqi — Five in a Row (五子棋)',
    era: 'Ancient Zhou Dynasty Strategy (2,500+ Years Old)',
    goal: 'Be the first to line up 5 Obsidian Black stones horizontally, vertically, or diagonally.',
    rules: [
      'You play Obsidian Black stones and move first on the 13×13 carved rosewood grid.',
      'Click any empty intersection to place your stone; the Palace Grandmaster AI responds with Ivory-Jade White.',
      'Watch closely for diagonal threats and block the AI whenever it forms 3 open stones in a row!',
    ],
    proTip:
      'Control the center star point and try building two intersecting lines of 3 stones (a “Double-Three Fork”) — the AI can only block one!',
    reward: '+1 Sovereign Level • +450 Empire Points • +25% Badge Surge',
  },
  xiangqi: {
    title: 'Xiangqi — Chinese Chess Checkmates (象棋殘局)',
    era: 'Warring States / Han Dynasty Military Classic',
    goal: 'Deliver a decisive Checkmate to the Black General (將) using authentic Chinese Chess pieces.',
    rules: [
      'Click any Crimson Red piece to highlight all of its legal moves in glowing emerald dots.',
      'Chariot (車) slides any distance straight horizontally or vertically (like a Rook).',
      'Cannon (炮) moves like a Chariot, but MUST jump over exactly ONE screen piece to attack or check the enemy General!',
      'Horse (馬) leaps in an L-shape (1 step straight + 1 step diagonally), unless blocked on the first orthogonal step.',
    ],
    proTip:
      'Look at where the Black General can escape first — seal its escape squares, then strike with your Chariot, Cannon jump, or Crouching Horse!',
    reward: '+1 Sovereign Level • +500 Empire Points • +30% Badge Surge',
  },
  huarong: {
    title: 'Huarong Dao — Imperial Escape (華容道)',
    era: 'Three Kingdoms Era Sliding Legend',
    goal: 'Slide the generals and guards to move the crimson 2×2 Emperor block (皇) out the bottom-center Imperial Exit Gate.',
    rules: [
      'Pieces can slide up, down, left, or right into adjacent empty spaces—no jumping allowed.',
      'Click a piece once to select it (if it only has ONE possible move, it auto-slides cleanly!).',
      'Use the gold arrow buttons below the board or your keyboard Arrow / WASD keys to slide the selected block.',
    ],
    proTip:
      'Keep the two empty spaces paired together whenever you need to slide the wide 2×2 Emperor or 2×1 Guan Yu horizontally!',
    reward: '+1 Sovereign Level • +400–700 Empire Points • +25%–45% Badge Surge',
  },
  loshu: {
    title: 'Lo Shu Nine-Palace Seal (九宮格)',
    era: 'Legendary Yellow River Tortoise Grid',
    goal: 'Slide the scrambled gilded Chinese numeral tablets (一 through 八) into order from 1 to 8, with the empty slot in the bottom-right corner.',
    rules: [
      'Click any tile directly adjacent (up, down, left, or right) to the empty carved slot to slide it in.',
      'Every deal is mathematically guaranteed 100% solvable.',
      'Complete the tablet in under 35 moves to earn Grand Scholar honors!',
    ],
    proTip:
      'Solve the entire top row (一, 二, 三) first and leave it locked in place, then rotate the remaining 6 tiles cleanly into place!',
    reward: '+1 Sovereign Level • +420 Empire Points • +25% Badge Surge',
  },
  bagua: {
    title: 'Bagua 3D Badge Match (八卦神印)',
    era: 'Imperial Relic Memory Trial',
    goal: 'Flip carved gold Bagua tablets and match all 8 pairs of your real 3D Painted Imperial Badges.',
    rules: [
      'Click two face-down Bagua tablets to reveal the hidden 3D Imperial Badges underneath.',
      'Matching badges stay illuminated in jade; mismatched tablets flip back over.',
      'Match all 8 pairs to claim an instant Sovereign Level-Up and Empire Points!',
    ],
    proTip:
      'Scan row-by-row from top-left to bottom-right so you remember exact positions without wasting flips!',
    reward: '+1 Sovereign Level • +400 Empire Points • +20% Badge Surge',
  },
};

/* ============================================================================
   1. WUZIQI (五子棋 · ANCIENT FIVE-IN-A-ROW) vs. IMPERIAL GRANDMASTER AI
   ============================================================================ */
const BOARD_SIZE = 13;
const DIRS = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];

function checkGomokuWin(board, r, c, player) {
  for (const [dr, dc] of DIRS) {
    const line = [[r, c]];
    for (let step = 1; step < 5; step++) {
      const nr = r + dr * step;
      const nc = c + dc * step;
      if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === player) {
        line.push([nr, nc]);
      } else break;
    }
    for (let step = 1; step < 5; step++) {
      const nr = r - dr * step;
      const nc = c - dc * step;
      if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === player) {
        line.push([nr, nc]);
      } else break;
    }
    if (line.length >= 5) return line;
  }
  return null;
}

function scoreGomokuCell(board, r, c, player) {
  let total = 0;
  for (const [dr, dc] of DIRS) {
    let count = 1;
    let openEnds = 0;

    for (let step = 1; step < 5; step++) {
      const nr = r + dr * step;
      const nc = c + dc * step;
      if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) break;
      if (board[nr][nc] === player) count++;
      else {
        if (board[nr][nc] === 0) openEnds++;
        break;
      }
    }
    for (let step = 1; step < 5; step++) {
      const nr = r - dr * step;
      const nc = c - dc * step;
      if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) break;
      if (board[nr][nc] === player) count++;
      else {
        if (board[nr][nc] === 0) openEnds++;
        break;
      }
    }

    if (count >= 5) total += 100000;
    else if (count === 4 && openEnds === 2) total += 15000;
    else if (count === 4 && openEnds === 1) total += 3200;
    else if (count === 3 && openEnds === 2) total += 2400;
    else if (count === 3 && openEnds === 1) total += 360;
    else if (count === 2 && openEnds === 2) total += 180;
    else if (count === 2 && openEnds === 1) total += 35;
  }
  return total;
}

function pickAiMove(board) {
  let bestScore = -1;
  let bestMove = [6, 6];
  const center = (BOARD_SIZE - 1) / 2;

  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] !== 0) continue;
      let near = false;
      for (let dr = -2; dr <= 2 && !near; dr++) {
        for (let dc = -2; dc <= 2 && !near; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] !== 0) {
            near = true;
          }
        }
      }
      if (!near && !(r === 6 && c === 6)) continue;

      const attack = scoreGomokuCell(board, r, c, 2);
      const defend = scoreGomokuCell(board, r, c, 1);
      const centerBias = 14 - (Math.abs(r - center) + Math.abs(c - center));
      const score = attack * 1.08 + defend * 1.0 + centerBias + Math.random() * 4;
      if (score > bestScore) {
        bestScore = score;
        bestMove = [r, c];
      }
    }
  }
  return bestMove;
}

function WuziqiGame({ soundEnabled, onWin }) {
  const emptyBoard = () =>
    Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(0));
  const [board, setBoard] = useState(emptyBoard);
  const [turn, setTurn] = useState(1);
  const [lastMove, setLastMove] = useState(null);
  const [winLine, setWinLine] = useState(null);
  const [winner, setWinner] = useState(null);
  const [moves, setMoves] = useState(0);

  const reset = () => {
    playSealClick(soundEnabled);
    setBoard(emptyBoard());
    setTurn(1);
    setLastMove(null);
    setWinLine(null);
    setWinner(null);
    setMoves(0);
  };

  const handleCellClick = (r, c) => {
    if (winner || turn !== 1 || board[r][c] !== 0) return;
    playWoodStoneClack(soundEnabled);

    const next = board.map((row) => [...row]);
    next[r][c] = 1;
    setBoard(next);
    setLastMove([r, c]);
    setMoves((m) => m + 1);

    const pWin = checkGomokuWin(next, r, c, 1);
    if (pWin) {
      setWinLine(pWin);
      setWinner(1);
      playUnlockFanfare(soundEnabled);
      onWin?.({
        game: 'Wuziqi (Five in a Row)',
        pts: 450,
        xp: 350,
        badgeBoost: 25,
        levelGain: 1,
      });
      return;
    }

    setTurn(2);
    setTimeout(() => {
      const [ar, ac] = pickAiMove(next);
      const afterAi = next.map((row) => [...row]);
      afterAi[ar][ac] = 2;
      setBoard(afterAi);
      setLastMove([ar, ac]);
      playWoodStoneClack(soundEnabled);

      const aiWin = checkGomokuWin(afterAi, ar, ac, 2);
      if (aiWin) {
        setWinLine(aiWin);
        setWinner(2);
      } else {
        setTurn(1);
      }
    }, 300);
  };

  const isWinCell = (r, c) =>
    winLine?.some(([wr, wc]) => wr === r && wc === c) || false;

  return (
    <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start">
      <div className="relative p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-[#593418] via-[#462610] to-[#2e1709] shadow-[0_18px_48px_rgba(0,0,0,0.75)] ring-1 ring-[#e6ba60]/40">
        <div
          className="grid gap-0 relative"
          style={{
            gridTemplateColumns: `repeat(${BOARD_SIZE}, minmax(0, 1fr))`,
            width: 'min(84vw, 468px)',
            height: 'min(84vw, 468px)',
          }}
        >
          {board.map((row, r) =>
            row.map((cell, c) => {
              const isStar =
                (r === 3 || r === 9 || r === 6) &&
                (c === 3 || c === 9 || c === 6) &&
                ((r === 6 && c === 6) || (r !== 6 && c !== 6));
              const isLast = lastMove && lastMove[0] === r && lastMove[1] === c;
              const winGlow = isWinCell(r, c);

              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  className="relative flex items-center justify-center cursor-pointer group focus:outline-none"
                >
                  <span
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-[1px] bg-[#d9a955]/45"
                    style={{
                      left: c === 0 ? '50%' : 0,
                      right: c === BOARD_SIZE - 1 ? '50%' : 0,
                    }}
                  />
                  <span
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[1px] bg-[#d9a955]/45"
                    style={{
                      top: r === 0 ? '50%' : 0,
                      bottom: r === BOARD_SIZE - 1 ? '50%' : 0,
                    }}
                  />
                  {isStar && cell === 0 && (
                    <span className="pointer-events-none w-1.5 h-1.5 rounded-full bg-[#e8be6c]/75" />
                  )}
                  {cell === 0 && !winner && turn === 1 && (
                    <span className="pointer-events-none w-[74%] h-[74%] rounded-full bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                  {cell !== 0 && (
                    <span
                      className={`relative z-10 w-[82%] h-[82%] rounded-full transition-transform ${
                        cell === 1
                          ? 'bg-[radial-gradient(circle_at_32%_30%,#5a524c_0%,#1c1917_48%,#070606_100%)] shadow-[0_3px_8px_rgba(0,0,0,0.85)]'
                          : 'bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#efe9da_55%,#b8ae97_100%)] shadow-[0_3px_8px_rgba(0,0,0,0.65)]'
                      } ${
                        winGlow
                          ? 'ring-2 ring-[#ffd86b] scale-110 shadow-[0_0_16px_rgba(255,216,107,0.95)]'
                          : ''
                      }`}
                    >
                      {isLast && !winGlow && (
                        <span
                          className={`absolute inset-0 m-auto w-2 h-2 rounded-full ${
                            cell === 1 ? 'bg-[#ffd86b]' : 'bg-[#b91c1c]'
                          }`}
                        />
                      )}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="flex-1 w-full space-y-4">
        <div className="imperial-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#e6ba60]">
                Ancient Board Strategy • 五子棋
              </span>
              <h3 className="font-serif-display text-[22px] font-bold text-[#fff4dd]">
                Wuziqi — Five in a Row
              </h3>
            </div>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#231914] hover:bg-[#31231b] text-[#f5dfb3] cursor-pointer"
            >
              <ArrowClockwise size={14} weight="bold" /> New Match
            </button>
          </div>

          <p className="text-[12.5px] text-[#bfa989] leading-relaxed">
            Connect <strong>5 Obsidian Black stones</strong> in any line (horizontal, vertical, or diagonal) before the Palace Grandmaster AI. Winning grants <strong>+1 Sovereign Level</strong>!
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="rounded-xl p-3 bg-[#150f0c]">
              <div className="text-[10.5px] uppercase text-[#9f8b6f]">Status</div>
              <div className="text-[14px] font-bold text-[#ffe5a3] mt-0.5">
                {winner === 1
                  ? '🏆 Victory (+1 Level!)'
                  : winner === 2
                  ? 'Grandmaster Won'
                  : turn === 1
                  ? 'Your Turn (Black)'
                  : 'Grandmaster Thinking...'}
              </div>
            </div>
            <div className="rounded-xl p-3 bg-[#150f0c]">
              <div className="text-[10.5px] uppercase text-[#9f8b6f]">Moves / Loot</div>
              <div className="text-[14px] font-bold text-[#4ade80] mt-0.5">
                {moves} Moves • +1 LVL
              </div>
            </div>
          </div>

          {winner && (
            <div
              className={`rounded-xl p-4 ${
                winner === 1
                  ? 'bg-gradient-to-r from-[#36220e] to-[#1d120a] ring-1 ring-[#ffd86b]/60'
                  : 'bg-[#251311]'
              }`}
            >
              <p className="font-serif-display text-[17px] font-bold text-[#fff4dd]">
                {winner === 1
                  ? 'Magnificent! +1 Sovereign Level & +450 Empire Points!'
                  : 'The Grandmaster formed Five in a Row — challenge again!'}
              </p>
              <button
                onClick={reset}
                className="btn-gold-cta mt-2.5 px-4 py-2 rounded-lg text-[12.5px] font-extrabold cursor-pointer"
              >
                Play Another Match
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. IMPERIAL MAHJONG SOLITAIRE (麻將配對)
   ============================================================================ */
const MAHJONG_FACES = [
  { key: 'red-dragon', glyph: '中', label: 'Red Dragon', color: '#dc2626' },
  { key: 'green-dragon', glyph: '發', label: 'Jade Fortune', color: '#15803d' },
  { key: 'east', glyph: '東', label: 'East Wind', color: '#1e3a8a' },
  { key: 'south', glyph: '南', label: 'South Wind', color: '#1e3a8a' },
  { key: 'west', glyph: '西', label: 'West Wind', color: '#1e3a8a' },
  { key: 'north', glyph: '北', label: 'North Wind', color: '#1e3a8a' },
  { key: 'wan-1', glyph: '一萬', label: '1 Wan', color: '#991b1b' },
  { key: 'wan-9', glyph: '九萬', label: '9 Wan', color: '#991b1b' },
  { key: 'plum', glyph: '梅', label: 'Plum', color: '#be185d' },
  { key: 'orchid', glyph: '蘭', label: 'Orchid', color: '#7e22ce' },
  { key: 'bamboo', glyph: '竹', label: 'Bamboo', color: '#047857' },
  { key: 'chrys', glyph: '菊', label: 'Lotus', color: '#b45309' },
  { key: 'dragon-gold', glyph: '龍', label: 'Dragon', color: '#b45309', gold: true },
  { key: 'phoenix', glyph: '鳳', label: 'Phoenix', color: '#c2410c', gold: true },
  { key: 'emperor', glyph: '皇', label: 'Emperor', color: '#a16207', gold: true },
  { key: 'fortune', glyph: '福', label: 'Blessing', color: '#b91c1c', gold: true },
  { key: 'jade', glyph: '玉', label: 'Jade Seal', color: '#0f766e' },
  { key: 'heaven', glyph: '天', label: 'Heaven', color: '#4338ca' },
];

function buildMahjongLayout() {
  const slots = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      slots.push({ col: c, row: r, layer: 0 });
    }
  }
  for (let r = 0; r < 3; r++) {
    for (let c = 1; c <= 4; c++) {
      slots.push({ col: c, row: r + 0.5, layer: 1 });
    }
  }
  const deck = [...MAHJONG_FACES, ...MAHJONG_FACES];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return slots.map((slot, idx) => ({
    id: `mj-${idx}`,
    ...slot,
    face: deck[idx],
    removed: false,
  }));
}

function isMahjongTileFree(tile, tiles) {
  if (tile.removed) return false;
  const active = tiles.filter((t) => !t.removed && t.id !== tile.id);
  const covered = active.some(
    (other) =>
      other.layer > tile.layer &&
      Math.abs(other.col - tile.col) < 0.9 &&
      Math.abs(other.row - tile.row) < 0.9
  );
  if (covered) return false;
  const leftBlocked = active.some(
    (other) =>
      other.layer === tile.layer &&
      Math.abs(other.row - tile.row) < 0.55 &&
      Math.abs(other.col - (tile.col - 1)) < 0.25
  );
  const rightBlocked = active.some(
    (other) =>
      other.layer === tile.layer &&
      Math.abs(other.row - tile.row) < 0.55 &&
      Math.abs(other.col - (tile.col + 1)) < 0.25
  );
  return !(leftBlocked && rightBlocked);
}

function MahjongGame({ soundEnabled, onWin }) {
  const [tiles, setTiles] = useState(buildMahjongLayout);
  const [selectedId, setSelectedId] = useState(null);
  const [hintIds, setHintIds] = useState([]);
  const [combo, setCombo] = useState(0);
  const [won, setWon] = useState(false);

  const remaining = tiles.filter((t) => !t.removed).length;

  const findFreePair = useCallback((list) => {
    const free = list.filter((t) => isMahjongTileFree(t, list));
    for (let i = 0; i < free.length; i++) {
      for (let j = i + 1; j < free.length; j++) {
        if (free[i].face.key === free[j].face.key) return [free[i].id, free[j].id];
      }
    }
    return null;
  }, []);

  const hasMoves = useMemo(() => !!findFreePair(tiles), [tiles, findFreePair]);

  const handleReset = () => {
    playSealClick(soundEnabled);
    setTiles(buildMahjongLayout());
    setSelectedId(null);
    setHintIds([]);
    setCombo(0);
    setWon(false);
  };

  const handleShuffleRemaining = () => {
    playChime(soundEnabled);
    setHintIds([]);
    setSelectedId(null);
    setTiles((prev) => {
      const activeFaces = prev.filter((t) => !t.removed).map((t) => t.face);
      for (let i = activeFaces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [activeFaces[i], activeFaces[j]] = [activeFaces[j], activeFaces[i]];
      }
      let idx = 0;
      return prev.map((t) => (t.removed ? t : { ...t, face: activeFaces[idx++] }));
    });
  };

  const handleHint = () => {
    playSealClick(soundEnabled);
    const pair = findFreePair(tiles);
    if (pair) setHintIds(pair);
  };

  const handleTileClick = (tile) => {
    if (won || !isMahjongTileFree(tile, tiles)) return;
    setHintIds([]);
    if (selectedId === tile.id) {
      setSelectedId(null);
      return;
    }
    if (!selectedId) {
      playMahjongTileClick(soundEnabled);
      setSelectedId(tile.id);
      return;
    }
    const first = tiles.find((t) => t.id === selectedId);
    if (first && first.face.key === tile.face.key) {
      playMahjongPairMatch(soundEnabled, combo + 1);
      const nextTiles = tiles.map((t) =>
        t.id === first.id || t.id === tile.id ? { ...t, removed: true } : t
      );
      setTiles(nextTiles);
      setSelectedId(null);
      setCombo((c) => c + 1);
      if (nextTiles.every((t) => t.removed)) {
        setWon(true);
        playUnlockFanfare(soundEnabled);
        onWin?.({
          game: 'Imperial Mahjong Solitaire',
          pts: 550,
          xp: 420,
          badgeBoost: 30,
          levelGain: 1,
        });
      }
    } else {
      playMahjongTileClick(soundEnabled);
      setSelectedId(tile.id);
      setCombo(0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="imperial-card rounded-2xl p-4 sm:p-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#e6ba60]">
            Classic Layered Tile Puzzle • 麻將配對
          </span>
          <h3 className="font-serif-display text-[21px] font-bold text-[#fff4dd]">
            Imperial Mahjong Solitaire
          </h3>
          <p className="text-[12px] text-[#bfa989]">
            Match pairs of <strong>free tiles</strong> (open on top &amp; at least one side) to clear all 36 seals and earn <strong>+1 Sovereign Level</strong>!
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-3 py-1.5 rounded-lg bg-[#18110d] text-[12px] font-bold text-[#ffe5a3]">
            {remaining} Left {combo > 1 ? `• ${combo}x Streak!` : ''}
          </span>
          <button
            onClick={handleHint}
            className="px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#261a12] hover:bg-[#352418] text-[#ffd86b] cursor-pointer"
          >
            Hint
          </button>
          <button
            onClick={handleShuffleRemaining}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-bold cursor-pointer ${
              !hasMoves && !won ? 'btn-gold-cta' : 'bg-[#261a12] hover:bg-[#352418] text-[#f0dec0]'
            }`}
          >
            Shuffle
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#261a12] hover:bg-[#352418] text-[#f0dec0] cursor-pointer"
          >
            <ArrowClockwise size={14} weight="bold" /> Reset
          </button>
        </div>
      </div>

      <div className="imperial-card rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center overflow-x-auto min-h-[360px]">
        {won ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#fff0b3] to-[#c98420] flex items-center justify-center">
              <Trophy size={32} weight="fill" className="text-[#1a0d05]" />
            </div>
            <h4 className="font-serif-display text-[26px] font-bold text-[#fff4de]">
              Imperial Temple Cleared! (+1 Level!)
            </h4>
            <p className="text-[13px] text-[#cbb38e]">
              Earned +1 Sovereign Level, +550 Empire Points &amp; +30% Locked Badge Surge!
            </p>
            <button
              onClick={handleReset}
              className="btn-gold-cta px-6 py-2.5 rounded-xl text-[13px] font-extrabold cursor-pointer"
            >
              Deal Fresh Pyramid
            </button>
          </div>
        ) : (
          <>
            {!hasMoves && (
              <div className="mb-3 px-4 py-2 rounded-xl bg-[#8c1812]/80 text-[#fff3d6] text-[12.5px] font-bold flex items-center gap-2">
                <span>No open pairs left!</span>
                <button
                  onClick={handleShuffleRemaining}
                  className="underline text-[#ffd86b] cursor-pointer"
                >
                  Shuffle Remaining Tiles
                </button>
              </div>
            )}

            <div className="relative" style={{ width: '432px', height: '332px' }}>
              {tiles.map((tile) => {
                if (tile.removed) return null;
                const free = isMahjongTileFree(tile, tiles);
                const isSelected = selectedId === tile.id;
                const isHint = hintIds.includes(tile.id);
                const left = tile.col * 70 + 8 - tile.layer * 6;
                const top = tile.row * 78 + 10 - tile.layer * 7;

                return (
                  <button
                    key={tile.id}
                    onClick={() => handleTileClick(tile)}
                    disabled={!free}
                    style={{
                      left: `${left}px`,
                      top: `${top}px`,
                      zIndex: tile.layer * 20 + Math.round(tile.row * 2),
                    }}
                    className={`absolute w-[64px] h-[72px] rounded-xl flex flex-col items-center justify-center transition-all select-none ${
                      tile.face.gold
                        ? 'bg-gradient-to-b from-[#fff7d4] via-[#f7db8b] to-[#d9a844]'
                        : 'bg-gradient-to-b from-[#fffdf7] via-[#f5eedc] to-[#dcd0b6]'
                    } ${
                      isSelected
                        ? 'ring-3 ring-[#ffd86b] -translate-y-1.5 shadow-[0_0_24px_rgba(255,216,107,0.95)]'
                        : isHint
                        ? 'ring-3 ring-[#4ade80] -translate-y-1 shadow-[0_0_20px_rgba(74,222,128,0.85)]'
                        : free
                        ? 'hover:-translate-y-1 hover:ring-2 hover:ring-[#f4c65c] cursor-pointer'
                        : 'brightness-[0.68] cursor-not-allowed'
                    } border-b-[5px] border-r-[4px] ${
                      tile.layer === 1 ? 'border-[#1f6b54]' : 'border-[#8f6c36]'
                    } shadow-[0_8px_18px_rgba(0,0,0,0.62)]`}
                  >
                    <span
                      className="font-serif font-extrabold leading-none"
                      style={{
                        color: tile.face.color,
                        fontSize: tile.face.glyph.length > 1 ? '21px' : '27px',
                      }}
                    >
                      {tile.face.glyph}
                    </span>
                    <span className="mt-1 text-[8.5px] font-bold uppercase tracking-tight text-[#59462d]">
                      {tile.face.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   3. XIANGQI — CHINESE CHESS ENDGAME CHECKMATE TRIALS (象棋殘局)
   ============================================================================ */
const XIANGQI_PUZZLES = [
  {
    id: 'xq-double-chariot',
    name: 'Trial 1 • Double Chariot Gate (雙車殺)',
    subtitle: 'Slide your lower Red Chariot (車) to the top rank for an unstoppable Checkmate!',
    hint: 'Click your lower Red Chariot (車) at Column 8, Row 4 and move it straight up to the very top right corner (Row 1) to checkmate!',
    solution: { pieceId: 'r-chariot-2', toCol: 7, toRow: 0 },
    pieces: [
      { id: 'b-gen', side: 'black', type: 'general', glyph: '將', col: 4, row: 0 },
      { id: 'b-adv-1', side: 'black', type: 'advisor', glyph: '士', col: 3, row: 0 },
      { id: 'b-adv-2', side: 'black', type: 'advisor', glyph: '士', col: 5, row: 0 },
      { id: 'r-chariot-1', side: 'red', type: 'chariot', glyph: '車', col: 1, row: 1 },
      { id: 'r-chariot-2', side: 'red', type: 'chariot', glyph: '車', col: 7, row: 3 },
      { id: 'r-gen', side: 'red', type: 'general', glyph: '帥', col: 4, row: 7 },
    ],
  },
  {
    id: 'xq-cannon-leap',
    name: 'Trial 2 • Imperial Cannon Leap (重炮殺)',
    subtitle: 'Position your Red Cannon (炮) behind the Black Elephant screen to fire a Checkmate!',
    hint: 'Click your Red Cannon (炮) on the left and swing it horizontally to the center column (Col 5) — it jumps over the Elephant (象) to checkmate the General!',
    solution: { pieceId: 'r-cannon', toCol: 4, toRow: 5 },
    pieces: [
      { id: 'b-gen', side: 'black', type: 'general', glyph: '將', col: 4, row: 0 },
      { id: 'b-adv-1', side: 'black', type: 'advisor', glyph: '士', col: 3, row: 0 },
      { id: 'b-adv-2', side: 'black', type: 'advisor', glyph: '士', col: 5, row: 0 },
      { id: 'b-ele', side: 'black', type: 'elephant', glyph: '象', col: 4, row: 2 },
      { id: 'r-chariot', side: 'red', type: 'chariot', glyph: '車', col: 1, row: 1 },
      { id: 'r-cannon', side: 'red', type: 'cannon', glyph: '炮', col: 1, row: 5 },
      { id: 'r-gen', side: 'red', type: 'general', glyph: '帥', col: 5, row: 7 },
    ],
  },
  {
    id: 'xq-crouching-horse',
    name: 'Trial 3 • Crouching Tiger Horse (臥槽馬)',
    subtitle: 'Leap your Red Horse (馬) into the palace flank to strike the trapped Black General!',
    hint: 'Click your Red Horse (馬) and leap it in an L-shape up-right onto Column 4, Row 3 (just below the Black Advisor) — instant Checkmate!',
    solution: { pieceId: 'r-horse', toCol: 3, toRow: 2 },
    pieces: [
      { id: 'b-gen', side: 'black', type: 'general', glyph: '將', col: 4, row: 0 },
      { id: 'b-adv-1', side: 'black', type: 'advisor', glyph: '士', col: 3, row: 0 },
      { id: 'b-adv-2', side: 'black', type: 'advisor', glyph: '士', col: 5, row: 0 },
      { id: 'r-chariot', side: 'red', type: 'chariot', glyph: '車', col: 0, row: 1 },
      { id: 'r-horse', side: 'red', type: 'horse', glyph: '馬', col: 2, row: 4 },
      { id: 'r-gen', side: 'red', type: 'general', glyph: '帥', col: 4, row: 7 },
    ],
  },
];

function getXiangqiMoves(piece, pieces) {
  const occupied = (c, r) => pieces.find((p) => p.col === c && p.row === r);
  const moves = [];
  const inBounds = (c, r) => c >= 0 && c <= 8 && r >= 0 && r <= 7;

  if (piece.type === 'chariot') {
    for (const [dc, dr] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      for (let step = 1; step < 9; step++) {
        const nc = piece.col + dc * step;
        const nr = piece.row + dr * step;
        if (!inBounds(nc, nr)) break;
        const occ = occupied(nc, nr);
        if (!occ) {
          moves.push([nc, nr]);
        } else {
          if (occ.side !== piece.side) moves.push([nc, nr]);
          break;
        }
      }
    }
  } else if (piece.type === 'cannon') {
    for (const [dc, dr] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      let jumped = false;
      for (let step = 1; step < 9; step++) {
        const nc = piece.col + dc * step;
        const nr = piece.row + dr * step;
        if (!inBounds(nc, nr)) break;
        const occ = occupied(nc, nr);
        if (!jumped) {
          if (!occ) moves.push([nc, nr]);
          else jumped = true;
        } else if (occ) {
          if (occ.side !== piece.side) moves.push([nc, nr]);
          break;
        }
      }
    }
  } else if (piece.type === 'horse') {
    const jumps = [
      [1, -2, 0, -1],
      [-1, -2, 0, -1],
      [1, 2, 0, 1],
      [-1, 2, 0, 1],
      [2, -1, 1, 0],
      [2, 1, 1, 0],
      [-2, -1, -1, 0],
      [-2, 1, -1, 0],
    ];
    for (const [dc, dr, lc, lr] of jumps) {
      const nc = piece.col + dc;
      const nr = piece.row + dr;
      if (!inBounds(nc, nr)) continue;
      if (occupied(piece.col + lc, piece.row + lr)) continue; // Blocked horse leg!
      const occ = occupied(nc, nr);
      if (!occ || occ.side !== piece.side) moves.push([nc, nr]);
    }
  } else if (piece.type === 'general') {
    for (const [dc, dr] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const nc = piece.col + dc;
      const nr = piece.row + dr;
      if (nc >= 3 && nc <= 5 && nr >= 5 && nr <= 7) {
        const occ = occupied(nc, nr);
        if (!occ || occ.side !== piece.side) moves.push([nc, nr]);
      }
    }
  }
  return moves;
}

function XiangqiGame({ soundEnabled, onWin }) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [pieces, setPieces] = useState(() =>
    XIANGQI_PUZZLES[0].pieces.map((p) => ({ ...p }))
  );
  const [selectedId, setSelectedId] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [won, setWon] = useState(false);

  const puzzle = XIANGQI_PUZZLES[puzzleIdx];

  const loadPuzzle = (idx) => {
    playSealClick(soundEnabled);
    setPuzzleIdx(idx);
    setPieces(XIANGQI_PUZZLES[idx].pieces.map((p) => ({ ...p })));
    setSelectedId(null);
    setShowHint(false);
    setFeedback('');
    setWon(false);
  };

  const selectedPiece = pieces.find((p) => p.id === selectedId);
  const legalMoves = useMemo(
    () => (selectedPiece ? getXiangqiMoves(selectedPiece, pieces) : []),
    [selectedPiece, pieces]
  );

  const handleCellClick = (col, row) => {
    if (won) return;
    const clickedPiece = pieces.find((p) => p.col === col && p.row === row);

    if (clickedPiece && clickedPiece.side === 'red') {
      playWoodSlide(soundEnabled);
      setSelectedId(clickedPiece.id === selectedId ? null : clickedPiece.id);
      setFeedback('');
      return;
    }

    if (!selectedPiece) return;
    const isLegal = legalMoves.some(([mc, mr]) => mc === col && mr === row);
    if (!isLegal) return;

    const isCapture = pieces.some((p) => p.col === col && p.row === row && p.side === 'black');
    playXiangqiSlam(soundEnabled, isCapture);
    const { pieceId, toCol, toRow } = puzzle.solution;
    const nextPieces = pieces
      .filter((p) => !(p.col === col && p.row === row && p.side === 'black'))
      .map((p) => (p.id === selectedPiece.id ? { ...p, col, row } : p));
    setPieces(nextPieces);
    setSelectedId(null);

    if (selectedPiece.id === pieceId && col === toCol && row === toRow) {
      setWon(true);
      setFeedback('CHECKMATE! 絕殺 — The Black General has zero escape squares!');
      playUnlockFanfare(soundEnabled);
      onWin?.({
        game: `Xiangqi (${puzzle.name})`,
        pts: 500,
        xp: 400,
        badgeBoost: 30,
        levelGain: 1,
      });
    } else {
      setFeedback('Good move, but that did not deliver Checkmate! Try resetting or check the Hint.');
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start">
      {/* Carved 9x8 Xiangqi Endgame Board with Chu River / Han Border */}
      <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-[#5a3518] via-[#45260f] to-[#2d1709] ring-1 ring-[#e6ba60]/45 shadow-[0_18px_48px_rgba(0,0,0,0.8)]">
        <div
          className="relative grid"
          style={{
            gridTemplateColumns: 'repeat(9, minmax(0, 1fr))',
            width: 'min(86vw, 432px)',
            height: 'min(76vw, 384px)',
          }}
        >
          {/* Chu River / Han Border Banner between Row 3 & Row 4 */}
          <div
            className="pointer-events-none absolute inset-x-3 flex items-center justify-around text-[15px] font-serif font-bold text-[#f2cd77]/55 tracking-[0.35em]"
            style={{ top: '46.5%' }}
          >
            <span>楚 河</span>
            <span>漢 界</span>
          </div>

          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 9 }).map((__, c) => {
              const piece = pieces.find((p) => p.col === c && p.row === r);
              const isSelected = piece && piece.id === selectedId;
              const isLegal = legalMoves.some(([mc, mr]) => mc === c && mr === r);

              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleCellClick(c, r)}
                  className="relative flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  {/* Board Grid Lines */}
                  <span
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-[1px] bg-[#e2b55c]/45"
                    style={{ left: c === 0 ? '50%' : 0, right: c === 8 ? '50%' : 0 }}
                  />
                  <span
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[1px] bg-[#e2b55c]/45"
                    style={{
                      top: r === 0 || (r === 4 && c !== 0 && c !== 8) ? '50%' : 0,
                      bottom: r === 7 || (r === 3 && c !== 0 && c !== 8) ? '50%' : 0,
                    }}
                  />

                  {/* Legal Move Emerald Indicator */}
                  {isLegal && !piece && (
                    <span className="relative z-10 w-3.5 h-3.5 rounded-full bg-[#4ade80] shadow-[0_0_12px_rgba(74,222,128,0.9)]" />
                  )}

                  {/* Carved Wooden Xiangqi Disc Piece */}
                  {piece && (
                    <span
                      className={`relative z-20 w-[86%] h-[86%] rounded-full flex items-center justify-center font-serif font-extrabold text-[19px] sm:text-[21px] transition-transform ${
                        piece.side === 'red'
                          ? 'bg-gradient-to-b from-[#fff3d4] via-[#f2d69b] to-[#c99b4a] text-[#b91c1c] ring-2 ring-[#b91c1c]/80'
                          : 'bg-gradient-to-b from-[#f3efe4] via-[#d7d0be] to-[#a79f8a] text-[#111827] ring-2 ring-[#1f2937]/80'
                      } ${
                        isSelected
                          ? 'scale-115 ring-3 ring-[#ffd86b] shadow-[0_0_20px_rgba(255,216,107,0.95)]'
                          : isLegal
                          ? 'ring-3 ring-[#4ade80]'
                          : 'shadow-[0_4px_10px_rgba(0,0,0,0.75)]'
                      }`}
                    >
                      {piece.glyph}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right Trial Controls */}
      <div className="flex-1 w-full space-y-4">
        <div className="imperial-card rounded-2xl p-5 space-y-3.5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#e6ba60]">
                Ancient Chinese Chess • 象棋殘局
              </span>
              <h3 className="font-serif-display text-[22px] font-bold text-[#fff4dd]">
                {puzzle.name}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowHint((v) => !v)}
                className="px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#261a12] hover:bg-[#352418] text-[#ffd86b] cursor-pointer"
              >
                {showHint ? 'Hide Hint' : 'Hint'}
              </button>
              <button
                onClick={() => loadPuzzle(puzzleIdx)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#261a12] hover:bg-[#352418] text-[#f0dec0] cursor-pointer"
              >
                <ArrowClockwise size={14} weight="bold" /> Reset
              </button>
            </div>
          </div>

          <p className="text-[12.5px] text-[#bfa989]">{puzzle.subtitle}</p>

          <div className="flex flex-wrap gap-2">
            {XIANGQI_PUZZLES.map((pz, idx) => (
              <button
                key={pz.id}
                onClick={() => loadPuzzle(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11.5px] font-bold cursor-pointer ${
                  puzzleIdx === idx
                    ? 'btn-gold-cta'
                    : 'bg-[#1b1410] text-[#cbb695] hover:text-white'
                }`}
              >
                Trial {idx + 1}
              </button>
            ))}
          </div>

          {showHint && (
            <div className="rounded-xl p-3 bg-[#1d1610] ring-1 ring-[#ffd86b]/35 text-[12px] text-[#ffe5a3]">
              <strong>Grandmaster Hint:</strong> {puzzle.hint}
            </div>
          )}

          {feedback && (
            <div
              className={`rounded-xl p-4 ${
                won
                  ? 'bg-gradient-to-r from-[#36220e] to-[#1d120a] ring-1 ring-[#ffd86b]/60'
                  : 'bg-[#251311]'
              }`}
            >
              <p className="font-serif-display text-[17px] font-bold text-[#fff4dd]">{feedback}</p>
              <div className="mt-2.5 flex gap-2">
                {won && puzzleIdx < XIANGQI_PUZZLES.length - 1 ? (
                  <button
                    onClick={() => loadPuzzle(puzzleIdx + 1)}
                    className="btn-gold-cta px-4 py-2 rounded-lg text-[12.5px] font-extrabold cursor-pointer"
                  >
                    Next Xiangqi Trial →
                  </button>
                ) : (
                  <button
                    onClick={() => loadPuzzle(puzzleIdx)}
                    className="btn-gold-cta px-4 py-2 rounded-lg text-[12.5px] font-extrabold cursor-pointer"
                  >
                    Try Again
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. HUARONG DAO (華容道 · THREE KINGDOMS SLIDING BLOCK PUZZLE)
   ============================================================================ */
const HUARONG_LEVELS = [
  {
    name: 'Level 1 • Jade Courtyard',
    pieces: [
      { id: 'emperor', name: 'Emperor', glyph: '皇', x: 1, y: 0, w: 2, h: 2, isMain: true },
      { id: 'g1', name: 'Guan Yu', glyph: '關', x: 0, y: 0, w: 1, h: 2, color: '#14532d' },
      { id: 'g2', name: 'Zhang Fei', glyph: '張', x: 3, y: 0, w: 1, h: 2, color: '#1e3a8a' },
      { id: 'g3', name: 'Zhao Yun', glyph: '趙', x: 1, y: 2, w: 2, h: 1, color: '#78350f' },
      { id: 's1', name: 'Guard', glyph: '兵', x: 0, y: 2, w: 1, h: 1, color: '#3b281c' },
      { id: 's2', name: 'Guard', glyph: '兵', x: 3, y: 2, w: 1, h: 1, color: '#3b281c' },
      { id: 's3', name: 'Guard', glyph: '兵', x: 0, y: 3, w: 1, h: 1, color: '#3b281c' },
      { id: 's4', name: 'Guard', glyph: '兵', x: 3, y: 3, w: 1, h: 1, color: '#3b281c' },
    ],
  },
  {
    name: 'Level 2 • Tiger Ambush',
    pieces: [
      { id: 'emperor', name: 'Emperor', glyph: '皇', x: 1, y: 0, w: 2, h: 2, isMain: true },
      { id: 'g1', name: 'Guan Yu', glyph: '關', x: 0, y: 0, w: 1, h: 2, color: '#14532d' },
      { id: 'g2', name: 'Zhang Fei', glyph: '張', x: 3, y: 0, w: 1, h: 2, color: '#1e3a8a' },
      { id: 'g3', name: 'Zhao Yun', glyph: '趙', x: 0, y: 2, w: 1, h: 2, color: '#581c87' },
      { id: 'g4', name: 'Ma Chao', glyph: '馬', x: 3, y: 2, w: 1, h: 2, color: '#0f766e' },
      { id: 'g5', name: 'Huang', glyph: '黃', x: 1, y: 2, w: 2, h: 1, color: '#78350f' },
      { id: 's1', name: 'Guard', glyph: '兵', x: 1, y: 3, w: 1, h: 1, color: '#3b281c' },
      { id: 's2', name: 'Guard', glyph: '兵', x: 2, y: 3, w: 1, h: 1, color: '#3b281c' },
    ],
  },
  {
    name: 'Level 3 • Classic Huarong Dao',
    pieces: [
      { id: 'emperor', name: 'Emperor', glyph: '皇', x: 1, y: 0, w: 2, h: 2, isMain: true },
      { id: 'g1', name: 'Guan Yu', glyph: '關', x: 0, y: 0, w: 1, h: 2, color: '#14532d' },
      { id: 'g2', name: 'Zhang Fei', glyph: '張', x: 3, y: 0, w: 1, h: 2, color: '#1e3a8a' },
      { id: 'g3', name: 'Zhao Yun', glyph: '趙', x: 0, y: 2, w: 1, h: 2, color: '#581c87' },
      { id: 'g4', name: 'Ma Chao', glyph: '馬', x: 3, y: 2, w: 1, h: 2, color: '#0f766e' },
      { id: 'g5', name: 'Huang', glyph: '黃', x: 1, y: 2, w: 2, h: 1, color: '#78350f' },
      { id: 's1', name: 'Guard', glyph: '兵', x: 1, y: 3, w: 1, h: 1, color: '#3b281c' },
      { id: 's2', name: 'Guard', glyph: '兵', x: 2, y: 3, w: 1, h: 1, color: '#3b281c' },
      { id: 's3', name: 'Guard', glyph: '兵', x: 0, y: 4, w: 1, h: 1, color: '#3b281c' },
      { id: 's4', name: 'Guard', glyph: '兵', x: 3, y: 4, w: 1, h: 1, color: '#3b281c' },
    ],
  },
];

function canPieceMove(piece, dx, dy, pieces) {
  const nx = piece.x + dx;
  const ny = piece.y + dy;
  if (nx < 0 || ny < 0 || nx + piece.w > 4 || ny + piece.h > 5) return false;
  for (const other of pieces) {
    if (other.id === piece.id) continue;
    const overlapX = nx < other.x + other.w && nx + piece.w > other.x;
    const overlapY = ny < other.y + other.h && ny + piece.h > other.y;
    if (overlapX && overlapY) return false;
  }
  return true;
}

function HuarongDaoGame({ soundEnabled, onWin }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [pieces, setPieces] = useState(() =>
    HUARONG_LEVELS[0].pieces.map((p) => ({ ...p }))
  );
  const [selectedId, setSelectedId] = useState('emperor');
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const loadLevel = (idx) => {
    playSealClick(soundEnabled);
    setLevelIdx(idx);
    setPieces(HUARONG_LEVELS[idx].pieces.map((p) => ({ ...p })));
    setSelectedId('emperor');
    setMoves(0);
    setWon(false);
  };

  const tryMove = useCallback(
    (pieceId, dx, dy) => {
      if (won) return;
      const target = pieces.find((p) => p.id === pieceId);
      if (!target || !canPieceMove(target, dx, dy, pieces)) return;
      playWoodSlide(soundEnabled);

      const next = pieces.map((p) =>
        p.id === pieceId ? { ...p, x: p.x + dx, y: p.y + dy } : p
      );
      setPieces(next);
      setMoves((m) => m + 1);

      const main = next.find((p) => p.isMain);
      if (main && main.x === 1 && main.y === 3) {
        setWon(true);
        playUnlockFanfare(soundEnabled);
        onWin?.({
          game: `Huarong Dao (${HUARONG_LEVELS[levelIdx].name})`,
          pts: 400 + levelIdx * 150,
          xp: 320 + levelIdx * 120,
          badgeBoost: 25 + levelIdx * 10,
          levelGain: 1,
        });
      }
    },
    [pieces, won, soundEnabled, onWin, levelIdx]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (!selectedId || won) return;
      if (e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        tryMove(selectedId, 0, -1);
      } else if (e.key === 'ArrowDown' || e.key === 's') {
        e.preventDefault();
        tryMove(selectedId, 0, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault();
        tryMove(selectedId, -1, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault();
        tryMove(selectedId, 1, 0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId, won, tryMove]);

  const handlePieceClick = (piece) => {
    setSelectedId(piece.id);
    const validDirs = [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
    ].filter(([dx, dy]) => canPieceMove(piece, dx, dy, pieces));
    if (validDirs.length === 1) {
      tryMove(piece.id, validDirs[0][0], validDirs[0][1]);
    }
  };

  const selectedPiece = pieces.find((p) => p.id === selectedId);
  const cell = 72;

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-center lg:items-start">
      <div className="flex flex-col items-center">
        <div
          className="relative rounded-2xl p-2.5 bg-[#1a110b] ring-2 ring-[#d9a94e]/55 shadow-[0_20px_52px_rgba(0,0,0,0.82)]"
          style={{ width: `${cell * 4 + 20}px`, height: `${cell * 5 + 20}px` }}
        >
          <div className="relative w-full h-full bg-[#110b08] rounded-xl overflow-hidden">
            {pieces.map((p) => {
              const isSel = selectedId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handlePieceClick(p)}
                  style={{
                    left: `${p.x * cell + 3}px`,
                    top: `${p.y * cell + 3}px`,
                    width: `${p.w * cell - 6}px`,
                    height: `${p.h * cell - 6}px`,
                    background: p.isMain
                      ? 'linear-gradient(145deg, #d9381e 0%, #991b1b 55%, #5c0b0b 100%)'
                      : `linear-gradient(155deg, ${p.color} 0%, #17100c 100%)`,
                  }}
                  className={`absolute rounded-xl flex flex-col items-center justify-center transition-all duration-150 cursor-pointer select-none ${
                    isSel
                      ? 'ring-2 ring-[#ffd86b] shadow-[0_0_20px_rgba(255,216,107,0.55)] z-10'
                      : 'ring-1 ring-[#e6ba60]/35 hover:brightness-115'
                  }`}
                >
                  <span
                    className={`font-serif font-extrabold ${
                      p.isMain ? 'text-[38px] text-[#ffe89e]' : 'text-[22px] text-[#f4dfba]'
                    }`}
                  >
                    {p.glyph}
                  </span>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-[#e6c993]/90">
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-gradient-to-r from-[#b87b24] via-[#ffd86b] to-[#b87b24] text-[#1a0d05] text-[10px] font-extrabold uppercase tracking-widest">
            Imperial Exit Gate
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2">
          {[
            { label: '←', dx: -1, dy: 0 },
            { label: '↑', dx: 0, dy: -1 },
            { label: '↓', dx: 0, dy: 1 },
            { label: '→', dx: 1, dy: 0 },
          ].map((dir) => {
            const ok = selectedPiece && canPieceMove(selectedPiece, dir.dx, dir.dy, pieces);
            return (
              <button
                key={dir.label}
                disabled={!ok || won}
                onClick={() => tryMove(selectedId, dir.dx, dir.dy)}
                className={`w-11 h-11 rounded-xl text-[18px] font-extrabold transition-all ${
                  ok && !won
                    ? 'btn-gold-cta cursor-pointer'
                    : 'bg-[#1b1410] text-[#5e5042] cursor-not-allowed'
                }`}
              >
                {dir.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 w-full space-y-4">
        <div className="imperial-card rounded-2xl p-5 space-y-3.5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#e6ba60]">
                Three Kingdoms Legend • 華容道
              </span>
              <h3 className="font-serif-display text-[22px] font-bold text-[#fff4dd]">
                Huarong Dao — Imperial Escape
              </h3>
            </div>
            <button
              onClick={() => loadLevel(levelIdx)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#231914] hover:bg-[#31231b] text-[#f5dfb3] cursor-pointer"
            >
              <ArrowClockwise size={14} weight="bold" /> Reset
            </button>
          </div>

          <p className="text-[12.5px] text-[#bfa989]">
            Guide the crimson <strong>2×2 Emperor block (皇)</strong> down to the bottom-center{' '}
            <strong>Imperial Exit Gate</strong> to earn <strong>+1 Sovereign Level</strong>!
          </p>

          <div className="flex flex-wrap gap-2">
            {HUARONG_LEVELS.map((lvl, idx) => (
              <button
                key={lvl.name}
                onClick={() => loadLevel(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11.5px] font-bold cursor-pointer ${
                  levelIdx === idx ? 'btn-gold-cta' : 'bg-[#1b1410] text-[#cbb695] hover:text-white'
                }`}
              >
                {lvl.name}
              </button>
            ))}
          </div>

          <div className="rounded-xl p-3 bg-[#150f0c] flex items-center justify-between text-[13px]">
            <span className="text-[#a99476]">
              Moves: <strong className="text-[#fff4dd]">{moves}</strong>
            </span>
            <span className="text-[#4ade80] font-bold">
              Reward: +1 LVL &amp; +{400 + levelIdx * 150} Pts
            </span>
          </div>

          {won && (
            <div className="rounded-xl p-4 bg-gradient-to-r from-[#36220e] to-[#1d120a] ring-1 ring-[#ffd86b]/60">
              <p className="font-serif-display text-[18px] font-bold text-[#fff4dd]">
                🏆 Escaped Huarong Pass in {moves} Moves! (+1 Sovereign Level!)
              </p>
              <div className="mt-2.5 flex gap-2">
                {levelIdx < HUARONG_LEVELS.length - 1 && (
                  <button
                    onClick={() => loadLevel(levelIdx + 1)}
                    className="btn-gold-cta px-4 py-2 rounded-lg text-[12.5px] font-extrabold cursor-pointer"
                  >
                    Next Challenge →
                  </button>
                )}
                <button
                  onClick={() => loadLevel(levelIdx)}
                  className="px-4 py-2 rounded-lg text-[12.5px] font-bold bg-[#261a12] text-[#f0dec0] cursor-pointer"
                >
                  Replay
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. LO SHU NINE-PALACE CALLIGRAPHY SLIDER (九宮格 · GUARANTEED SOLVABLE)
   ============================================================================ */
const CN_NUMS = ['', '一', '二', '三', '四', '五', '六', '七', '八'];

function createSolvableLoShu() {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let empty = 8;
  let last = -1;
  // Reverse-shuffle 60 legal moves from solved state -> 100% guaranteed solvable!
  for (let step = 0; step < 60; step++) {
    const r = Math.floor(empty / 3);
    const c = empty % 3;
    const neighbors = [];
    if (r > 0) neighbors.push(empty - 3);
    if (r < 2) neighbors.push(empty + 3);
    if (c > 0) neighbors.push(empty - 1);
    if (c < 2) neighbors.push(empty + 1);
    const filtered = neighbors.filter((n) => n !== last);
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    [arr[empty], arr[pick]] = [arr[pick], arr[empty]];
    last = empty;
    empty = pick;
  }
  return arr;
}

function LoShuGame({ soundEnabled, onWin }) {
  const [tiles, setTiles] = useState(createSolvableLoShu);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const reset = () => {
    playSealClick(soundEnabled);
    setTiles(createSolvableLoShu());
    setMoves(0);
    setWon(false);
  };

  const handleSlide = (idx) => {
    if (won) return;
    const empty = tiles.indexOf(0);
    const r1 = Math.floor(idx / 3);
    const c1 = idx % 3;
    const r2 = Math.floor(empty / 3);
    const c2 = empty % 3;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    playWoodSlide(soundEnabled);
    const next = [...tiles];
    [next[idx], next[empty]] = [next[empty], next[idx]];
    setTiles(next);
    setMoves((m) => m + 1);

    if (next.every((val, i) => (i === 8 ? val === 0 : val === i + 1))) {
      setWon(true);
      playUnlockFanfare(soundEnabled);
      onWin?.({
        game: 'Lo Shu Nine-Palace Seal',
        pts: 420,
        xp: 340,
        badgeBoost: 25,
        levelGain: 1,
      });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-center lg:items-start">
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#352012] via-[#21140c] to-[#130c08] ring-2 ring-[#e6ba60]/45 shadow-[0_20px_52px_rgba(0,0,0,0.82)]">
        <div className="grid grid-cols-3 gap-2.5 w-[280px] h-[280px] sm:w-[320px] sm:h-[320px]">
          {tiles.map((val, idx) =>
            val === 0 ? (
              <div
                key="empty"
                className="rounded-xl bg-[#0e0907] shadow-inner border border-[#d4a44c]/15"
              />
            ) : (
              <button
                key={val}
                onClick={() => handleSlide(idx)}
                className={`rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer select-none ${
                  val === idx + 1
                    ? 'bg-gradient-to-b from-[#492c12] via-[#341f0d] to-[#201208] ring-2 ring-[#ffd86b]/70'
                    : 'bg-gradient-to-b from-[#2f1e14] via-[#22150e] to-[#170e09] ring-1 ring-[#d4a44c]/35 hover:ring-[#ffd86b]/70'
                }`}
              >
                <span className="font-serif text-[36px] font-extrabold text-[#ffe59c] leading-none">
                  {CN_NUMS[val]}
                </span>
                <span className="mt-1 text-[11px] font-bold text-[#bfa67f]">{val}</span>
              </button>
            )
          )}
        </div>
      </div>

      <div className="flex-1 w-full space-y-4">
        <div className="imperial-card rounded-2xl p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#e6ba60]">
                Ancient Calligraphy Slider • 九宮格
              </span>
              <h3 className="font-serif-display text-[22px] font-bold text-[#fff4dd]">
                Lo Shu Nine-Palace Seal
              </h3>
            </div>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#231914] hover:bg-[#31231b] text-[#f5dfb3] cursor-pointer"
            >
              <ArrowClockwise size={14} weight="bold" /> New Deal
            </button>
          </div>

          <p className="text-[12.5px] text-[#bfa989]">
            Slide the carved gold Chinese numeral tablets into order <strong>一 (1) → 八 (8)</strong>.
            Tiles glow bright gold when seated in their true palace position!
          </p>

          <div className="rounded-xl p-3 bg-[#150f0c] flex items-center justify-between text-[13px]">
            <span className="text-[#a99476]">
              Moves: <strong className="text-[#fff4dd]">{moves}</strong>
            </span>
            <span className="text-[#4ade80] font-bold">Reward: +1 LVL &amp; +420 Pts</span>
          </div>

          {won && (
            <div className="rounded-xl p-4 bg-gradient-to-r from-[#36220e] to-[#1d120a] ring-1 ring-[#ffd86b]/60">
              <p className="font-serif-display text-[18px] font-bold text-[#fff4dd]">
                🏆 Lo Shu Harmony Restored in {moves} Moves! (+1 Sovereign Level!)
              </p>
              <button
                onClick={reset}
                className="btn-gold-cta mt-2.5 px-4 py-2 rounded-lg text-[12.5px] font-extrabold cursor-pointer"
              >
                Shuffle Another Tablet
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. BAGUA IMPERIAL SEAL MEMORY (八卦神印 · 3D BADGE MATCH)
   ============================================================================ */
function buildMemoryDeck() {
  const pool = [...ALL_BADGES].sort(() => Math.random() - 0.5).slice(0, 8);
  return [...pool, ...pool]
    .sort(() => Math.random() - 0.5)
    .map((badge, idx) => ({
      uid: `mem-${idx}-${badge.id}`,
      badge,
      matched: false,
    }));
}

function BaguaMemoryGame({ soundEnabled, badgeArtMode = 'raster', onWin }) {
  const [cards, setCards] = useState(buildMemoryDeck);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);

  const reset = () => {
    playSealClick(soundEnabled);
    setCards(buildMemoryDeck());
    setFlipped([]);
    setMoves(0);
    setLocked(false);
    setWon(false);
  };

  const handleFlip = (idx) => {
    if (locked || won || flipped.includes(idx) || cards[idx].matched) return;
    playTabletFlip(soundEnabled);

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [a, b] = nextFlipped;
      if (cards[a].badge.id === cards[b].badge.id) {
        playMahjongPairMatch(soundEnabled, matchedPairs + 1);
        setTimeout(() => {
          const updated = cards.map((c, i) =>
            i === a || i === b ? { ...c, matched: true } : c
          );
          setCards(updated);
          setFlipped([]);
          setLocked(false);
          if (updated.every((c) => c.matched)) {
            setWon(true);
            playUnlockFanfare(soundEnabled);
            onWin?.({
              game: 'Bagua Imperial Seal Match',
              pts: 400,
              xp: 300,
              badgeBoost: 20,
              levelGain: 1,
            });
          }
        }, 360);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  const matchedPairs = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="space-y-4">
      <div className="imperial-card rounded-2xl p-4 sm:p-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#e6ba60]">
            Imperial Relic Memory • 八卦神印
          </span>
          <h3 className="font-serif-display text-[21px] font-bold text-[#fff4dd]">
            Bagua Seal Match (Using Your 3D Badges!)
          </h3>
          <p className="text-[12px] text-[#bfa989]">
            Pair all 8 matching 3D Imperial Badges to earn <strong>+1 Sovereign Level</strong> &amp; +400 Empire Points!
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1.5 rounded-lg bg-[#18110d] text-[12px] font-bold text-[#ffe5a3]">
            {matchedPairs}/8 Pairs • {moves} Moves
          </span>
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-bold bg-[#261a12] hover:bg-[#352418] text-[#f0dec0] cursor-pointer"
          >
            <ArrowClockwise size={14} weight="bold" /> Shuffle
          </button>
        </div>
      </div>

      {won && (
        <div className="imperial-card rounded-2xl p-4 bg-gradient-to-r from-[#36220e] to-[#1a110b] ring-1 ring-[#ffd86b]/60 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h4 className="font-serif-display text-[19px] font-bold text-[#fff5df]">
              🏆 Grand Scholar! Matched in {moves} Moves (+1 Sovereign Level!)
            </h4>
            <p className="text-[12px] text-[#d5bf9c]">
              Earned +1 Level, +400 Empire Points &amp; +20% Locked Badge Surge!
            </p>
          </div>
          <button
            onClick={reset}
            className="btn-gold-cta px-4 py-2 rounded-xl text-[12.5px] font-extrabold cursor-pointer"
          >
            Play Again
          </button>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 max-w-[540px] mx-auto">
        {cards.map((card, idx) => {
          const isOpen = card.matched || flipped.includes(idx);
          return (
            <button
              key={card.uid}
              onClick={() => handleFlip(idx)}
              className={`aspect-square rounded-2xl p-2 flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${
                card.matched
                  ? 'bg-[#1d1610] ring-2 ring-[#5eead4]/75 scale-[0.98]'
                  : isOpen
                  ? 'bg-[#261a11] ring-2 ring-[#ffd86b]'
                  : 'bg-gradient-to-br from-[#2a1b12] via-[#1c120d] to-[#120c09] ring-1 ring-[#d9a94e]/35 hover:ring-[#ffd86b]/70 hover:-translate-y-0.5'
              }`}
            >
              {isOpen ? (
                <div className="w-full h-full p-1">
                  <BadgeArtwork badge={card.badge} mode={badgeArtMode} />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <span className="font-serif text-[28px] sm:text-[34px] text-[#e6ba60]/80 leading-none">
                    八卦
                  </span>
                  <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-[#9f8969]">
                    Seal
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   UNIFIED ANCIENT IMPERIAL PAVILION HUB (6 CLASSIC GAMES + LIVE LEVEL + GUIDE)
   ============================================================================ */
const GAMES = [
  { id: 'mahjong', name: 'Mahjong Solitaire', cn: '麻將配對', reward: '+1 LVL • 550 Pts' },
  { id: 'wuziqi', name: 'Wuziqi (5-in-Row)', cn: '五子棋', reward: '+1 LVL • 450 Pts' },
  { id: 'xiangqi', name: 'Chinese Chess', cn: '象棋殘局', reward: '+1 LVL • 500 Pts' },
  { id: 'huarong', name: 'Huarong Dao', cn: '華容道', reward: '+1 LVL • 400+ Pts' },
  { id: 'loshu', name: 'Lo Shu 9-Palace', cn: '九宮格', reward: '+1 LVL • 420 Pts' },
  { id: 'bagua', name: 'Bagua Seal Match', cn: '八卦神印', reward: '+1 LVL • 400 Pts' },
];

export default function AncientGamesHub({
  profile,
  soundEnabled = true,
  badgeArtMode = 'raster',
  ancientWins = 0,
  onWinAncientGame,
}) {
  const [activeGame, setActiveGame] = useState('mahjong');
  const [guideOpen, setGuideOpen] = useState(false);
  const [levelUpBanner, setLevelUpBanner] = useState(null);

  const level = profile?.level ?? 32;
  const xpCurrent = profile?.xpCurrent ?? 3500;
  const xpTarget = profile?.xpTarget ?? 5000;
  const xpPct = Math.min(100, Math.round((xpCurrent / xpTarget) * 100));

  const guide = GAME_GUIDES[activeGame] || GAME_GUIDES.mahjong;

  const handleVictory = (result) => {
    const prevLevel = level;
    const gain = result.levelGain || 1;
    setLevelUpBanner({
      game: result.game,
      from: prevLevel,
      to: prevLevel + gain,
      pts: result.pts,
    });
    onWinAncientGame?.(result);
  };

  return (
    <div className="space-y-4">
      {/* Top Pavilion Header + Live Sovereign Level Progress Card + Guide Toggle */}
      <div className="imperial-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <Crown size={22} weight="fill" className="text-[#ffd86b]" />
            <h2 className="font-serif-display text-[25px] font-bold text-[#fff4de]">
              Imperial Pavilion — 6 Ancient Chinese Games
            </h2>
          </div>
          <p className="text-[12.5px] text-[#bfa98a] mt-0.5">
            Every victory earns <strong className="text-[#ffd86b]">+1 Sovereign Level</strong>, Empire Points, and boosts your locked Badges!
          </p>
        </div>

        {/* Live Sovereign Level & Guide Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="px-4 py-2 rounded-xl bg-[#16100c] min-w-[215px]">
            <div className="flex items-center justify-between text-[11.5px] font-bold">
              <span className="text-[#ffd86b] flex items-center gap-1">
                <Flame size={13} weight="fill" className="text-[#ff9234]" />
                Sovereign Level {level}
              </span>
              <span className="text-[#c8b28e] tabular-nums">
                {ancientWins} Wins
              </span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-[#2a1f19] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f4c65c] to-[#fff1b8] transition-all duration-300"
                style={{ width: `${xpPct}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-[#9b876c] tabular-nums">
              <span>{xpCurrent.toLocaleString()} / {xpTarget.toLocaleString()} XP</span>
              <span className="text-[#4ade80] font-semibold">Win = +1 Level!</span>
            </div>
          </div>

          <button
            onClick={() => {
              playSealClick(soundEnabled);
              setGuideOpen((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[12.5px] font-bold transition-all cursor-pointer ${
              guideOpen
                ? 'btn-gold-cta'
                : 'bg-[#261a12] hover:bg-[#352418] text-[#ffe5a3] ring-1 ring-[#e6ba60]/40'
            }`}
          >
            <ShieldCheck size={16} weight="fill" />
            <span>{guideOpen ? 'Hide Guide' : 'Game Guide'}</span>
          </button>
        </div>
      </div>

      {/* Live LEVEL UP Celebration Banner! */}
      {levelUpBanner && (
        <div className="imperial-card rounded-2xl p-4 bg-gradient-to-r from-[#3e250e] via-[#2b170b] to-[#1a100a] ring-2 ring-[#ffd86b] flex items-center justify-between flex-wrap gap-3 shadow-[0_0_32px_rgba(255,216,107,0.28)]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#fff2ba] via-[#f2b841] to-[#b56614] flex items-center justify-center shrink-0">
              <Sparkle size={22} weight="fill" className="text-[#1a0d05]" />
            </div>
            <div>
              <span className="text-[10.5px] font-extrabold uppercase tracking-widest text-[#ffd86b]">
                Sovereign Level Up Achieved!
              </span>
              <h3 className="font-serif-display text-[20px] font-bold text-[#fff7e2]">
                Level {levelUpBanner.from} → Level {levelUpBanner.to}! ({levelUpBanner.game})
              </h3>
              <p className="text-[12px] text-[#dac4a0]">
                +{levelUpBanner.pts} Empire Points &amp; Locked Badge Surge credited to your Dynasty!
              </p>
            </div>
          </div>
          <button
            onClick={() => setLevelUpBanner(null)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#fff2d4] cursor-pointer"
            aria-label="Dismiss Level Up"
          >
            <X size={15} weight="bold" />
          </button>
        </div>
      )}

      {/* 6 Classic Ancient Chinese Game Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {GAMES.map((g) => {
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              onClick={() => {
                playSealClick(soundEnabled);
                setActiveGame(g.id);
              }}
              className={`rounded-xl p-3 text-left transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-br from-[#3a2310] via-[#26160c] to-[#170e09] ring-2 ring-[#ffd86b] shadow-[0_0_24px_rgba(255,216,107,0.2)]'
                  : 'imperial-card hover:bg-[#1e1510]'
              }`}
            >
              <div className="font-serif text-[15px] font-bold text-[#f3c663]">{g.cn}</div>
              <div className="font-serif-display text-[14.5px] font-bold text-[#fff4dd] mt-0.5 truncate">
                {g.name}
              </div>
              <div className="text-[10px] font-bold text-[#4ade80] mt-1">{g.reward}</div>
            </button>
          );
        })}
      </div>

      {/* Collapsible Imperial How-To-Play Game Guide Scroll */}
      {guideOpen && (
        <div className="imperial-card rounded-2xl p-5 bg-gradient-to-br from-[#21160f] via-[#17100c] to-[#110c09] ring-1 ring-[#e6ba60]/40 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10.5px] font-extrabold uppercase tracking-widest text-[#ffd86b]">
                Imperial Scroll • How to Play ({guide.era})
              </span>
              <h3 className="font-serif-display text-[21px] font-bold text-[#fff5df] mt-0.5">
                {guide.title}
              </h3>
            </div>
            <button
              onClick={() => setGuideOpen(false)}
              className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#ead5ad] cursor-pointer"
            >
              <X size={15} weight="bold" />
            </button>
          </div>

          <p className="text-[13px] text-[#f2dfbc]">
            <strong>Goal:</strong> {guide.goal}
          </p>

          <ul className="space-y-1.5 text-[12.5px] text-[#cbb695] list-disc pl-5">
            {guide.rules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/[0.06] text-[12px]">
            <span className="text-[#ffd86b]">
              <strong>Grandmaster Tip:</strong> {guide.proTip}
            </span>
            <span className="text-[#4ade80] font-bold shrink-0">{guide.reward}</span>
          </div>
        </div>
      )}

      {/* Active Game Stage */}
      <div>
        {activeGame === 'mahjong' && (
          <MahjongGame soundEnabled={soundEnabled} onWin={handleVictory} />
        )}
        {activeGame === 'wuziqi' && (
          <WuziqiGame soundEnabled={soundEnabled} onWin={handleVictory} />
        )}
        {activeGame === 'xiangqi' && (
          <XiangqiGame soundEnabled={soundEnabled} onWin={handleVictory} />
        )}
        {activeGame === 'huarong' && (
          <HuarongDaoGame soundEnabled={soundEnabled} onWin={handleVictory} />
        )}
        {activeGame === 'loshu' && (
          <LoShuGame soundEnabled={soundEnabled} onWin={handleVictory} />
        )}
        {activeGame === 'bagua' && (
          <BaguaMemoryGame
            soundEnabled={soundEnabled}
            badgeArtMode={badgeArtMode}
            onWin={handleVictory}
          />
        )}
      </div>
    </div>
  );
}
