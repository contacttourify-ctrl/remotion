import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CAPTIONS, FPS, SHOTS, TOTAL_SECONDS, VO_DURATION, VO_OFFSET} from './timeline';
import {SceneMedia} from './components/SceneMedia';
import {Grade} from './components/Grade';
import {KineticText} from './components/KineticText';
import {EndCard} from './components/EndCard';
import {AudioMix} from './components/AudioMix';
import {LogoReveal} from './components/LogoReveal';


export type ReelProps = {showSlotLabels: boolean};

const toFrame = (s: number) => Math.max(0, Math.round((s + VO_OFFSET) * FPS));
const OVERLAP = 12; // frames each shot starts early, for transitions

export const UmrahReel01: React.FC<ReelProps> = ({showSlotLabels}) => {
	const total = Math.ceil(TOTAL_SECONDS * FPS);
	const endCardFrom = toFrame(VO_DURATION) + 2;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{SHOTS.map((s, i) => {
				const from = Math.max(0, toFrame(s.start) - (i === 0 ? 0 : OVERLAP));
				const to = Math.min(total, toFrame(s.end));
				return (
					<Sequence key={s.slot} from={from} durationInFrames={Math.max(1, to - from)} name={`Shot ${s.slot}`}>
						<SceneMedia shot={s} index={i} durationInFrames={to - from} showLabel={showSlotLabels} />
					</Sequence>
				);
			})}
			<Grade />
			{CAPTIONS.map((c) => {
				const from = toFrame(c.start);
				const d = toFrame(c.end) - from;
				return (
					<Sequence key={c.text} from={from} durationInFrames={d} name={`Text: ${c.text}`}>
						<KineticText text={c.text} durationInFrames={d} highlight={c.highlight} />
					</Sequence>
				);
			})}
			{(() => {
				const c = CAPTIONS.find((x) => x.text.includes('TOURIFY'));
				const nxt = CAPTIONS.find((x) => x.text.includes('برامج العمرة'));
				if (!c || !nxt) return null;
				const from = toFrame(c.start);
				const d = toFrame(nxt.end) - from;
				return (
					<Sequence from={from} durationInFrames={d} name="Logo reveal">
						<LogoReveal durationInFrames={d} />
					</Sequence>
				);
			})()}
			<Sequence from={endCardFrom} name="End card">
				<EndCard />
			</Sequence>
			<AudioMix />
		</AbsoluteFill>
	);
};
