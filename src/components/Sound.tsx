import { useEffect, useRef, useState, type MutableRefObject } from "react";

export type AudioMeter = MutableRefObject<(() => number) | null>;

export default function Sound({ meter }: { meter: AudioMeter }) {
  const player = useRef<HTMLAudioElement>(null);
  const context = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [volume, setVolume] = useState(0.62);

  // Only connect Web Audio after a gesture. Measuring the bass is optional for playback.
  function connect(audio: HTMLAudioElement) {
    if (!window.AudioContext || context.current) return;
    const output = new AudioContext();
    context.current = output;
    const analyser = output.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.54;
    analyser.connect(output.destination);
    output.createMediaElementSource(audio).connect(analyser);
    const frequencies = new Uint8Array(analyser.frequencyBinCount);
    meter.current = () => {
      if (audio.paused || !audio.volume) return 0;
      analyser.getByteFrequencyData(frequencies);
      return Math.min(1, Math.max(0, (frequencies[1] + frequencies[2] - 255) / 185));
    };
  }

  async function toggle() {
    const audio = player.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();
    setError(false);
    audio.volume = volume;
    try {
      connect(audio);
    } catch {
      // A browser without a compatible media analyser can play the MP3 directly.
      meter.current = null;
    }
    try {
      await Promise.all([context.current?.resume(), audio.play()]);
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) {
        audio.pause();
        setError(true);
      }
    }
  }

  useEffect(() => {
    const pause = () => {
      if (document.hidden) player.current?.pause();
    };
    document.addEventListener("visibilitychange", pause);
    return () => {
      document.removeEventListener("visibilitychange", pause);
      meter.current = null;
      void context.current?.close();
      context.current = null;
    };
  }, [meter]);

  return (
    <div className="sound">
      <audio
        ref={player}
        loop
        preload="none"
        src="/cosmos.mp3"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setError(true);
        }}
      />
      <button
        className="sound-switch"
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Sound"
        title={playing ? "Pause music" : "Play music"}
      >
        <span className="wave" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        Sound {playing ? "on" : "off"}
      </button>
      {playing && (
        <label className="volume">
          <span className="sr-only">Music volume</span>
          <input
            type="range"
            min="1"
            max="100"
            value={Math.round(volume * 100)}
            onChange={(e) => {
              const value = e.currentTarget.valueAsNumber / 100;
              setVolume(value);
              if (player.current) player.current.volume = value;
            }}
          />
        </label>
      )}
      {error && <span role="status">Sound unavailable</span>}
    </div>
  );
}
