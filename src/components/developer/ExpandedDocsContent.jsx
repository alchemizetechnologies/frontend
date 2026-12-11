import React from 'react';
export default function ExpandedDocsContent({doc,go}) {
  async function handleClick(e) {
    const button=e.target.closest('button');
    if(button?.hasAttribute('data-copy-code')) {
      try { await navigator.clipboard.writeText(button.closest('.ad-code').querySelector('pre').innerText); button.textContent='Copied!'; }
      catch { button.textContent='Copy unavailable'; }
      return;
    }
    if(button?.hasAttribute('data-tab')) {
      const group=button.closest('.ad-sdk-tabs');
      group.querySelectorAll('[data-panel]').forEach(p=>{p.hidden=p.dataset.panel!==button.dataset.tab;});
      group.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      return;
    }
    if(button?.hasAttribute('data-doc')) {go(button.dataset.doc);return;}
    const a=e.target.closest('a');
    if(a) {
      e.preventDefault();
      const href=a.dataset.docLink||a.getAttribute('href')||'';
      if(href.startsWith('#')) {
        const target=Array.from(e.currentTarget.querySelectorAll('[id],[data-original-id]')).find(x=>x.id===href.slice(1)||x.dataset.originalId===href.slice(1));
        target?.scrollIntoView({behavior:'smooth'});
      } else {go(a.dataset.doc||a.textContent.trim(),href);}
    }
  }
  // HTML is bundled static documentation data, never a user or API response.
  return <div className="ad-expanded" onClick={handleClick} dangerouslySetInnerHTML={{__html:doc.html}}/>;
}
