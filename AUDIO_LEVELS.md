# Audio levels for every episode (read before mixing SFX)

Sahil's rule: every sound effect must be clearly audible on phone and PC, nothing may cover a spoken word, and a sound the user approved by ear is the one that goes in the final video.
Raw ElevenLabs/library SFX differ by 30+ LUFS (Ep 04: phone_tap -49 LUFS vs warm_pad -16 LUFS), so never place them at a fixed gain. Always normalise.

1. Measure new sounds:  `python3 tools/loudness_report.py report sfx/epNN_*.mp3`
2. Mix with the template `ep04/mix04.py` (copy to `epNN/mixNN.py`, edit only the hit list). It already:
   - peak-normalises short action hits to -9 dBFS (gain offsets halved), RMS-normalises pads (-22), tension (-23), palette (-21), ambience (-27),
   - ducks beds/pads 6 dB under speech, uses one emotion bed per emotion (tension -> shame -> sad -> warm),
   - prints an audibility table: each action hit vs the voice at that moment (aim for -14..-3 dB below voice, never above it).
3. Check the final mix:  `python3 tools/loudness_report.py check epNN_final.mp4`  -> integrated -14 LUFS (+-1), true peak <= -1.5 dBTP.
4. Send the audio-only mp3 for approval BEFORE the long render when the voice is final; the approved audio goes into the video unchanged.
Platforms (YouTube, Instagram) normalise to about -14 LUFS, so a final mix at -14 is neither boosted nor turned down.
