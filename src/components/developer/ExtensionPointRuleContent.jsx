import React,{useState} from 'react';
export const ruleName='no-invalid-extension-point-imports';
export const ruleSections=['Rule details','Examples','Related resources'];
const snippets=[`// In: src/app/settings/SettingsExtension.tsx
import { useCrmProperties } from '@alchemizetechnologies/ui-extensions/crm/hooks';

function MyExtension() {
  const { properties } = useCrmProperties(['firstname']);
}`,`// In: src/app/extensions/MyExtension.tsx
import { useAssociations } from '@alchemizetechnologies/ui-extensions/crm/hooks';

function MyExtension() {
  const { results } = useAssociations();
}`,`// In any extension point
import { useState } from 'react';
import { alchemize, logger } from '@alchemizetechnologies/ui-extensions';
import { Text, Button, Box } from '@alchemizetechnologies/ui-extensions';`];
function Code({value}){const [status,S]=useState('Copy');return <div className="ad-code ad-rule-code"><div>TypeScript <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(value);S('Copied!')}catch{S('Copy unavailable')}}}>{status}</button></div><pre><code>{value}</code></pre></div>}
export default function ExtensionPointRuleContent({go}){return <><p>The <code>{ruleName}</code> rule prevents importing components and utilities from unsupported extension points.</p><h2 id="ad-section-0">Rule details</h2><p>UI extensions are organized into separate extension points based on their location in alchemizetechnologies (e.g., <code>crm.record.tab</code>, <code>home</code>), each with its own runtime environment. Components and utilities designed for one extension point cannot be imported in another extension point.</p><p>This rule detects when you try to import from a different extension point than the one your code is running in. It determines your current extension point based on the project’s directory structure:</p><ul><li>Code in <code>extensions/</code> or <code>cards/</code> directories is in the CRM extension point.</li><li>Code in <code>settings/</code> directory is in the Settings extension point.</li><li>Code in <code>pages/</code> directory is in the Pages extension point.</li></ul><p>You can always import from paths that are agnostic of extension point, such as <code>@alchemizetechnologies/ui-extensions</code>.</p><h2 id="ad-section-1">Examples</h2><p>The following example would result in a linting error due to importing from the CRM extension point while in the Settings extension point:</p><Code value={snippets[0]}/><p>Instead, always import from the same extension point you’re working in:</p><Code value={snippets[1]}/><p>In any extension point, you can import from paths that don’t correlate with a specific extension point, such as <code>@alchemizetechnologies/ui-extensions</code>:</p><Code value={snippets[2]}/><p><small>These are illustrative SDK examples for the branded documentation preview; the package must exist in your project to execute them.</small></p><h2 id="ad-section-2">Related resources</h2><ul><li><button className="ad-inline" onClick={()=>go('SDK overview')}>UI extensions SDK overview</button></li><li><button className="ad-inline" onClick={()=>go('Extension point locations')}>Extension point locations</button></li></ul></>}
