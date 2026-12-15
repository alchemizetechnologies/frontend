import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { apiDocs } from './APIReferenceData.js';
import './APIReference.css';

const brand = (value = '') => String(value).replace(/(?<![\w./@-])HubSpot(?![\w./-])/gi, 'alchemizetechnologies');
const md = (value = '') => brand(value)
  .replace(/^> \[!([A-Z]+)\]/gm, '> **$1**')
  .replace(/^> \[(?:accordion|tab)\] (.*)$/gm, '> **$1**')
  .replace(/(`{3,4}\w+) theme=\{null\}/g, '$1');
const pretty = value => JSON.stringify(value, null, 2);
const refName = value => value?.$ref?.split('/').pop();
const resolve = (value, spec) => refName(value) ? (spec?.components?.schemas?.[refName(value)] || value) : value;
const schemaType = value => refName(value) || (value?.type === 'array' ? `array<${schemaType(value.items)}>` : value?.type || (value?.oneOf ? 'oneOf' : 'object'));

function example(schema, spec, depth = 0, names = []) {
  if (!schema || depth > 5) return null;
  const ref = refName(schema);
  if (ref && names.includes(ref)) return null;
  if (ref) return example(resolve(schema, spec), spec, depth + 1, [...names, ref]);
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if (schema.enum?.length) return schema.enum[0];
  if (schema.oneOf?.length) return example(schema.oneOf[0], spec, depth + 1, names);
  if (schema.allOf) return Object.assign({}, ...schema.allOf.map(item => example(item, spec, depth + 1, names) || {}));
  if (schema.type === 'array') return [example(schema.items, spec, depth + 1, names)];
  if (schema.type === 'object' || schema.properties) {
    return Object.fromEntries(Object.entries(schema.properties || {})
      .filter(([name]) => !schema.required || schema.required.includes(name))
      .map(([name, value]) => [name, example(value, spec, depth + 1, names)]));
  }
  if (schema.type === 'boolean') return false;
  if (['integer', 'number'].includes(schema.type)) return 0;
  return schema.format === 'date-time' ? '2026-01-01T00:00:00Z' : 'string';
}

function Code({ value, label = 'Code' }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCopied(false);
    setFailed(false);
  }, [value]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="ar-code">
      <div className="ar-code-head">
        <span>{label}</span>
        <button type="button" onClick={copy}>{copied ? 'Copied!' : failed ? 'Copy failed — select text' : 'Copy code'}</button>
      </div>
      <pre><code>{value}</code></pre>
    </div>
  );
}

function Markdown({ value }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        pre: ({ children }) => <>{children}</>,
        h2: ({ children }) => {
          const text = String(children).replace(/[*`]/g, '');
          const id = 'ar-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          return <h2 id={id}>{children}</h2>;
        },
        h3: ({ children }) => {
          const text = String(children).replace(/[*`]/g, '');
          const id = 'ar-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          return <h3 id={id}>{children}</h3>;
        },
        code: ({ className, children, ...props }) => className?.startsWith('language-') || String(children).includes('\n')
          ? <Code label={className?.replace('language-', '') || 'Code'} value={String(children).trimEnd()} />
          : <code {...props}>{children}</code>,
        a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>,
      }}
    >
      {md(value)}
    </ReactMarkdown>
  );
}

function Schema({ schema, spec }) {
  if (!schema) return null;
  const root = resolve(schema, spec);
  return (
    <div className="ar-schema">
      <p className="ar-muted">{schemaType(schema)}</p>
      {root.description && <p>{brand(root.description)}</p>}
      {Object.entries(root.properties || {}).map(([key, value]) => (
        <div className="ar-property" key={key}>
          <div>
            <code>{key}</code>{' '}
            <span className="ar-muted">{schemaType(value)}{value.format ? ` · ${value.format}` : ''}</span>
            {root.required?.includes(key) && <span className="ar-required"> required</span>}
          </div>
          {value.description && <p>{brand(value.description)}</p>}
          {value.enum && <p>Allowed values: <code>{value.enum.join(', ')}</code></p>}
        </div>
      ))}
      {root.oneOf && root.oneOf.map((item, index) => <Schema key={index} schema={item} spec={spec} />)}
    </div>
  );
}

function RequestPanel({ doc, operation, spec }) {
  const [language, setLanguage] = useState('cURL');
  const content = operation?.requestBody?.content || {};
  const media = Object.keys(content)[0];
  const json = media === 'application/json' ? pretty(example(content[media]?.schema, spec)) : '';
  const base = spec?.servers?.[0]?.url || 'https://api.hubapi.com';
  const url = base.replace(/\/$/, '') + doc.path;
  const developerKey = operation?.security?.some(item => 'developer_hapikey' in item);
  const requestUrl = url + (developerKey ? '?hapikey=YOUR_DEVELOPER_API_KEY' : '');
  const headers = developerKey ? {} : { Authorization: 'Bearer YOUR_ACCESS_TOKEN' };
  if (json) headers['Content-Type'] = 'application/json';
  const curl = [
    `curl --request ${doc.method}`,
    `  --url '${requestUrl}'`,
    ...Object.entries(headers).map(([key, value]) => `  --header '${key}: ${value}'`),
    ...(json ? [`  --data '${json.replace(/'/g, "'\\''")}'`] : []),
  ].join(' \\\n');
  const js = `const response = await fetch(${JSON.stringify(requestUrl)}, ${pretty({ method: doc.method, headers, ...(json ? { body: json } : {}) })});\nif (!response.ok) throw new Error(String(response.status));\nconsole.log(await response.text());`;
  const py = `import requests\n\nresponse = requests.request(${JSON.stringify(doc.method)}, ${JSON.stringify(requestUrl)},\n    headers=${pretty(headers)}${json ? ',\n    data=' + JSON.stringify(json) : ''})\nresponse.raise_for_status()\nprint(response.text)`;

  return (
    <aside className="ar-request">
      <h2>Request example</h2>
      <div className="ar-tabs">
        {['cURL', 'JavaScript', 'Python'].map(item => (
          <button key={item} className={language === item ? 'active' : ''} onClick={() => setLanguage(item)}>{item}</button>
        ))}
      </div>
      <Code label={language} value={language === 'cURL' ? curl : language === 'JavaScript' ? js : py} />
      <p className="ar-muted">Illustrative request. Replace placeholders and provide required values before use. No request is sent from this documentation page.</p>
      {media && media !== 'application/json' && <p className="ar-muted">Request body uses {media}; supply the required body separately.</p>}
    </aside>
  );
}

export default function APIReference() {
  const [params, setParams] = useSearchParams();
  const selected = apiDocs.find(doc => doc.id === params.get('doc')) || apiDocs[0];
  const [search, setSearch] = useState('');
  const [mobile, setMobile] = useState(false);
  const [activeSection, setActiveSection] = useState(selected.section);
  const [categoryPath, setCategoryPath] = useState([]);
  const [askQuery, setAskQuery] = useState('');
  const [askAnswer, setAskAnswer] = useState('');
  const searchRef = useRef(null);
  const mainRef = useRef(null);

  const spec = selected.spec;
  const operation = spec?.paths?.[selected.path]?.[selected.method.toLowerCase()];
  const sections = useMemo(() => {
    const grouped = {};
    apiDocs.forEach(doc => {
      (grouped[doc.section] ||= []).push(doc);
    });
    return Object.entries(grouped);
  }, []);

  const sectionDocs = apiDocs.filter(doc => doc.section === activeSection);
  const sectionCategories = useMemo(() => {
    const roots = new Map();
    sectionDocs.forEach(doc => {
      const parts = String(doc.category || 'Other').split(' / ').map(part => part.trim());
      let node = roots;
      parts.forEach((part, index) => {
        if (!node.has(part)) node.set(part, index === parts.length - 1 ? [] : new Map());
        const next = node.get(part);
        if (index === parts.length - 1) next.push(doc);
        else node = next;
      });
    });
    return roots;
  }, [activeSection]);

  useEffect(() => {
    setActiveSection(selected.section);
    setCategoryPath([]);
    mainRef.current?.scrollTo(0, 0);
  }, [selected.id]);

  useEffect(() => {
    function key(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  const choose = doc => {
    setParams({ doc: doc.id });
    setActiveSection(doc.section);
    setCategoryPath([]);
    setMobile(false);
  };

  const visibleSearchDocs = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    return apiDocs.filter(doc => `${doc.title} ${doc.path} ${doc.method} ${doc.section} ${doc.category}`
      .toLowerCase().includes(query));
  }, [search]);

  let categoryNode = sectionCategories;
  categoryPath.forEach(part => {
    categoryNode = categoryNode?.get(part) instanceof Map ? categoryNode.get(part) : new Map();
  });

  const categoryEntries = categoryNode instanceof Map ? [...categoryNode.entries()] : [];
  const categoryDocs = categoryNode instanceof Array ? categoryNode : [];

  const headings = [...selected.body.matchAll(/^##\s+(.+)$/gm)].map(([, title]) => title.trim()).filter(Boolean);
  const products = spec?.info?.['x-hubspot-product-tier-requirements'];
  const scopes = [...new Set((operation?.security || []).flatMap(item => item.oauth2 || []))];

  return (
    <div className="ar-root">
      <div className="ar-shell">
        <aside className={'ar-sidebar ' + (mobile ? 'ar-sidebar-open' : '')}>
          <div className="ar-search">
            <input ref={searchRef} value={search} onChange={event => setSearch(event.target.value)} placeholder="Search API reference…" aria-label="Search API reference" />
            <kbd>Ctrl K</kbd>
          </div>

          {search ? (
            <>
              <h2>Search results</h2>
              {visibleSearchDocs.map(doc => (
                <button key={doc.id} className={'ar-item ' + (doc.id === selected.id ? 'ar-selected' : '')} onClick={() => choose(doc)}>
                  {doc.method && <span className={'ar-method ar-' + doc.method.toLowerCase()}>{doc.method}</span>}
                  <span>{doc.title}</span>
                </button>
              ))}
              {!visibleSearchDocs.length && <p className="ar-muted">No matching documentation.</p>}
            </>
          ) : (
            <>
              <div className="ar-nav-heading">
                {categoryPath.length > 0 && <button className="ar-back" onClick={() => setCategoryPath(categoryPath.slice(0, -1))}>←</button>}
                <button className="ar-nav-title" onClick={() => setCategoryPath([])}>{categoryPath.length ? categoryPath[0] : activeSection}</button>
              </div>

              {categoryEntries.map(([name, value]) => (
                <button
                  key={name}
                  className={'ar-nav-category ' + (categoryPath.includes(name) ? 'active' : '')}
                  onClick={() => setCategoryPath(categoryPath.length ? [...categoryPath, name] : [name])}
                >
                  {value instanceof Map ? <span>{name}</span> : <span>{name}</span>}
                  <span>{value instanceof Map ? '›' : ''}</span>
                </button>
              ))}

              {categoryDocs.map(doc => (
                <button key={doc.id} className={'ar-item ' + (doc.id === selected.id ? 'ar-selected' : '')} onClick={() => choose(doc)}>
                  {doc.method && <span className={'ar-method ar-' + doc.method.toLowerCase()}>{doc.method}</span>}
                  <span>{doc.title}</span>
                </button>
              ))}

              {!categoryPath.length && (
                <div className="ar-section-list">
                  {sections.map(([section]) => (
                    <button
                      key={section}
                      className={'ar-section-link ' + (section === activeSection ? 'active' : '')}
                      onClick={() => {
                        setActiveSection(section);
                        setCategoryPath([]);
                      }}
                    >
                      {section}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          <div className="ar-language"><button onClick={() => setMobile(false)}>◎ English</button></div>
        </aside>

        <main className="ar-main" ref={mainRef}>
          <div className={'ar-content ' + (!selected.method ? 'ar-guide' : '')}>
            <article>
              <h1>{selected.title}</h1>
              {selected.method && (
                <div className="ar-endpoint">
                  <span className={'ar-method ar-' + selected.method.toLowerCase()}>{selected.method}</span>
                  <code>{selected.path}</code>
                </div>
              )}
              {selected.detail === 'reconstructed' && <div className="ar-note">Reconstructed OpenAPI: verify against the original provider specification before implementation.</div>}
              {selected.detail === 'summary' && <div className="ar-note">Source summary: full OpenAPI text is not included for this entry. Verify against the original provider documentation before implementation.</div>}
              <Markdown value={selected.body} />

              {products && (
                <details className="ar-accordion">
                  <summary>Supported products</summary>
                  <div className="ar-product-grid">
                    {Object.entries(products).map(([name, tier]) => <div key={name}>{name}: <strong>{String(tier)}</strong></div>)}
                  </div>
                </details>
              )}
              {operation?.security && (
                <details className="ar-accordion">
                  <summary>Required scopes / authentication</summary>
                  {scopes.length ? <div className="ar-scopes">{scopes.map(scope => <code key={scope}>{scope}</code>)}</div> : <p>No authentication specified</p>}
                </details>
              )}
              {operation?.parameters?.length > 0 && (
                <section>
                  <h2>Parameters</h2>
                  {operation.parameters.map((parameter, index) => (
                    <div className="ar-property" key={index}>
                      <code>{parameter.name}</code> <span className="ar-muted">{parameter.in} · {schemaType(parameter.schema)}</span>
                      {parameter.required && <span className="ar-required"> required</span>}
                      <p>{brand(parameter.description || '')}</p>
                    </div>
                  ))}
                </section>
              )}
              {operation?.requestBody && (
                <section>
                  <h2>Request body</h2>
                  {Object.entries(operation.requestBody.content || {}).map(([type, content]) => (
                    <div key={type}><p>{type}</p><Schema schema={content.schema} spec={spec} /></div>
                  ))}
                </section>
              )}
              {operation?.responses && (
                <section>
                  <h2>Responses</h2>
                  {Object.entries(operation.responses).map(([status, response]) => (
                    <details key={status} className="ar-accordion">
                      <summary>{status} — {brand(response.description || 'Response')}</summary>
                      {Object.entries(response.content || {}).map(([type, content]) => <Schema key={type} schema={content.schema} spec={spec} />)}
                    </details>
                  ))}
                </section>
              )}
              {selected.openapi && (
                <details className="ar-accordion">
                  <summary>Complete OpenAPI specification</summary>
                  <Code label="YAML" value={selected.openapi} />
                </details>
              )}
              <div className="ar-pagination">
                {apiDocs[apiDocs.indexOf(selected) - 1] && <button onClick={() => choose(apiDocs[apiDocs.indexOf(selected) - 1])}>← {apiDocs[apiDocs.indexOf(selected) - 1].title}</button>}
                {apiDocs[apiDocs.indexOf(selected) + 1] && <button onClick={() => choose(apiDocs[apiDocs.indexOf(selected) + 1])}>{apiDocs[apiDocs.indexOf(selected) + 1].title} →</button>}
              </div>
            </article>

            {selected.method ? <RequestPanel key={selected.id} doc={selected} operation={operation} spec={spec} /> : (
              <aside className="ar-toc">
                <b>☰ On this page</b>
                {headings.map(title => {
                  const id = 'ar-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                  return <button key={title} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{title}</button>;
                })}
              </aside>
            )}
          </div>
          <form
            className="ar-ask"
            onSubmit={event => {
              event.preventDefault();
              if (!askQuery.trim()) return;
              setAskAnswer(`Reference guide: ${selected.title}`);
              setAskQuery('');
            }}
          >
            {askAnswer && <div className="ar-answer" role="status">{askAnswer}</div>}
            <div className="ar-ask-label">✦ Ask AI <span>Powered by AI</span></div>
            <input
              value={askQuery}
              onChange={event => setAskQuery(event.target.value)}
              placeholder="Ask a question"
              aria-label="Ask a question"
            />
            <button type="submit" disabled={!askQuery.trim()} aria-label="Send question">↑</button>
          </form>
        </main>
      </div>
    </div>
  );
}
