import React from 'react';
import {Composition} from 'remotion';
import {UmrahReel01} from './UmrahReel01';
import {FPS, TOTAL_SECONDS} from './timeline';
import {R1448_SCENES, Umrah1448Reel, UmrahVipReel, VIP_SCENES} from './offers/Reels';
import {totalFrames} from './offers/Reel';

export const RemotionRoot: React.FC = () => (
	<>
		<Composition
			id="UmrahReel01"
			component={UmrahReel01}
			durationInFrames={Math.ceil(TOTAL_SECONDS * FPS)}
			fps={FPS}
			width={1080}
			height={1920}
			defaultProps={{showSlotLabels: true}}
		/>
		<Composition id="UmrahVipRamadan" component={UmrahVipReel} durationInFrames={totalFrames(VIP_SCENES)} fps={FPS} width={1080} height={1920} />
		<Composition id="UmrahRamadan1448" component={Umrah1448Reel} durationInFrames={totalFrames(R1448_SCENES)} fps={FPS} width={1080} height={1920} />
	</>
);
