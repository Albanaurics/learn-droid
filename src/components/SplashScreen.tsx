import React, { useEffect, useRef, useState } from 'react';
import type { AvatarId } from '../types';
import { HeroAvatar } from './PixelSprites';

interface SplashScreenProps {
  avatar?: AvatarId;
  onDone: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ avatar = 'droid', onDone }) => {
  const [leaving, setLeaving] = useState(false);
  const skipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeaving(true), 920);
    const doneTimer = window.setTimeout(onDone, 1220);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      if (skipTimerRef.current) window.clearTimeout(skipTimerRef.current);
    };
  }, [onDone]);

  const skip = () => {
    if (!leaving) {
      setLeaving(true);
      skipTimerRef.current = window.setTimeout(onDone, 220);
    }
  };

  return (
    <div
      className={`splash-overlay ${leaving ? 'splash-leave' : ''}`}
      onClick={skip}
      role="presentation"
    >
      <div className="splash-center">
        <div className="splash-logo-frame">
          <HeroAvatar avatar={avatar} size={68} />
        </div>
        <div className="splash-title">LEARN DROID</div>
        <div className="splash-sub">MATH &amp; REASONING QUEST</div>
        <div className="splash-bar" aria-hidden="true">
          <div className="splash-bar-fill" />
        </div>
      </div>
    </div>
  );
};
