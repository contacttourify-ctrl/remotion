#!/usr/bin/env python3
"""Print sentence and word timings of a voice-over (Arabic) to paste into src/timeline.ts.
Requires: pip install faster-whisper ; ffmpeg on PATH.  Usage: python3 scripts/align.py <audio>"""
import subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
model = WhisperModel("medium", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="ar", word_timestamps=True, beam_size=5)
for s in segments:
    print(f"[{s.start:6.2f} - {s.end:6.2f}] {s.text.strip()}")
    print("   " + " | ".join(f"{w.word.strip()}@{w.start:.2f}" for w in s.words))
