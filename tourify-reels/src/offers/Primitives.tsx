import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, T, fmt} from './theme';

export const useIn = (delay = 0, damping = 15) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: frame - delay, fps, config: {damping, stiffness: 130, mass: 0.7}});
};

// Navy background with a slowly drifting 8-point-star pattern and floating gold dust.
export const OfferBg: React.FC<{accent?: number}> = ({accent = 0}) => {
	const frame = useCurrentFrame();
	const drift = frame * 0.35;
	const dust = new Array(26).fill(0).map((_, i) => {
		const x = random(`x${i}`) * 1080;
		const y0 = random(`y${i}`) * 1920;
		const sp = 0.4 + random(`s${i}`) * 1.2;
		const y = (((y0 - frame * sp) % 1920) + 1920) % 1920;
		const r = 2 + random(`r${i}`) * 4;
		const o = 0.25 + 0.5 * Math.abs(Math.sin(frame / 20 + i));
		return <circle key={i} cx={x} cy={y} r={r} fill={T.goldLight} opacity={o} />;
	});
	return (
		<AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% ${38 + accent * 6}%, ${T.navy} 0%, ${T.navy2} 70%, #050C1E 100%)`}}>
			<svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
				<defs>
					<pattern id="stars" width="180" height="180" patternUnits="userSpaceOnUse" patternTransform={`translate(${drift % 180} ${(drift * 0.6) % 180})`}>
						<g fill="none" stroke={T.gold} strokeWidth="1.4" opacity="0.16" transform="translate(90 90)">
							<rect x="-40" y="-40" width="80" height="80" />
							<rect x="-40" y="-40" width="80" height="80" transform="rotate(45)" />
							<circle r="14" />
						</g>
					</pattern>
					<radialGradient id="fadeMask" cx="50%" cy="45%" r="65%">
						<stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
						<stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
					</radialGradient>
					<mask id="m"><rect width="1080" height="1920" fill="url(#fadeMask)" /></mask>
				</defs>
				<rect width="1080" height="1920" fill="url(#stars)" mask="url(#m)" />
				{dust}
			</svg>
			<AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,0.65)'}} />
		</AbsoluteFill>
	);
};

// Symbolic Kaaba illustration (not a photo).
export const KaabaIcon: React.FC<{size: number}> = ({size}) => {
	const frame = useCurrentFrame();
	const glow = 0.55 + 0.25 * Math.sin(frame / 12);
	return (
		<div style={{position: 'relative', width: size, height: size}}>
			<div style={{position: 'absolute', inset: -size * 0.35, borderRadius: '50%', background: `radial-gradient(circle, rgba(243,223,166,${glow * 0.55}) 0%, rgba(243,223,166,0) 65%)`}} />
			<svg viewBox="0 0 200 200" width={size} height={size} style={{position: 'relative'}}>
				<polygon points="100,28 178,58 100,88 22,58" fill="#2A2A2A" />
				<polygon points="22,58 100,88 100,182 22,152" fill="#111" />
				<polygon points="178,58 100,88 100,182 178,152" fill="#1C1C1C" />
				<polygon points="22,76 100,106 100,122 22,92" fill={T.gold} />
				<polygon points="178,76 100,106 100,122 178,92" fill="#B8954F" />
				<polygon points="128,118 152,109 152,150 128,159" fill="#C9A45A" opacity="0.9" />
			</svg>
		</div>
	);
};

export const Crescent: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
	<svg viewBox="0 0 100 100" width={size} height={size} style={style}>
		<path d="M62 8a44 44 0 1 0 30 70A36 36 0 1 1 62 8z" fill={T.goldLight} />
		<path d="M78 22l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill={T.goldLight} />
	</svg>
);

// Words pop in one by one (RTL).
export const Words: React.FC<{text: string; size: number; color?: string; delay?: number; weight?: number; stagger?: number; glow?: boolean}> = ({text, size, color = T.white, delay = 0, weight = 900, stagger = 3, glow}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<div style={{direction: 'rtl', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${size * 0.24}px`, fontFamily: FONT}}>
			{text.split(' ').map((w, i) => {
				const s = spring({frame: frame - delay - i * stagger, fps, config: {damping: 14, mass: 0.6, stiffness: 150}});
				return (
					<span key={i} style={{display: 'inline-block', fontSize: size, fontWeight: weight, lineHeight: 1.3, color, opacity: s, filter: `blur(${interpolate(s, [0, 1], [10, 0])}px)`, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px) scale(${interpolate(s, [0, 1], [0.85, 1])})`, textShadow: glow ? `0 0 30px rgba(243,223,166,0.6), 0 6px 20px rgba(0,0,0,0.6)` : '0 6px 22px rgba(0,0,0,0.55)'}}>
						{w}
					</span>
				);
			})}
		</div>
	);
};

export const Pill: React.FC<{children: React.ReactNode; delay?: number; bg?: string; color?: string; size?: number}> = ({children, delay = 0, bg = T.gold, color = T.navy2, size = 52}) => {
	const s = useIn(delay);
	return (
		<div style={{direction: 'rtl', display: 'inline-flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontWeight: 900, fontSize: size, color, background: bg, padding: `${size * 0.16}px ${size * 0.7}px ${size * 0.26}px`, borderRadius: 999, opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`, boxShadow: '0 12px 34px rgba(0,0,0,0.35)'}}>
			{children}
		</div>
	);
};

// Hotel / info card in flyer style.
export const InfoCard: React.FC<{label: string; title: string; sub: string; delay?: number; icon?: 'hotel' | 'mosque' | 'plane' | 'gift'}> = ({label, title, sub, delay = 0, icon = 'hotel'}) => {
	const s = useIn(delay, 16);
	const icons: Record<string, React.ReactNode> = {
		hotel: <path d="M6 21V4h9v17M15 9h4v12M9 8h2M9 12h2M9 16h2M3 21h18" />,
		mosque: <path d="M4 21V12h16v9M7 12V9a5 5 0 0 1 10 0v3M12 4V2M3 21h18M10 21v-4h4v4" />,
		plane: <path d="M2 16l20-8-6 12-3-5-5 3 1-5z" />,
		gift: <path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z" />,
	};
	return (
		<div style={{direction: 'rtl', width: 920, display: 'flex', alignItems: 'center', gap: 34, background: 'linear-gradient(180deg, rgba(21,42,78,0.96), rgba(11,25,52,0.96))', border: `3px solid ${T.gold}`, borderRadius: 34, padding: '30px 40px', fontFamily: FONT, opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-140, 0])}px)`, boxShadow: '0 18px 50px rgba(0,0,0,0.45)'}}>
			<div style={{width: 120, height: 120, borderRadius: '50%', border: `3px solid ${T.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
				<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={T.gold} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
			</div>
			<div style={{display: 'flex', flexDirection: 'column'}}>
				<div style={{color: T.gold, fontSize: 38, fontWeight: 700}}>{label}</div>
				<div style={{color: T.white, fontSize: 68, fontWeight: 900, lineHeight: 1.25}}>{title}</div>
				<div style={{color: T.cream, fontSize: 40, fontWeight: 600, opacity: 0.9}}>{sub}</div>
			</div>
		</div>
	);
};

export const CountUp: React.FC<{value: number; delay?: number; dur?: number; size: number; color?: string; suffix?: boolean}> = ({value, delay = 0, dur = 14, size, color = T.navy2, suffix = true}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame - delay, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const v = Math.round((value * p) / 1000) * 1000;
	return (
		<span style={{fontFamily: FONT, fontWeight: 900, fontSize: size, color, direction: 'ltr', display: 'inline-flex', alignItems: 'baseline', gap: size * 0.18}}>
			<span>{fmt(v)}</span>
			{suffix ? <span style={{fontSize: size * 0.45, fontWeight: 800}}>دج</span> : null}
		</span>
	);
};

export type Room = {label: string; price: number};
export const ROOMS = (p: [number, number, number, number]): Room[] => [
	{label: 'غرفة خماسية', price: p[0]},
	{label: 'غرفة رباعية', price: p[1]},
	{label: 'غرفة ثلاثية', price: p[2]},
	{label: 'غرفة ثنائية', price: p[3]},
];

// 2x2 grid of price tiles, each counting up.
export const PriceGrid: React.FC<{title: string; sub?: string; rooms: Room[]; delay?: number}> = ({title, sub, rooms, delay = 0}) => {
	const head = useIn(delay, 18);
	return (
		<div style={{width: 940, fontFamily: FONT, direction: 'rtl'}}>
			<div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', background: `linear-gradient(90deg, ${T.gold}, ${T.goldLight})`, borderRadius: '30px 30px 0 0', padding: '18px 36px 24px', opacity: head, transform: `translateY(${interpolate(head, [0, 1], [-30, 0])}px)`}}>
				<div style={{fontSize: 56, fontWeight: 900, color: T.navy2}}>{title}</div>
				{sub ? <div style={{fontSize: 36, fontWeight: 700, color: T.navy}}>{sub}</div> : null}
			</div>
			<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, background: T.gold, borderRadius: '0 0 30px 30px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
				{rooms.map((r, i) => (
					<Tile key={r.label} room={r} delay={delay + 6 + i * 4} />
				))}
			</div>
		</div>
	);
};

const Tile: React.FC<{room: Room; delay: number}> = ({room, delay}) => {
	const s = useIn(delay, 14);
	const dots = {'غرفة خماسية': 5, 'غرفة رباعية': 4, 'غرفة ثلاثية': 3, 'غرفة ثنائية': 2}[room.label] ?? 0;
	return (
		<div style={{background: T.cream, padding: '22px 10px 26px', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`}}>
			<div style={{display: 'flex', gap: 8, marginBottom: 6}}>{new Array(dots).fill(0).map((_, i) => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: T.gold}} />)}</div>
			<div style={{fontSize: 40, fontWeight: 800, color: T.navy}}>{room.label}</div>
			<CountUp value={room.price} delay={delay + 2} size={78} />
		</div>
	);
};

// Scene shell: quick zoom-in entrance, fade/slide-up exit.
export const SceneShell: React.FC<{dur: number; children: React.ReactNode; top?: number}> = ({dur, children, top = 260}) => {
	const frame = useCurrentFrame();
	const inP = interpolate(frame, [0, 9], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const outP = interpolate(frame, [dur - 7, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{paddingTop: Math.max(240, top - 60), paddingBottom: 330, justifyContent: 'center', alignItems: 'center', gap: 38, opacity: inP * (1 - outP), transform: `scale(${interpolate(inP, [0, 1], [1.06, 1]) - outP * 0.04}) translateY(${-outP * 40}px)`}}>
			{children}
		</AbsoluteFill>
	);
};
