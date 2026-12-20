import React from 'react';
import {Composition} from 'remotion';
import {UmrahReel01} from './UmrahReel01';
import {FPS, TOTAL_SECONDS} from './timeline';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="UmrahReel01"
		component={UmrahReel01}
		durationInFrames={Math.ceil(TOTAL_SECONDS * FPS)}
		fps={FPS}
		width={1080}
		height={1920}
		defaultProps={{showSlotLabels: true}}
	/>
);
