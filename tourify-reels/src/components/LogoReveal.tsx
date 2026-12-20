import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LogoPlate} from './LogoPlate';

// Short, discreet logo moment while the voice says "مع TOURIFY".
export const LogoReveal: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s = spring({frame, fps, config: {damping: 14, stiffness: 120}});
	const out = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: s * out, transform: `translateY(${interpolate(s, [0, 1], [-30, 0])}px) scale(${interpolate(s, [0, 1], [0.9, 1])})`}}>
			<LogoPlate width={560} />
		</div>
	);
};
