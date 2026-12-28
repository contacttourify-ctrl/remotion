import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {ADDRESS, FONT, PHONES, T} from './theme';
import {useIn, Words} from './Primitives';

export const Cta: React.FC<{keyword: React.ReactNode; line: string}> = ({keyword, line}) => {
	const frame = useCurrentFrame();
	const box = useIn(14);
	const ph = useIn(26);
	const ad = useIn(36);
	const pulse = 1 + 0.03 * Math.sin(Math.max(0, frame - 20) / 5);
	const shine = interpolate((frame - 20) % 45, [0, 45], [-120, 220]);
	return (
		<>
			<Words text={line} size={84} />
			<div style={{position: 'relative', overflow: 'hidden', direction: 'rtl', fontFamily: FONT, fontWeight: 900, fontSize: 74, color: T.white, background: T.red, padding: '24px 60px 34px', borderRadius: 999, opacity: box, transform: `scale(${interpolate(box, [0, 1], [0.6, 1]) * pulse})`, boxShadow: '0 16px 44px rgba(237,32,36,0.45)', marginTop: 10}}>
				{keyword}
				<div style={{position: 'absolute', top: 0, bottom: 0, width: 90, left: `${shine}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
			</div>
			<div style={{direction: 'rtl', fontFamily: FONT, marginTop: 30, width: 940, background: `linear-gradient(90deg, ${T.gold}, ${T.goldLight})`, borderRadius: 30, padding: '20px 30px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ph, transform: `translateY(${interpolate(ph, [0, 1], [50, 0])}px)`}}>
				<div style={{fontSize: 42, fontWeight: 800, color: T.navy}}>📞 للحجز والاستفسار</div>
				{PHONES.map((p) => (
					<div key={p} style={{fontSize: 86, fontWeight: 900, color: T.navy2, direction: 'ltr', lineHeight: 1.2}}>{p}</div>
				))}
			</div>
			<div style={{direction: 'rtl', fontFamily: FONT, fontSize: 36, fontWeight: 600, color: T.cream, width: 900, textAlign: 'center', opacity: ad}}>📍 {ADDRESS}</div>
		</>
	);
};
