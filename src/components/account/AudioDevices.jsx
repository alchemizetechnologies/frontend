import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";

function SpeakerTest({id}) {
  const context = useRef(null);
  const [status, setStatus] = useState("");
  useEffect(() => () => { context.current?.close(); }, []);
  async function play() {
    try {
      const audio = new AudioContext();
      context.current = audio;
      setStatus("Playing...");
      if (id) await audio.setSinkId(id);
      if (audio.state === "closed") return;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      gain.gain.value = 0.045;
      oscillator.connect(gain).connect(audio.destination);
      oscillator.onended = () => {
        if (audio.state !== "closed") {
          audio.close();
          context.current = null;
          setStatus("Did you hear the tone?");
        }
      };
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.6);
    } catch {
      context.current?.close();
      context.current = null;
      setStatus("Check your speaker settings and try again.");
    }
  }
  return <>
    <button className="audio-action" disabled={status === "Playing..."} onClick={play}>Test speaker</button>
    <div role="status">{status}</div>
  </>;
}

export default function AudioDevices({devices, setDevices, onDone}) {
  const [available, setAvailable] = useState([]);
  const [status, setStatus] = useState("pending");
  const [level, setLevel] = useState(0);
  const [retry, setRetry] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const mic = devices.Microphone?.id || "";
  const speaker = devices.Speaker?.id || "";

  useEffect(() => {
    let cancelled = false, stream, audio, timer;
    const media = navigator.mediaDevices;
    function stop() {
      clearInterval(timer);
      stream?.getTracks().forEach(track => track.stop());
      audio?.close();
      audio = null;
    }
    async function refresh() {
      const list = await media?.enumerateDevices?.().catch(() => []);
      if (!cancelled) setAvailable(list || []);
    }
    async function start() {
      if (cancelled) return;
      setLevel(0);
      setDismissed(false);
      setStatus("pending");
      try {
        if (!media?.getUserMedia) throw new Error();
        stream = await media.getUserMedia({audio:mic ? {deviceId:{exact:mic}} : true});
        if (cancelled) return stop();
        refresh();
        audio = new AudioContext();
        const analyser = audio.createAnalyser();
        audio.createMediaStreamSource(stream).connect(analyser);
        const data = new Float32Array(analyser.fftSize);
        let lastSound = performance.now();
        setStatus("active");
        function measure() {
          if (cancelled) return;
          const now = performance.now();
          analyser.getFloatTimeDomainData(data);
          let sum = 0;
          for (const sample of data) sum += sample * sample;
          const rms = Math.sqrt(sum/data.length);
          if (rms > 0.005) lastSound = now;
          setLevel(Math.min(10, Math.round(Math.sqrt(rms)*24)));
          setStatus(now - lastSound > 3500 ? "silent" : "active");
        }
        measure();
        timer = setInterval(measure, 50);
      } catch (error) {
        stop();
        if (!cancelled) setStatus(error.name === "NotAllowedError" ? "blocked" : "unavailable");
      }
    }
    refresh();
    media?.addEventListener("devicechange", refresh);
    queueMicrotask(start);
    return () => {
      cancelled = true;
      media?.removeEventListener("devicechange", refresh);
      stop();
    };
  }, [mic, retry]);

  function selector(name, kind, value) {
    const list = available.filter(d => d.kind === kind && d.deviceId && d.deviceId !== "default");
    return <label>Select {name.toLowerCase()}
      <select value={value} onChange={event => {
        const {value:id,selectedOptions} = event.target;
        setDevices(prev => ({...prev,[name]:{id,name:id ? selectedOptions[0].text : "Default"}}));
      }}>
        <option value="">{kind === "audioinput" && status === "pending" ? "Select a microphone" : "Default"}</option>
        {value && !list.some(d => d.deviceId === value) && <option value={value}>Device unavailable</option>}
        {list.map((device,i) => <option key={device.deviceId} value={device.deviceId}>{device.label || name+" "+(i+1)}</option>)}
      </select>
    </label>;
  }
  return <section className="audio-devices" aria-label="Audio devices">
    <div className="audio-heading"><strong>Audio devices</strong><button autoFocus onClick={onDone}>Done</button></div>
    <div className="audio-scroll">
      <h2>Speak to test your microphone.</h2>
      <p>Talk in a clear, even tone. You should see the meter move if your microphone is picking up sound.</p>
      {selector("Microphone","audioinput",mic)}
      <p>Input level:</p>
      <div className="audio-level" role="meter" aria-label="Input level" aria-valuemin={0} aria-valuemax={10} aria-valuenow={level}>
        {Array.from({length:10},(_,i) => <i className={i < level ? "lit" : ""} key={i}/>)}
      </div>
      {(status === "pending" || status === "silent") && !dismissed && <div className="audio-warning audio-no-input" role="status">
        <button aria-label="Dismiss warning" onClick={() => setDismissed(true)}><FiX /></button>
        <strong>We’re not hearing anything from your microphone</strong>
        <p>Check that it’s connected, not muted, and that your browser has microphone access.</p>
      </div>}
      {["blocked","unavailable"].includes(status) && <div className="audio-warning" role="alert">
        {status === "blocked" ? "Allow microphone access in browser settings, then retry." : "Microphone unavailable. Connect a device or select another input."}
        <button className="audio-action" onClick={() => setRetry(n => n+1)}>Retry</button>
      </div>}
      <h2>Test your speaker.</h2>
      {window.AudioContext?.prototype.setSinkId && selector("Speaker","audiooutput",speaker)}
      <SpeakerTest id={speaker}/>
    </div>
  </section>;
}
