import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

// Cinematic look applied over every shot: warm grade, soft moving light leak, vignette.
export const Grade: React.FC = () => {
	const frame = useCurrentFrame();
	const x = 30 + 40 * Math.sin(frame / 90);
	const y = 20 + 15 * Math.cos(frame / 120);
	return (
		<>
			<AbsoluteFill style={{background: `radial-gradient(40% 30% at ${x}% ${y}%, rgba(255,214,150,0.16), rgba(255,214,150,0) 70%)`, mixBlendMode: 'screen'}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,20,45,0.35) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 50%, rgba(5,10,25,0.55) 68%, rgba(5,10,25,0.8) 100%)'}} />
			<AbsoluteFill style={{background: 'radial-gradient(85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
		</>
	);
};
