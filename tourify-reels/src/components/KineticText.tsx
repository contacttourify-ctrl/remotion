import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {BRAND} from '../brand';

export const FONT_STACK = `'Cairo', sans-serif`;

// One caption chunk: words enter one after another (RTL), highlights get a red underline and gold glow.
export const KineticText: React.FC<{text: string; durationInFrames: number; highlight?: boolean}> = ({text, durationInFrames, highlight}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const words = text.split(' ');
	const stagger = Math.max(2, Math.min(5, Math.floor((durationInFrames * 0.35) / words.length)));
	const exit = interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const exitY = interpolate(frame, [durationInFrames - 6, durationInFrames], [0, -24], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const bar = spring({frame: frame - words.length * stagger, fps, config: {damping: 200}, durationInFrames: 14});

	return (
		<div style={{position: 'absolute', left: 60, right: 60, top: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: exit, transform: `translateY(${exitY}px)`}}>
			<div style={{direction: 'rtl', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 22px', fontFamily: FONT_STACK}}>
				{words.map((w, i) => {
					const s = spring({frame: frame - i * stagger, fps, config: {damping: 16, mass: 0.6, stiffness: 140}});
					const blur = interpolate(s, [0, 1], [14, 0]);
					return (
						<span
							key={i}
							style={{
								display: 'inline-block',
								fontSize: highlight ? 112 : 86,
								fontWeight: highlight ? 900 : 700,
								lineHeight: 1.35,
								color: highlight ? BRAND.white : 'rgba(255,255,255,0.96)',
								opacity: s,
								filter: `blur(${blur}px)`,
								transform: `translateY(${interpolate(s, [0, 1], [46, 0])}px) scale(${interpolate(s, [0, 1], [0.88, 1])})`,
								textShadow: highlight
									? `0 0 28px rgba(233,199,123,0.75), 0 4px 18px rgba(0,0,0,0.65)`
									: `0 4px 20px rgba(0,0,0,0.7), 0 1px 3px rgba(0,0,0,0.8)`,
							}}
						>
							{w}
						</span>
					);
				})}
			</div>
			{highlight ? (
				<div style={{marginTop: 6, height: 12, width: 420 * interpolate(bar, [0, 1], [0, 1], {easing: Easing.out(Easing.cubic)}), borderRadius: 12, background: `linear-gradient(90deg, ${BRAND.blue}, ${BRAND.red})`, boxShadow: '0 4px 18px rgba(0,0,0,0.4)'}} />
			) : null}
		</div>
	);
};
