import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../brand';
import {FPS, T} from './theme';
import {OfferBg, SceneShell} from './Primitives';

export type Scene = {dur: number; node: React.ReactNode; top?: number; impact?: boolean};
export const totalFrames = (scenes: Scene[]) => scenes.reduce((a, s) => a + Math.round(s.dur * FPS), 0);

// Small logo badge kept top-center on every scene (original logo on a white plate).
const LogoBadge: React.FC = () =>
	BRAND.LOGO_FILE ? (
		<div style={{position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
			<div style={{background: T.white, borderRadius: 22, padding: '12px 28px', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>
				<Img src={staticFile(BRAND.LOGO_FILE)} style={{height: 92, display: 'block'}} />
			</div>
		</div>
	) : null;

const ProgressBar: React.FC<{total: number}> = ({total}) => {
	const frame = useCurrentFrame();
	return (
		<div style={{position: 'absolute', top: 30, left: 60, right: 60, height: 8, borderRadius: 8, background: 'rgba(255,255,255,0.15)', overflow: 'hidden'}}>
			<div style={{height: '100%', width: `${(frame / total) * 100}%`, background: `linear-gradient(90deg, ${T.gold}, ${T.goldLight})`}} />
		</div>
	);
};

export const Reel: React.FC<{scenes: Scene[]}> = ({scenes}) => {
	const {durationInFrames} = useVideoConfig();
	const frame = useCurrentFrame();
	let at = 0;
	const starts = scenes.map((s) => {
		const st = at;
		at += Math.round(s.dur * FPS);
		return st;
	});
	const music = (f: number) =>
		0.85 * interpolate(f, [0, 10, durationInFrames - 30, durationInFrames], [0.5, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{background: T.navy2}}>
			<OfferBg accent={Math.sin(frame / 90)} />
			{scenes.map((s, i) => (
				<Sequence key={i} from={starts[i]} durationInFrames={Math.round(s.dur * FPS)} name={`Scene ${i + 1}`}>
					<SceneShell dur={Math.round(s.dur * FPS)} top={s.top}>
						{s.node}
					</SceneShell>
				</Sequence>
			))}
			<LogoBadge />
			<ProgressBar total={durationInFrames} />
			<Audio src={staticFile('audio/music_ambient_original.wav')} volume={music} loop />
			{starts.slice(1).map((st, i) => (
				<Sequence key={`w${i}`} from={Math.max(0, st - 8)} durationInFrames={30}>
					<Audio src={staticFile(scenes[i + 1].impact ? 'audio/sfx_impact.wav' : 'audio/sfx_whoosh.wav')} volume={scenes[i + 1].impact ? 0.4 : 0.28} />
				</Sequence>
			))}
			{starts.map((st, i) => (
				<Sequence key={`s${i}`} from={st + 14} durationInFrames={36}>
					<Audio src={staticFile('audio/sfx_shimmer.wav')} volume={0.1} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
