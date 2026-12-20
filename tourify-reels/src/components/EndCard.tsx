import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../brand';
import {FONT_STACK} from './KineticText';

// Closing card. Uses ONLY phrases from the approved script. The logo is the original file when provided.
export const EndCard: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const bg = interpolate(frame, [0, 12], [0, 0.62], {extrapolateRight: 'clamp'});
	const logo = spring({frame: frame - 4, fps, config: {damping: 14, stiffness: 110}});
	const cta = spring({frame: frame - 18, fps, config: {damping: 13}});
	const sub = spring({frame: frame - 28, fps, config: {damping: 200}});
	const pulse = 1 + 0.035 * Math.sin(Math.max(0, frame - 30) / 5);
	const shine = interpolate((frame - 30) % 45, [0, 45], [-120, 220]);

	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT_STACK}}>
			<AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 45%, rgba(11,22,48,${bg * 0.7}), rgba(5,10,24,${bg}))`}} />
			<div style={{opacity: logo, transform: `scale(${interpolate(logo, [0, 1], [0.85, 1])})`, marginTop: -160, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				{BRAND.LOGO_FILE ? (
					<Img src={staticFile(BRAND.LOGO_FILE)} style={{width: 560, height: 'auto', objectFit: 'contain'}} />
				) : (
					<div style={{color: BRAND.white, fontSize: 112, fontWeight: 900, letterSpacing: 8, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>{BRAND.NAME}</div>
				)}
				<div style={{height: 8, width: 260, borderRadius: 8, marginTop: 18, background: `linear-gradient(90deg, ${BRAND.blue} 50%, ${BRAND.red} 50%)`}} />
			</div>
			<div style={{marginTop: 90, opacity: cta, transform: `translateY(${interpolate(cta, [0, 1], [60, 0])}px) scale(${pulse})`}}>
				<div style={{position: 'relative', overflow: 'hidden', direction: 'rtl', display: 'flex', alignItems: 'center', gap: 22, background: BRAND.red, color: BRAND.white, fontSize: 84, fontWeight: 900, padding: '22px 64px 30px', borderRadius: 999, boxShadow: '0 14px 40px rgba(214,38,49,0.45)'}}>
					<svg width="72" height="72" viewBox="0 0 24 24" fill="none"><path d="M4 5h16v11H8l-4 4V5z" fill="#fff" /><circle cx="9" cy="10.5" r="1.3" fill={BRAND.red} /><circle cx="12" cy="10.5" r="1.3" fill={BRAND.red} /><circle cx="15" cy="10.5" r="1.3" fill={BRAND.red} /></svg>
					راسلنا درك
					<div style={{position: 'absolute', top: 0, bottom: 0, width: 90, left: `${shine}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
				</div>
			</div>
			<div style={{marginTop: 46, direction: 'rtl', color: BRAND.white, fontSize: 60, fontWeight: 700, opacity: sub, textShadow: '0 4px 18px rgba(0,0,0,0.6)'}}>
				اكتشف برامج العمرة
			</div>
		</AbsoluteFill>
	);
};
