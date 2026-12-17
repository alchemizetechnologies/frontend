import { useEffect, useState } from "react";
import { FiBookOpen, FiChevronLeft, FiChevronRight, FiCheck } from "react-icons/fi";

import AudioDevices from "./AudioDevices";

function NetworkTest({onDone}) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    let active = true;
    async function check() {
      const start = performance.now();
      try {
        if (!navigator.onLine) throw new Error("Offline");
        const response = await fetch("/api/auth/health", {
          cache: "no-store", signal: controller.signal,
        });
        if (!response.ok || !(await response.json()).ok) throw new Error("Unavailable");
        if (active) setResult({ms: Math.round(performance.now() - start)});
      } catch {
        if (active) setResult({failed: true});
      } finally {
        clearTimeout(timeout);
      }
    }
    check();
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timeout);
    };
  }, [attempt]);

  function retry() {
    setHelp(false);
    setResult(null);
    setAttempt(n => n + 1);
  }

  return <section className="network-test" aria-label="Network Test">
    <div className="audio-heading">
      <strong>Network Test</strong>
      <button autoFocus onClick={onDone}>Done</button>
    </div>
    <div className="network-result" aria-live="polite">
      {!result ? <p>Checking connection...</p> : result.failed ?
        <div className="network-error">
          <strong>The network test couldn&rsquo;t be completed.</strong>
          <p>Please check your internet connection and try again.</p>
          <button aria-expanded={help} onClick={() => setHelp(!help)}>
            <FiBookOpen /> {help ? "Show less" : "Learn more"}
          </button>
          {help && <p>This test checks the Alchemize app server. Check your Wi-Fi or wired connection. If other websites work, the server may be unavailable. Try again later.</p>}
        </div> :
        <div className="network-success">
          <strong>Connection successful</strong>
          <p>App server response time: {result.ms} ms</p>
        </div>}
    </div>
    <div className="network-actions">
      <button disabled={!result} onClick={retry}>{result ? "Run test again" : "Testing..."}</button>
      <button onClick={onDone}>Done</button>
    </div>
  </section>;
}

export default function CallOptions({devices, setDevices, onDone}) {
  const [page, setPage] = useState("");
  const [available, setAvailable] = useState([]);
  const options = [
    ["Microphone", devices.Microphone?.name || "Default"],
    ["Speaker", devices.Speaker?.name || "Default"],
    ["Audio Test", "Test your audio settings"],
    ["Network Test", "Check your network conditions"],
  ];
  useEffect(() => {
    const media = navigator.mediaDevices;
    if (!media?.enumerateDevices) return;
    function update() {
      media.enumerateDevices().then(setAvailable).catch(() => setAvailable([]));
    }
    update();
    media.addEventListener("devicechange", update);
    return () => media.removeEventListener("devicechange", update);
  }, [page]);
  const kind = page === "Microphone" ? "audioinput" : "audiooutput";
  const supported = page !== "Speaker" || Boolean(window.AudioContext?.prototype.setSinkId);
  const choices = [{name:"Default",id:""}, ...available
    .filter(d => supported && d.kind === kind && d.deviceId && d.deviceId !== "default")
    .map((d,i) => ({id:d.deviceId, name:d.label || page+" "+(i+1)}))];
  if (page === "Network Test") return <NetworkTest onDone={onDone}/>;
  if (page === "Audio Test") return <AudioDevices devices={devices} setDevices={setDevices} onDone={onDone}/>;
  return <div className="call-options" aria-label="Call options">
    {!page ? options.map(([title,text]) =>
      <button key={title} onClick={() => setPage(title)}>
        <span><strong>{title}</strong>{text}</span><FiChevronRight />
      </button>
    ) : <>
      <button className="call-options-back" onClick={() => setPage("")}><FiChevronLeft /><strong>{page}</strong></button>

          {choices.map(choice =>
            <button key={choice.id} onClick={() => {setDevices({...devices,[page]:choice});setPage("");}}>
              {choice.name}{(devices[page]?.id || "") === choice.id && <FiCheck/>}
            </button>)}
          {choices.length === 1 && <small>Only the default device is available in this browser.</small>}
    </>}
  </div>;
}
