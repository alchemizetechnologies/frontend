import { useState } from "react";
import { useParams } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import { authRequest } from "../auth/authApi";
import { themes, modules } from "./templateCatalog";

const samples = [
  '<details open><summary>How do I start?</summary><p>Choose a plan and create a profile.</p></details><details><summary>Can I change plans?</summary><p>Yes, from your account settings.</p></details>',
  '<div class="slider"><blockquote>“Setup took just a few minutes.” — Sam</blockquote><blockquote>“Our whole team uses it.” — Jo</blockquote></div>',
  '<div class="cards"><article>Starter<h2>Free</h2>One project</article><article>Pro<h2>$25/month</h2>Unlimited projects</article></div>',
  '<div class="cards"><article><h2>Alex</h2>Design</article><article><h2>Riya</h2>Engineering</article></div>',
  '<p id="remaining"></p><script>const deadline = new Date(new Date().getFullYear()+1,0,1);function tick(){const seconds=Math.max(0,Math.floor((deadline-Date.now())/1000));document.getElementById("remaining").textContent=Math.floor(seconds/86400)+" days "+Math.floor(seconds/3600%24)+" hours "+Math.floor(seconds/60%60)+" minutes "+seconds%60+" seconds until New Year"}tick();setInterval(tick,1000)</script>',
  '<div class="cards">'+[20,160,230].map(hue => '<svg role="img" aria-label="Abstract landscape" viewBox="0 0 200 160"><rect width="200" height="160" fill="hsl('+hue+',65%,85%)"/><circle cx="125" cy="45" r="24" fill="white"/><path d="M0 160V110L75 45 200 160" fill="hsl('+hue+',45%,40%)"/></svg>').join("")+'</div>',
];

function sampleFile(category, name) {
  const isTheme = category === "Themes";
  const index = (isTheme ? themes : modules).findIndex(item => item[0] === name);
  if (index < 0) throw new Error("Unknown template");
  const title = name.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  const body = isTheme ? '<p>Welcome to your new website. Edit this HTML file to tell your story.</p><a href="#services">Explore services</a><section id="services" class="cards"><article><h2>Design</h2>Make a strong first impression.</article><article><h2>Development</h2>Bring your ideas to life.</article></section>' : samples[index];
  return new Blob([`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} sample</title>
<style>body{font:18px/1.6 system-ui;margin:8vw auto;padding:0 6vw;max-width:960px;color:#182940;background:hsl(${index*37},60%,97%)}h1,a{color:hsl(${index*37},60%,32%)}h1{font-size:clamp(32px,5vw,68px);line-height:1.1}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:20px;margin-top:48px}article,details,blockquote{background:white;padding:24px;border-radius:16px;margin:10px 0}.slider{display:flex;gap:24px;overflow:auto;scroll-snap-type:x mandatory}blockquote{flex:0 0 75%;scroll-snap-align:start}summary{cursor:pointer}</style>
<main><small>Alchemize Technologies · HTML sample</small><h1>${title}</h1>${body}</main></html>`], {type:"text/html;charset=utf-8"});
}

export default function TemplateDownload({category, name, onSaved}) {
  const {accountNumber} = useParams();
  const [status, setStatus] = useState("");
  async function download() {
    setStatus("Preparing...");
    try {
      const file = sampleFile(category,name);
      const record = await authRequest("/marketplace-downloads", {body:{
        workspace: accountNumber || "personal", category, name,
      }});
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-sample.html";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      onSaved?.(record);
      setStatus("Added to Marketplace Downloads");
    } catch (error) {
      setStatus(error.status === 401 ? "Sign in again to download." : "Download failed. Please try again.");
    }
  }
  return <div className="template-download">
    <button type="button" disabled={status === "Preparing..."} onClick={download}>
      <FiDownload aria-hidden="true"/> Download HTML sample
    </button>
    {status && <small role="status">{status}</small>}
  </div>;
}
