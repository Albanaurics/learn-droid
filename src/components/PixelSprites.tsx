import React from 'react';
import type { AvatarId } from '../types';

interface SpriteProps {
  size?: number;
  className?: string;
}

export const DroidHeroSprite: React.FC<SpriteProps> = ({ size = 40, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="7" y="0" width="2" height="1" fill="#ffd93d" />
    <rect x="7" y="1" width="2" height="2" fill="#4cc9f0" />
    <rect x="4" y="3" width="8" height="1" fill="#4cc9f0" />
    <rect x="3" y="4" width="10" height="5" fill="#2d3250" />
    <rect x="4" y="4" width="8" height="1" fill="#70d6ff" />
    <rect x="4" y="5" width="8" height="3" fill="#0d0b1a" />
    <rect x="5" y="6" width="2" height="1" fill="#38ef7d" />
    <rect x="9" y="6" width="2" height="1" fill="#38ef7d" />
    <rect x="2" y="5" width="1" height="3" fill="#ffd93d" />
    <rect x="13" y="5" width="1" height="3" fill="#ffd93d" />
    <rect x="4" y="9" width="8" height="4" fill="#3d4470" />
    <rect x="5" y="10" width="6" height="2" fill="#4cc9f0" />
    <rect x="7" y="10" width="2" height="2" fill="#ffd93d" />
    <rect x="2" y="9" width="2" height="3" fill="#4cc9f0" />
    <rect x="12" y="9" width="2" height="3" fill="#4cc9f0" />
    <rect x="5" y="13" width="2" height="2" fill="#2d3250" />
    <rect x="9" y="13" width="2" height="2" fill="#2d3250" />
    <rect x="4" y="14" width="3" height="2" fill="#ffd93d" />
    <rect x="9" y="14" width="3" height="2" fill="#ffd93d" />
  </svg>
);

export const WizardSprite: React.FC<SpriteProps> = ({ size = 40, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="7" y="0" width="2" height="2" fill="#b388ff" />
    <rect x="6" y="2" width="4" height="2" fill="#9d6bff" />
    <rect x="4" y="4" width="8" height="2" fill="#7c4dff" />
    <rect x="2" y="6" width="12" height="1" fill="#ffd93d" />
    <rect x="4" y="7" width="8" height="4" fill="#1e1538" />
    <rect x="5" y="8" width="2" height="2" fill="#ffd93d" />
    <rect x="9" y="8" width="2" height="2" fill="#ffd93d" />
    <rect x="3" y="11" width="10" height="4" fill="#5e35b1" />
    <rect x="6" y="11" width="4" height="4" fill="#b388ff" />
    <rect x="7" y="12" width="2" height="2" fill="#ffd93d" />
  </svg>
);

export const KnightSprite: React.FC<SpriteProps> = ({ size = 40, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="6" y="0" width="4" height="2" fill="#ff4d6d" />
    <rect x="5" y="2" width="6" height="1" fill="#ff4d6d" />
    <rect x="4" y="3" width="8" height="7" fill="#cbd5e1" />
    <rect x="3" y="5" width="10" height="4" fill="#94a3b8" />
    <rect x="4" y="6" width="8" height="2" fill="#0d0b1a" />
    <rect x="5" y="7" width="2" height="1" fill="#4cc9f0" />
    <rect x="9" y="7" width="2" height="1" fill="#4cc9f0" />
    <rect x="3" y="10" width="10" height="5" fill="#64748b" />
    <rect x="6" y="11" width="4" height="3" fill="#ffd93d" />
  </svg>
);

export const NinjaSprite: React.FC<SpriteProps> = ({ size = 40, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="2" width="10" height="8" fill="#1e293b" />
    <rect x="3" y="4" width="10" height="2" fill="#ff4d6d" />
    <rect x="13" y="5" width="2" height="2" fill="#ff4d6d" />
    <rect x="4" y="6" width="8" height="2" fill="#0d0b1a" />
    <rect x="5" y="7" width="2" height="1" fill="#f8fafc" />
    <rect x="9" y="7" width="2" height="1" fill="#f8fafc" />
    <rect x="4" y="10" width="8" height="5" fill="#0f172a" />
    <rect x="5" y="11" width="6" height="2" fill="#334155" />
    <rect x="7" y="11" width="2" height="1" fill="#ff4d6d" />
  </svg>
);

export const CatSprite: React.FC<SpriteProps> = ({ size = 40, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="2" width="2" height="3" fill="#ffd93d" />
    <rect x="11" y="2" width="2" height="3" fill="#ffd93d" />
    <rect x="4" y="3" width="1" height="2" fill="#ff9f1c" />
    <rect x="11" y="3" width="1" height="2" fill="#ff9f1c" />
    <rect x="3" y="5" width="10" height="6" fill="#ffd93d" />
    <rect x="2" y="7" width="12" height="3" fill="#f4a261" />
    <rect x="5" y="7" width="2" height="2" fill="#0d0b1a" />
    <rect x="9" y="7" width="2" height="2" fill="#0d0b1a" />
    <rect x="5" y="7" width="1" height="1" fill="#38ef7d" />
    <rect x="9" y="7" width="1" height="1" fill="#38ef7d" />
    <rect x="7" y="9" width="2" height="1" fill="#ff4d6d" />
    <rect x="4" y="11" width="8" height="4" fill="#e9c46a" />
    <rect x="6" y="12" width="4" height="2" fill="#fff3b0" />
  </svg>
);

export const ScholarSprite: React.FC<SpriteProps> = ({ size = 40, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="1" width="2" height="2" fill="#ffd93d" />
    <rect x="7" y="0" width="2" height="3" fill="#ffd93d" />
    <rect x="11" y="1" width="2" height="2" fill="#ffd93d" />
    <rect x="3" y="3" width="10" height="2" fill="#ffd93d" />
    <rect x="3" y="5" width="10" height="5" fill="#fde68a" />
    <rect x="4" y="6" width="3" height="2" fill="#0d0b1a" />
    <rect x="9" y="6" width="3" height="2" fill="#0d0b1a" />
    <rect x="7" y="6" width="2" height="1" fill="#4cc9f0" />
    <rect x="5" y="7" width="1" height="1" fill="#4cc9f0" />
    <rect x="10" y="7" width="1" height="1" fill="#4cc9f0" />
    <rect x="3" y="10" width="10" height="5" fill="#168f47" />
    <rect x="6" y="10" width="4" height="4" fill="#38ef7d" />
    <rect x="7" y="11" width="2" height="2" fill="#ffd93d" />
  </svg>
);

export const HeroAvatar: React.FC<{ avatar?: AvatarId; size?: number; className?: string }> = ({
  avatar = 'droid',
  size = 40,
  className,
}) => {
  switch (avatar) {
    case 'wizard':
      return <WizardSprite size={size} className={className} />;
    case 'knight':
      return <KnightSprite size={size} className={className} />;
    case 'ninja':
      return <NinjaSprite size={size} className={className} />;
    case 'cat':
      return <CatSprite size={size} className={className} />;
    case 'scholar':
      return <ScholarSprite size={size} className={className} />;
    default:
      return <DroidHeroSprite size={size} className={className} />;
  }
};

export const SlimeMonsterSprite: React.FC<SpriteProps & { color?: string }> = ({
  size = 38,
  className,
  color = '#ff4d6d',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="6" y="3" width="4" height="1" fill={color} />
    <rect x="4" y="4" width="8" height="2" fill={color} />
    <rect x="3" y="6" width="10" height="6" fill={color} />
    <rect x="2" y="8" width="12" height="5" fill={color} />
    <rect x="5" y="5" width="2" height="1" fill="#ffffff" opacity="0.55" />
    <rect x="4" y="6" width="1" height="1" fill="#ffffff" opacity="0.45" />
    <rect x="5" y="8" width="2" height="2" fill="#0d0b1a" />
    <rect x="9" y="8" width="2" height="2" fill="#0d0b1a" />
    <rect x="5" y="8" width="1" height="1" fill="#ffffff" />
    <rect x="9" y="8" width="1" height="1" fill="#ffffff" />
    <rect x="6" y="11" width="4" height="1" fill="#0d0b1a" />
    <rect x="3" y="13" width="10" height="1" fill="#0d0b1a" opacity="0.4" />
  </svg>
);

export const HeartIcon: React.FC<{ filled: boolean; size?: number }> = ({ filled, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 12 11" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="2" y="0" width="2" height="1" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="8" y="0" width="2" height="1" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="1" y="1" width="4" height="2" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="7" y="1" width="4" height="2" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="0" y="2" width="12" height="3" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="1" y="5" width="10" height="2" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="2" y="7" width="8" height="1" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="3" y="8" width="6" height="1" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="4" y="9" width="4" height="1" fill={filled ? '#ff4d6d' : '#3a345e'} />
    <rect x="5" y="10" width="2" height="1" fill={filled ? '#ff4d6d' : '#3a345e'} />
    {filled && <rect x="2" y="2" width="2" height="2" fill="#ffb3c2" />}
  </svg>
);

export const SwordIcon: React.FC<SpriteProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="9" y="1" width="2" height="2" fill="#e6e2ff" />
    <rect x="8" y="2" width="2" height="2" fill="#4cc9f0" />
    <rect x="7" y="3" width="2" height="2" fill="#e6e2ff" />
    <rect x="6" y="4" width="2" height="2" fill="#4cc9f0" />
    <rect x="5" y="5" width="2" height="2" fill="#e6e2ff" />
    <rect x="3" y="5" width="2" height="1" fill="#ffd93d" />
    <rect x="6" y="7" width="1" height="2" fill="#ffd93d" />
    <rect x="4" y="6" width="2" height="2" fill="#ffd93d" />
    <rect x="2" y="8" width="2" height="2" fill="#a85e00" />
    <rect x="1" y="9" width="2" height="2" fill="#ffd93d" />
  </svg>
);

export const GridIcon: React.FC<SpriteProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="1" width="4" height="4" fill="#38ef7d" />
    <rect x="7" y="1" width="4" height="4" fill="#ffd93d" />
    <rect x="1" y="7" width="4" height="4" fill="#4cc9f0" />
    <rect x="7" y="7" width="4" height="4" fill="#38ef7d" />
    <rect x="2" y="2" width="1" height="1" fill="#ffffff" opacity="0.6" />
    <rect x="8" y="2" width="1" height="1" fill="#ffffff" opacity="0.6" />
  </svg>
);

export const PercentIcon: React.FC<SpriteProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="1" width="4" height="4" fill="#b388ff" />
    <rect x="2" y="2" width="2" height="2" fill="#0e0c1a" />
    <rect x="7" y="7" width="4" height="4" fill="#ffd93d" />
    <rect x="8" y="8" width="2" height="2" fill="#0e0c1a" />
    <rect x="9" y="1" width="2" height="2" fill="#e6e2ff" />
    <rect x="7" y="3" width="2" height="2" fill="#e6e2ff" />
    <rect x="5" y="5" width="2" height="2" fill="#e6e2ff" />
    <rect x="3" y="7" width="2" height="2" fill="#e6e2ff" />
    <rect x="1" y="9" width="2" height="2" fill="#e6e2ff" />
  </svg>
);

export const CubeIcon: React.FC<SpriteProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="4" y="1" width="4" height="1" fill="#ffd93d" />
    <rect x="2" y="2" width="8" height="2" fill="#ffd93d" />
    <rect x="1" y="4" width="5" height="5" fill="#ff9f1c" />
    <rect x="6" y="4" width="5" height="5" fill="#b38600" />
    <rect x="2" y="9" width="4" height="2" fill="#ff9f1c" />
    <rect x="6" y="9" width="4" height="2" fill="#b38600" />
    <rect x="5" y="4" width="2" height="1" fill="#fff3b0" />
  </svg>
);

export const ShieldIcon: React.FC<SpriteProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="1" width="10" height="2" fill="#ff4d6d" />
    <rect x="1" y="3" width="10" height="4" fill="#ff4d6d" />
    <rect x="2" y="7" width="8" height="2" fill="#ff4d6d" />
    <rect x="4" y="9" width="4" height="2" fill="#ff4d6d" />
    <rect x="3" y="2" width="6" height="5" fill="#ffb3c2" opacity="0.35" />
    <rect x="5" y="3" width="2" height="5" fill="#ffd93d" />
    <rect x="4" y="4" width="4" height="2" fill="#ffd93d" />
  </svg>
);

export const BookIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="2" y="1" width="9" height="10" fill={color} />
    <rect x="1" y="2" width="1" height="8" fill={color} />
    <rect x="3" y="2" width="7" height="8" fill="#12101f" />
    <rect x="4" y="3" width="5" height="1" fill={color} />
    <rect x="4" y="5" width="5" height="1" fill={color} />
    <rect x="4" y="7" width="3" height="1" fill={color} />
  </svg>
);

export const TrophyIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="2" y="1" width="8" height="5" fill={color} />
    <rect x="1" y="2" width="1" height="2" fill={color} />
    <rect x="10" y="2" width="1" height="2" fill={color} />
    <rect x="3" y="6" width="6" height="1" fill={color} />
    <rect x="5" y="7" width="2" height="2" fill={color} />
    <rect x="3" y="9" width="6" height="2" fill={color} />
  </svg>
);

export const HomeIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="5" y="1" width="2" height="1" fill={color} />
    <rect x="3" y="2" width="6" height="1" fill={color} />
    <rect x="2" y="3" width="8" height="1" fill={color} />
    <rect x="1" y="4" width="10" height="1" fill={color} />
    <rect x="2" y="5" width="8" height="6" fill={color} />
    <rect x="5" y="7" width="2" height="4" fill="#12101f" />
  </svg>
);

export const MenuDotsIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="5" y="1" width="2" height="2" fill={color} />
    <rect x="5" y="5" width="2" height="2" fill={color} />
    <rect x="5" y="9" width="2" height="2" fill={color} />
  </svg>
);

export const CloseIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="2" y="2" width="2" height="2" fill={color} />
    <rect x="4" y="4" width="4" height="4" fill={color} />
    <rect x="8" y="2" width="2" height="2" fill={color} />
    <rect x="2" y="8" width="2" height="2" fill={color} />
    <rect x="8" y="8" width="2" height="2" fill={color} />
  </svg>
);

export const PaletteIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="3" y="1" width="6" height="1" fill={color} />
    <rect x="1" y="3" width="10" height="6" fill={color} />
    <rect x="2" y="2" width="8" height="8" fill={color} />
    <rect x="3" y="4" width="2" height="2" fill="#ff4d6d" />
    <rect x="6" y="3" width="2" height="2" fill="#ffd93d" />
    <rect x="8" y="6" width="2" height="2" fill="#38ef7d" />
    <rect x="4" y="7" width="2" height="2" fill="#12101f" />
  </svg>
);

export const SoundIcon: React.FC<{ on: boolean; color?: string; size?: number }> = ({
  on,
  color = 'currentColor',
  size = 16,
}) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="4" width="2" height="4" fill={color} />
    <rect x="3" y="3" width="2" height="6" fill={color} />
    <rect x="5" y="2" width="1" height="8" fill={color} />
    {on ? (
      <>
        <rect x="7" y="4" width="1" height="4" fill={color} />
        <rect x="9" y="2" width="1" height="8" fill={color} />
        <rect x="10" y="3" width="1" height="6" fill={color} opacity="0.6" />
      </>
    ) : (
      <>
        <rect x="7" y="4" width="1" height="1" fill="#ff4d6d" />
        <rect x="8" y="5" width="1" height="2" fill="#ff4d6d" />
        <rect x="9" y="4" width="1" height="1" fill="#ff4d6d" />
        <rect x="7" y="7" width="1" height="1" fill="#ff4d6d" />
        <rect x="9" y="7" width="1" height="1" fill="#ff4d6d" />
      </>
    )}
  </svg>
);

export const ScaleIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="5" y="1" width="2" height="9" fill="#48cae4" />
    <rect x="2" y="3" width="8" height="1" fill="#e6e2ff" />
    <rect x="1" y="4" width="2" height="2" fill="#ffd93d" />
    <rect x="0" y="6" width="4" height="1" fill="#ffd93d" />
    <rect x="9" y="4" width="2" height="2" fill="#38ef7d" />
    <rect x="8" y="6" width="4" height="1" fill="#38ef7d" />
    <rect x="3" y="10" width="6" height="1" fill="#48cae4" />
  </svg>
);

export const TargetIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="3" y="1" width="6" height="1" fill="#06d6a0" />
    <rect x="1" y="3" width="1" height="6" fill="#06d6a0" />
    <rect x="10" y="3" width="1" height="6" fill="#06d6a0" />
    <rect x="3" y="10" width="6" height="1" fill="#06d6a0" />
    <rect x="3" y="3" width="6" height="6" fill="#06d6a0" opacity="0.25" />
    <rect x="4" y="4" width="4" height="4" fill="#e6e2ff" />
    <rect x="5" y="5" width="2" height="2" fill="#ff4d6d" />
  </svg>
);

export const TrendIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="9" width="2" height="2" fill="#ff9f1c" />
    <rect x="3" y="7" width="2" height="2" fill="#ffd93d" />
    <rect x="5" y="8" width="2" height="2" fill="#ff4d6d" />
    <rect x="7" y="4" width="2" height="2" fill="#38ef7d" />
    <rect x="9" y="2" width="2" height="2" fill="#38ef7d" />
    <rect x="8" y="1" width="3" height="1" fill="#e6e2ff" />
    <rect x="10" y="1" width="1" height="3" fill="#e6e2ff" />
  </svg>
);

export const CipherIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="2" y="1" width="8" height="10" fill="#f72585" />
    <rect x="3" y="2" width="6" height="8" fill="#12101f" />
    <rect x="4" y="4" width="4" height="1" fill="#ffd93d" />
    <rect x="4" y="6" width="4" height="1" fill="#4cc9f0" />
    <rect x="4" y="8" width="2" height="1" fill="#38ef7d" />
    <rect x="7" y="8" width="1" height="1" fill="#ffd93d" />
  </svg>
);

export const MapIcon: React.FC<{ color?: string; size?: number }> = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="2" width="3" height="8" fill={color} />
    <rect x="4" y="3" width="4" height="8" fill={color} opacity="0.72" />
    <rect x="8" y="1" width="3" height="8" fill={color} />
    <rect x="2" y="4" width="1" height="1" fill="#12101f" />
    <rect x="5" y="6" width="2" height="1" fill="#12101f" />
    <rect x="9" y="3" width="1" height="2" fill="#12101f" />
  </svg>
);

export const StarIcon: React.FC<{ filled: boolean; size?: number }> = ({ filled, size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="5" y="1" width="2" height="2" fill={filled ? '#ffd93d' : '#3a345e'} />
    <rect x="1" y="4" width="10" height="2" fill={filled ? '#ffd93d' : '#3a345e'} />
    <rect x="2" y="6" width="8" height="2" fill={filled ? '#ffd93d' : '#3a345e'} />
    <rect x="3" y="8" width="2" height="2" fill={filled ? '#ffd93d' : '#3a345e'} />
    <rect x="7" y="8" width="2" height="2" fill={filled ? '#ffd93d' : '#3a345e'} />
    <rect x="2" y="10" width="2" height="1" fill={filled ? '#ffd93d' : '#3a345e'} />
    <rect x="8" y="10" width="2" height="1" fill={filled ? '#ffd93d' : '#3a345e'} />
    {filled && <rect x="5" y="3" width="2" height="2" fill="#fff3b0" />}
  </svg>
);

export const LockIcon: React.FC<{ color?: string; size?: number }> = ({ color = '#736ca0', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="4" y="1" width="4" height="1" fill={color} />
    <rect x="3" y="2" width="1" height="3" fill={color} />
    <rect x="8" y="2" width="1" height="3" fill={color} />
    <rect x="2" y="5" width="8" height="6" fill={color} />
    <rect x="5" y="7" width="2" height="2" fill="#12101f" />
  </svg>
);

export const SeriesIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="8" width="2" height="3" fill="#70e000" />
    <rect x="4" y="6" width="2" height="5" fill="#9ef01a" />
    <rect x="7" y="4" width="2" height="7" fill="#ccff33" />
    <rect x="10" y="1" width="1" height="10" fill="#ffd93d" />
  </svg>
);

export const GlyphIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="2" width="4" height="1" fill="#00bbf9" />
    <rect x="1" y="2" width="1" height="6" fill="#00bbf9" />
    <rect x="4" y="2" width="1" height="6" fill="#00bbf9" />
    <rect x="1" y="5" width="4" height="1" fill="#00bbf9" />
    <rect x="7" y="4" width="4" height="1" fill="#ffd93d" />
    <rect x="7" y="4" width="1" height="6" fill="#ffd93d" />
    <rect x="7" y="9" width="4" height="1" fill="#ffd93d" />
  </svg>
);

export const MirrorIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="2" width="4" height="8" fill="#f15bb5" />
    <rect x="2" y="3" width="2" height="6" fill="#12101f" />
    <rect x="5" y="1" width="2" height="10" fill="#ffd93d" />
    <rect x="7" y="2" width="4" height="8" fill="#4cc9f0" />
    <rect x="8" y="3" width="2" height="6" fill="#12101f" />
  </svg>
);

export const VaultIcon: React.FC<SpriteProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="1" y="2" width="10" height="8" fill="#fee440" />
    <rect x="2" y="3" width="8" height="6" fill="#12101f" />
    <rect x="4" y="4" width="4" height="4" fill="#fee440" />
    <rect x="5" y="5" width="2" height="2" fill="#12101f" />
    <rect x="1" y="5" width="1" height="2" fill="#ff4d6d" />
    <rect x="10" y="5" width="1" height="2" fill="#38ef7d" />
  </svg>
);
