import React from 'react';
import {Audio, Sequence, interpolate, staticFile} from 'remotion';
import {CAPTIONS, FPS, SCRIPT_LINES, SHOTS, TOTAL_SECONDS, VO_DURATION, VO_FILE, VO_OFFSET} from '../timeline';

const MUSIC_UNDER_VOICE = 0.2;
const MUSIC_IN_GAPS = 0.95;
const MUSIC_END = 1;
const RAMP = 0.25; // seconds

// Automatic ducking: music dips under every spoken line and rises in the pauses between lines.
const musicVolume = (f: number) => {
	const t = f / FPS - VO_OFFSET;
	const lastWord = VO_DURATION;
	if (t > lastWord) {
		const fadeOut = interpolate(f / FPS, [TOTAL_SECONDS - 1.4, TOTAL_SECONDS], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		return interpolate(t, [lastWord, lastWord + 0.6], [MUSIC_UNDER_VOICE, MUSIC_END], {extrapolateRight: 'clamp'}) * fadeOut;
	}
	let duck = 0;
	for (const l of SCRIPT_LINES) {
		const d = interpolate(t, [l.start - RAMP, l.start, l.end, l.end + RAMP], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		duck = Math.max(duck, d);
	}
	const fadeIn = interpolate(f, [0, 8], [0.6, 1], {extrapolateRight: 'clamp'});
	return (MUSIC_IN_GAPS + (MUSIC_UNDER_VOICE - MUSIC_IN_GAPS) * duck) * fadeIn;
};

export const AudioMix: React.FC = () => {
	const sec = (s: number) => Math.max(0, Math.round((s + VO_OFFSET) * FPS));
	return (
		<>
			<Audio src={staticFile('audio/music_ambient_original.wav')} volume={musicVolume} />
			<Sequence from={sec(0)} name="Voice-over">
				<Audio src={staticFile(VO_FILE)} volume={1} />
			</Sequence>
			{SHOTS.filter((s) => s.transitionIn !== 'cut' && s.transitionIn !== 'fade').map((s) => (
				<Sequence key={s.slot} from={Math.max(0, sec(s.start) - 12)} durationInFrames={30} name={`SFX whoosh ${s.slot}`}>
					<Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.22} />
				</Sequence>
			))}
			{CAPTIONS.filter((c) => c.highlight).map((c) => (
				<Sequence key={c.text} from={sec(c.start)} durationInFrames={36} name={`SFX shimmer ${c.text}`}>
					<Audio src={staticFile('audio/sfx_shimmer.wav')} volume={0.12} />
				</Sequence>
			))}
			<Sequence from={sec(VO_DURATION) + 4} durationInFrames={75} name="SFX impact (logo)">
				<Audio src={staticFile('audio/sfx_impact.wav')} volume={0.45} />
			</Sequence>
		</>
	);
};
