import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import type {Shot} from '../timeline';
import footage from '../footage.generated.json';
import {BRAND} from '../brand';

const TRANSITION_FRAMES = 12;

const motionTransform = (motion: Shot['motion'], p: number) => {
	switch (motion) {
		case 'push-in':
			return `scale(${1.04 + 0.12 * p})`;
		case 'pull-out':
			return `scale(${1.18 - 0.12 * p})`;
		case 'pan-left':
			return `scale(1.16) translateX(${40 - 80 * p}px)`;
		case 'pan-right':
			return `scale(1.16) translateX(${-40 + 80 * p}px)`;
		case 'drift-up':
			return `scale(1.14) translateY(${40 - 80 * p}px)`;
	}
};

// Shown only while a real shot is missing: an abstract, respectful background (no depiction of holy sites).
const Placeholder: React.FC<{shot: Shot; index: number; showLabel: boolean}> = ({shot, index, showLabel}) => {
	const frame = useCurrentFrame();
	const hue = [215, 222, 30, 210, 35, 220, 28, 205, 150, 215, 32, 220][index % 12];
	const warm = hue < 60;
	const star = (cx: number, cy: number, r: number, rot: number, o: number, key: string) => {
		const pts: string[] = [];
		for (let i = 0; i < 16; i++) {
			const rr = i % 2 === 0 ? r : r * 0.62;
			const a = (Math.PI / 8) * i + rot;
			pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`);
		}
		return <polygon key={key} points={pts.join(' ')} fill="none" stroke={BRAND.gold} strokeOpacity={o} strokeWidth={2} />;
	};
	return (
		<AbsoluteFill
			style={{
				background: warm
					? `radial-gradient(120% 80% at 50% 30%, #f3d9a0 0%, #b9813f 35%, #3a2412 75%, #120a05 100%)`
					: `radial-gradient(120% 80% at 50% 28%, #3d6fc4 0%, #183a7a 40%, #0b1a3c 75%, #050b1c 100%)`,
			}}
		>
			<svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.5}}>
				{star(540, 760, 420, frame / 240, 0.25, 'a')}
				{star(540, 760, 300, -frame / 200, 0.18, 'b')}
				{star(540, 760, 560, frame / 320, 0.1, 'c')}
			</svg>
			{new Array(28).fill(0).map((_, i) => {
				const x = (i * 397) % 1080;
				const y = (1920 + ((i * 211) % 1920) - frame * (0.6 + (i % 5) * 0.25)) % 1920;
				return <div key={i} style={{position: 'absolute', left: x, top: y, width: 4 + (i % 3) * 3, height: 4 + (i % 3) * 3, borderRadius: 99, background: BRAND.gold, opacity: 0.25 + (i % 4) * 0.1, filter: 'blur(1px)'}} />;
			})}
			{showLabel ? (
				<div style={{position: 'absolute', top: 300, left: 70, right: 70, direction: 'rtl', textAlign: 'center', color: 'rgba(255,255,255,0.85)', fontSize: 30, fontWeight: 700, fontFamily: "'Cairo', sans-serif", padding: '14px 20px', border: '2px dashed rgba(255,255,255,0.5)', borderRadius: 18, background: 'rgba(0,0,0,0.25)'}}>
					لقطة حقيقية مطلوبة ({shot.slot})<br />
					{shot.need}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

export const SceneMedia: React.FC<{shot: Shot; index: number; durationInFrames: number; showLabel: boolean}> = ({shot, index, durationInFrames, showLabel}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const p = interpolate(frame, [0, durationInFrames], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
	const media = (footage as Record<string, {src: string; type: 'video' | 'image'}>)[shot.slot];

	const t = interpolate(frame, [0, TRANSITION_FRAMES], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	let clipPath: string | undefined;
	let opacity = 1;
	if (shot.transitionIn === 'fade') opacity = t;
	if (shot.transitionIn === 'circle-mask') clipPath = `circle(${t * 120}% at 50% 45%)`;
	if (shot.transitionIn === 'wipe-up') clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
	// Motion blur feel at the start of a shot: short blur that settles.
	const blur = shot.transitionIn === 'cut' ? 0 : interpolate(frame, [0, 8], [6, 0], {extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{opacity, clipPath, filter: blur ? `blur(${blur}px)` : undefined}}>
			<AbsoluteFill style={{transform: motionTransform(shot.motion, p)}}>
				{media ? (
					media.type === 'video' ? (
						<OffthreadVideo src={staticFile(media.src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
					) : (
						<Img src={staticFile(media.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
					)
				) : (
					<Placeholder shot={shot} index={index} showLabel={showLabel} />
				)}
			</AbsoluteFill>
			{shot.transitionIn === 'flash' ? (
				<AbsoluteFill style={{background: '#fff8e6', opacity: interpolate(frame, [0, 2, 9], [0.85, 0.6, 0], {extrapolateRight: 'clamp'})}} />
			) : null}
			{void fps}
		</AbsoluteFill>
	);
};
