import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createProjectContent, javaRelease, rustRelease, p2pRelease} from '../assets/project-content.js';
import {routes} from './generate-pages.mjs';

// Exercise every content component without adding a production dependency.
const React = {createElement(type, props, ...children) {
  props = {...props, children};
  return typeof type === 'function' ? type(props) : {type, props};
}};
const Layout = ({children}) => React.createElement('main', {}, ...children);
const Link = ({children, ...props}) => React.createElement('a', props, ...children);
const CodeBlock = ({code}) => React.createElement('pre', {}, code);
const content = createProjectContent(React, Layout, Link, CodeBlock);
function nodes(tree) {
  if (typeof tree !== 'object' || !tree) return [];
  return [tree, ...(tree.props.children || []).flat(Infinity).flatMap(nodes)];
}

test('all new pages render, use valid internal routes and working section anchors', () => {
  for (const [name, Component] of Object.entries(content)) {
    const rendered = nodes(Component());
    assert(rendered.length > 5, name + ' has content');
    const ids = rendered.filter(n => n.props.id).map(n => n.props.id);
    assert.equal(new Set(ids).size, ids.length, name + ': unique section IDs');
    for (const {props} of rendered.filter(n => n.type === 'a')) {
      if (props.href.startsWith('/')) assert(routes[props.href.split('#')[0]], 'Unknown internal route: ' + props.href);
      if (props.href.startsWith('#')) assert(ids.includes(props.href.slice(1)), 'Missing anchor: ' + props.href);
      assert(!props.href.endsWith(','), 'Malformed upstream link');
    }
  }
});
test('every route has a static entry point, canonical URL, assets and router registration', () => {
  const bundle = readFileSync('assets/index-ecosystem-20260912.js', 'utf8');
  for (const route of Object.keys(routes)) {
    const html = readFileSync(route === '/' ? 'index.html' : '.' + route + '/index.html', 'utf8');
    assert(html.includes(`href="https://cqels.github.io${route}"`), route + ': canonical');
    assert(bundle.includes(`c.jsx(Sn,{path:"${route}",component:`), route + ': router');
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) assert(existsSync('.' + asset), asset);
  }
  for (const [, path] of bundle.matchAll(/(?:path|href):["`](\/[^"`#]*)/g)) assert(routes[path], 'bundle names an unknown route: ' + path);
  assert(!bundle.includes('2.0.0-alpha.16'));
  assert(!bundle.includes('configure GitHub Packages authentication'));
  assert(bundle.includes(`Java ${javaRelease} · Rust ${rustRelease}`), 'hero badge names both releases');
  assert(bundle.includes(`CQELS4J ${javaRelease}`), 'query-language limitations name the Java release');
});
test('the P2P page names one version for the plugin and the server it needs', () => {
  const text = JSON.stringify(content.P2P());
  for (const file of [`cqels-mcp-${p2pRelease}-shaded.jar`, `cqels-p2p-${p2pRelease}-plugin.zip`]) assert(text.includes(file), file);
  assert.deepEqual([...new Set(text.match(/2\.0\.0-alpha\.\d+/g))], [p2pRelease]);
});
test('JavaScript entry points pass syntax validation', () => {
  for (const file of ['assets/index-ecosystem-20260912.js', 'assets/project-content.js', 'scripts/generate-pages.mjs']) execFileSync(process.execPath, ['--check', file]);
});
