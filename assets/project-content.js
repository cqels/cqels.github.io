// Readable content layer for the existing, precompiled React site.
// Sources checked 2026-09-12: upstream READMEs, getting-started guides and AAAI paper.
// Java content rechecked 2027-01-01 against CQELS4J v2.0.0-alpha.24 and its master branch. Rust stays on its own pin.
// P2P content written 2027-01-01 from cqels-p2p v2.0.0-alpha.24 and its main branch.
export const javaRelease = '2.0.0-alpha.24';
export const rustRelease = '2.0.0-alpha.20';
// The plugin and the Java MCP server must have the same version: the P2P page uses this pin for both.
export const p2pRelease = '2.0.0-alpha.24';
const java = 'https://github.com/cqels/CQELS4J';
const rust = 'https://github.com/cqels/CQELS-RS';
const p2p = 'https://github.com/cqels/cqels-p2p';
const ssr = 'https://github.com/cqels/ssr-aaai21';
const paper = 'https://ojs.aaai.org/index.php/AAAI/article/view/16633';
const image = 'ghcr.io/cqels/ssr@sha256:a953fe7d3edfc443a94543ee68f805714c7f3d9cf5619c8dc5fb4c3263f092d7';

export function createProjectContent(React, Layout, Link, CodeBlock) {
  const h = React.createElement;
  const p = (...text) => h('p', null, ...text);
  const link = (label, href) => h(href.startsWith('/') ? Link : 'a', {href}, label);
  const links = entries => h('div', {className: 'cq-links'}, ...entries.map(([label, href]) => h('span', {key: href}, link(label, href))));
  const code = (language, value) => h(CodeBlock, {language, code: value});
  const section = (id, title, ...children) => h('section', {id, className: 'cq-section'}, h('h2', null, title), ...children);
  const note = text => h('aside', {className: 'cq-note'}, text);
  const source = (label, href, checked = '12 September 2026') => h('p', {className: 'cq-source'}, 'Checked ' + checked + ' · ', link(label, href));
  const cards = () => h('div', {className: 'cq-project-grid'},
    ...[
      ['java', 'JAVA / JVM', 'CQELS4J', 'Embed continuous queries in Java applications. Start with Maven, fleet telemetry examples, and optional reasoning, validation and spatial modules.', '/docs/getting-started', 'Java guide', 'JDK 17+ · Maven 3.8+'],
      ['rust', 'RUST', 'CQELS-RS', 'Build on published Rust crates or run the standalone MCP server. Explore stream windows, event patterns, graph queries and RETE reasoning.', '/docs/rust', 'Rust guide', 'Rust 1.85+ · Cargo'],
      ['p2p', 'PLUGIN FOR JAVA', 'CQELS P2P', 'Connect CQELS nodes directly to each other. Follow another node’s stream, or ask it a SPARQL query, also from behind NAT.', '/docs/p2p', 'P2P guide', 'Java 17+ · Java MCP server'],
      ['ssr', 'DOWNSTREAM RESEARCH', 'SSR-AAAI21', 'Explore neural-symbolic stream fusion through a fixed-input, containerized paper demo with pinned inputs and verifiable output.', '/docs/ssr-aaai21', 'Research demo guide', 'Linux amd64 · Docker']
    ].map(([id, tag, title, desc, href, label, meta]) => h('article', {key: id, className: 'cq-project-card cq-' + id},
      h('span', {className: 'cq-eyebrow'}, tag), h('h3', null, title), p(desc), h('span', {className: 'cq-meta'}, meta), link(label + ' →', href))));
  function ProjectCards() {
    return h('section', {className: 'cq-content cq-overview'}, h('span', {className: 'cq-eyebrow'}, 'THE CQELS ECOSYSTEM'), h('h2', null, 'Two implementations. A wider research ecosystem.'), p('Choose an implementation for your application, connect several nodes, or explore how stream reasoning supports downstream research.'), cards());
  }
  const page = (tag, title, intro, toc, ...children) => h(Layout, null,
    h('div', {className: 'cq-content cq-page'}, h('header', {className: 'cq-page-heading'}, h('span', {className: 'cq-eyebrow'}, tag), h('h1', null, title), p(intro)),
      h('nav', {className: 'cq-guide-nav', 'aria-label': 'Project guides'}, links([['All docs', '/docs'], ['Java', '/docs/getting-started'], ['Rust', '/docs/rust'], ['P2P', '/docs/p2p'], ['SSR demo', '/docs/ssr-aaai21']])),
      h('div', {className: 'cq-reading-layout'}, h('article', null, ...children), h('nav', {className: 'cq-toc', 'aria-label': 'On this page'}, h('strong', null, 'On this page'), ...toc.map(([id, text]) => h('a', {href: '#' + id, key: id}, text))))));
  function Docs() {
    return page('DOCUMENTATION', 'Find your starting point', 'CQELS brings continuous querying and reasoning to RDF and graph streams through Java and Rust distributions.', [['implementations', 'Choose a project'], ['concepts', 'Shared concepts'], ['reference', 'Reference library']],
      section('implementations', 'Choose a project', cards()),
      section('concepts', 'A shared stream-processing vocabulary',
        p('Streams carry incoming statements; windows select the statements to evaluate. Continuous queries produce results as data arrives. Stream–static joins enrich observations with background knowledge, while event patterns describe sequences across time.'),
        note('Java and Rust share concepts, not a guarantee of API or feature parity. Use the specification and examples for your chosen implementation. Both current distributions are alpha releases.')),
      section('reference', 'Reference library', links([['Java CQELS-QL reference', '/docs/cqels-ql'], ['Java examples', '/docs/examples'], ['Java architecture', '/docs/architecture'], ['P2P settings', p2p + '/blob/main/docs/CONFIGURATION.md'], ['Rust language specification', rust + '/blob/main/CQELS-QL_SPEC.md'], ['Rust API & examples guide', '/docs/rust#navigation'], ['Research & publications', '/research']])));
  }
  function Java() {
    return page('JAVA / JVM', 'Getting started with CQELS4J', 'Add continuous RDF queries to a Java application, then extend it with reasoning, validation or spatial operators.', [['setup', 'Install'], ['examples', 'Run an example'], ['modules', 'Explore modules'], ['serve', 'Serve and connect'], ['limitations', 'Alpha limitations']],
      section('setup', '1. Add the engine', p('Use JDK 17+, Maven 3.8+ and Git 2.30+. The public Maven repository needs no account, token or settings.xml changes. Pin a fixed version: a version range would pick up the next alpha unreviewed, and alphas change behavior.'),
        code('xml', `<repositories>
  <repository>
    <id>cqels</id>
    <url>https://raw.githubusercontent.com/cqels/maven/main/releases</url>
  </repository>
</repositories>
<dependencies>
  <dependency>
    <groupId>org.cqels</groupId>
    <artifactId>cqels-engine</artifactId>
    <version>${javaRelease}</version>
  </dependency>
</dependencies>`)),
      section('examples', '2. Run your first continuous query', code('bash', 'git clone https://github.com/cqels/CQELS4J.git\ncd CQELS4J/playground\nmvn -q compile exec:java -Dexec.mainClass=org.cqels.playground.basics.HelloCqels'), p('HelloCqels creates an in-memory stream and reports battery readings below 20%. The bundled data triggers alerts for 18.5% and 12.0%. No database or external service is required.'), links([['Browse Java examples', '/docs/examples'], ['First query walkthrough', java + '/blob/master/GETTING_STARTED.md#5-your-first-query-explained']])),
      section('modules', '3. Navigate the Java distribution', p('cqels-engine is the entry point. Optional modules include cqels-reasoning-rete (RDFS/OWL), cqels-shacl (validation), cqels-geo (GeoSPARQL), cqels-asp (Answer-Set Programming), cqels-storage-* (persistence), and cqels-functions-ext (extension functions). Keep modules on the same version.'),
        links([['Architecture', '/docs/architecture'], ['Query specification', java + '/blob/master/CQELS-QL_SPEC.md'], ['CDSP mapping', java + '/blob/master/CDSP_MAPPING.md'], ['Release ' + javaRelease, java + '/releases/tag/v' + javaRelease], ['Supply-chain verification', java + '/blob/master/SUPPLY_CHAIN.md']])),
      section('serve', '4. Serve and connect the engine', h('ul', null,
        h('li', null, h('strong', null, 'MCP server: '), 'gives AI agents memory, continuous queries and reasoning. The runnable version in the repository comes with the EV-fleet world already loaded.'),
        h('li', null, h('strong', null, 'SPARQL endpoint: '), 'answers one-shot SPARQL 1.1 Protocol queries over the background graph. It starts on loopback and read-only.'),
        h('li', null, h('strong', null, 'CQELS P2P: '), 'a separate plugin that connects several servers: one follows another’s stream or asks it a query.')),
        links([['MCP server', java + '/tree/master/mcp-server'], ['Tutorial: just ask Claude', java + '/blob/master/mcp-server/VIBE_TUTORIAL.md'], ['Tutorial: exact calls and results', java + '/blob/master/mcp-server/TUTORIAL.md'], ['SPARQL endpoint', java + '/tree/master/sparql-endpoint'], ['P2P guide', '/docs/p2p']])),
      section('limitations', 'Know the alpha boundaries', p('In this release, reasoning rules do not read the background graph: push ontology statements onto the stream at startup. = and != ignore a language tag, GROUP BY merges keys that differ only in their tag, and MIN, MAX and ORDER BY compare durations as text. A triple in FILTER NOT EXISTS or OPTIONAL whose subject is not yet bound never matches. Property paths run only inside the STREAM block of a single-stream query. MINUS is rejected with a hint to use FILTER NOT EXISTS; named windows are not yet executed. A static read that fails ends the query with an error in its listener: unregister the query, then register it again.'), links([['Current limitations and workarounds', java + '/blob/master/GETTING_STARTED.md#6-known-limitations-on-this-release']])), source('CQELS4J getting-started guide', java + '/blob/master/GETTING_STARTED.md', '1 January 2027'));
  }
  function P2P() {
    return page('JAVA / PEER-TO-PEER', 'Connect nodes with CQELS P2P', 'A plugin for the Java MCP server that connects CQELS nodes directly to each other. It is an alpha, and off until you enable it.', [['features', 'What it does'], ['install', 'Install'], ['try', 'Try it'], ['run', 'Run your own node'], ['use-cases', 'Use cases'], ['security', 'Before you open a port'], ['limits', 'Known limits']],
      section('features', 'What it does', h('ul', null,
        h('li', null, h('strong', null, 'Live views: '), 'one node shares an RDF stream. Another subscribes, first gets the current records, then every change, and can run continuous queries over them.'),
        h('li', null, h('strong', null, 'Peer queries: '), 'one node asks another a SPARQL query. The answering node decides who may ask and which graphs they may read.'),
        h('li', null, h('strong', null, 'Relay hub: '), 'nodes behind NAT or a firewall reach each other through one node with a public port. Traffic between the two is encrypted end to end: the hub sees who talks to whom, when and how much, but not the content.'))),
      section('install', '1. Install', p('You need a Java 17+ runtime and two downloads of the same version. Put both files in a new directory.'),
        links([['Server: cqels-mcp-' + p2pRelease + '-shaded.jar', java + '/releases/tag/v' + p2pRelease], ['Plugin: cqels-p2p-' + p2pRelease + '-plugin.zip', p2p + '/releases/tag/v' + p2pRelease]]),
        p('To check the plugin first, get SHA256SUMS from its release page too and run shasum -a 256 -c SHA256SUMS. The plugin release is not signed. Then run these commands in the directory:'),
        code('bash', `mkdir cqels
cp cqels-mcp-${p2pRelease}-shaded.jar cqels/cqels-mcp.jar
unzip cqels-p2p-${p2pRelease}-plugin.zip
cp -R cqels-p2p-${p2pRelease}/lib cqels/lib`), note('The plugin is not in the CQELS Maven repository. To embed it in a Java program, build it from source as the depot-fleet example does.')),
      section('try', '2. Try a hub and two nodes', p('The example runs three servers on your machine. Node A shares a stream, and node B follows it through the hub and asks A a query. It needs Git, Bash, Java and curl.'),
        code('bash', `git clone --branch v${p2pRelease} ${p2p}.git
CQELS_HOME=$PWD/cqels cqels-p2p/examples/two-nodes/start-local.sh`), p('When it prints “Running”, run the check in a second terminal, in the same directory. Each step that works prints a line that starts with “ok:”.'),
        code('bash', 'cqels-p2p/examples/two-nodes/try.sh'), links([['How the example works, and a Docker Compose version', p2p + '/blob/main/examples/two-nodes/README.md']])),
      section('run', '3. Run your own node', p('Set ', h('code', null, 'CQELS_P2P_ENABLED=true'), ' and start the server with the class path and options shown in the README. ', h('code', null, 'java -jar'), ' does not load the plugin. The server then offers the tool ', h('code', null, 'p2p_status'), ', and ', h('code', null, 'p2p_query'), ' once you name a peer.'),
        links([['Start command', p2p + '#run-a-node'], ['Settings', p2p + '/blob/main/docs/CONFIGURATION.md'], ['Deploy a relay hub', p2p + '/blob/main/docs/P2P_RELAY_DEPLOYMENT.md']])),
      section('use-cases', '4. Explore the use cases', p('The examples tell one story: a fleet operator with electric-vehicle depots behind NAT. They are newer than the release, so run git checkout main in your clone first.'), h('ul', null,
        h('li', null, h('strong', null, 'Cross-depot live analytics: '), 'one depot runs a windowed aggregate, a join with its own stream and an event pattern over another depot’s charger stream.'),
        h('li', null, h('strong', null, 'Federated fleet query: '), 'the head office asks one SPARQL query over its own graph, two depots and an HTTP SPARQL endpoint.'),
        h('li', null, h('strong', null, 'AI agents sharing memory: '), 'two agents have a CQELS memory server each. One follows the other’s event stream and reads the part of its memory the other allows.')),
        p('The first two embed the engine and the plugin in Java programs, without the MCP server, and need a JDK 17+ and Maven 3.8+. The third uses the directory from step 1.'),
        links([['Live analytics', p2p + '/blob/main/examples/depot-fleet/README.md#use-case-1-cross-depot-live-analytics-runsh-live'], ['Federated query', p2p + '/blob/main/examples/depot-fleet/README.md#use-case-2-federated-fleet-query-runsh-federated'], ['Agents sharing memory', p2p + '/blob/main/examples/agents/README.md']])),
      section('security', 'Before you open a port', h('ul', null,
        h('li', null, 'Set ', h('code', null, 'CQELS_P2P_RELAY_ALLOW'), ' on a hub. Without it, the hub serves any peer that can reach it.'),
        h('li', null, 'The MCP HTTP endpoint listens on loopback by default. Before you open it, set the server’s bearer token and put TLS in front of it.'),
        h('li', null, 'Shared streams are open to every peer that can reach the node, unless an access policy is active on the server.'),
        h('li', null, 'Peer queries are refused unless you list the asking peer, and read only the graphs you list.'),
        h('li', null, 'Keep the key file private: whoever has it can pose as the node.'),
        h('li', null, 'Treat answers from peers as untrusted input, for an AI agent as well.')),
        links([['Security notes', p2p + '/blob/main/SECURITY.md']])),
      section('limits', 'Known limits', h('ul', null,
        ...['All traffic between nodes behind NAT goes through the hub. There is no hole punching.', 'A shared stream is not stored. After the sharing node restarts, subscribers start again from an empty snapshot.', 'A hub can close the relayed connection of a receiver that reads slowly but steadily.', 'Use the same version on the hub and on every node. Relays of go-libp2p and rust-libp2p do not work with it.'].map(text => h('li', {key: text}, text))),
        links([['All limits', p2p + '/blob/main/docs/P2P_RELAY_DEPLOYMENT.md#6-limits'], ['Compatibility', p2p + '/blob/main/COMPATIBILITY.md'], ['Changelog', p2p + '/blob/main/CHANGELOG.md']])), source('CQELS P2P README', p2p, '1 January 2027'));
  }
  function Rust() {
    return page('RUST / ' + rustRelease, 'Getting started with CQELS-RS', 'The Rust distribution of the CQELS continuous query engine for RDF and graph streams.', [['install', 'Install crates'], ['examples', 'Run examples'], ['capabilities', 'Capabilities'], ['navigation', 'Crates & documentation'], ['mcp', 'MCP & releases']],
      section('install', '1. Choose crates or a server', p('For application development, use Rust 1.85+ and Cargo. For a standalone MCP server, download a platform-specific binary from the release page; a source build is not required.'), note('The public CQELS-RS repository is an artifact proxy: it provides documentation, examples, release metadata and verification guidance. It does not contain the engine workspace or implementation source.'),
        code('toml', `[dependencies]
cqels-model = "=${rustRelease}"
cqels-core = "=${rustRelease}"
cqels-engine = "=${rustRelease}"
cqels-reasoning = "=${rustRelease}"
tokio = { version = "1", features = ["full"] }
futures = "0.3"`), p('Keep all CQELS crates on the same release. The exact-version pins above make that selection explicit.')),
      section('examples', '2. Run the public examples', code('bash', 'git clone https://github.com/cqels/CQELS-RS.git\ncd CQELS-RS\ncargo run --manifest-path examples/Cargo.toml --bin query-language\ncargo run --manifest-path examples/Cargo.toml --bin windowing\ncargo run --manifest-path examples/Cargo.toml --bin cep\ncargo run --manifest-path examples/Cargo.toml --bin reasoning'),
        p('query-language covers parsing; windowing covers timestamped RDF; cep demonstrates sequence syntax and query registration; reasoning demonstrates RDFS subclass/type entailment. These examples consume published crates.'), links([['Example source & instructions', rust + '/tree/main/examples'], ['Full getting-started guide', rust + '/blob/main/GETTING_STARTED.md']])),
      section('capabilities', '3. Explore stream processing and reasoning', h('ul', null,
        ...['CQELS-QL: time, count, session, sliding and directional windows, aggregation and stream–static joins.', 'CypherQL: continuous property-graph matching over RDF streams.', 'Complex event processing: SEQ patterns, quantifiers, negation, contiguity and time constraints.', 'Reasoning and validation: RETE-based RDFS/OWL profiles, SHACL validation, repair candidates and ASP integration.', 'Runtime extensions: GeoSPARQL with R-tree indexing and journal/checkpoint backends using sled or LMDB.'].map(text => h('li', {key: text}, text))),
        note('Consult the Rust specification for supported syntax and behavior. For example, Rust documents MINUS support while the current Java release rejects it. Do not assume a query or API transfers unchanged.')),
      section('navigation', '4. Navigate the crate APIs', h('div', {className: 'cq-api-list'}, ...[
        ['cqels-model', 'RDF terms, statements, values and bindings'], ['cqels-core', 'Parser, windows, operators and execution primitives'], ['cqels-engine', 'Runtime, stream lifecycle and CEP'], ['cqels-reasoning', 'RETE and reasoning profiles']
      ].map(([name, desc]) => h('div', {key: name}, h('code', null, name), p(desc)))),
        note('The docs.rs API links listed upstream returned 404 when checked on 12 September 2026. Use the public example source and getting-started guide below while hosted API documentation is unavailable.'),
        links([['Example source', rust + '/tree/main/examples/src'], ['Upstream API guidance', rust + '/blob/main/GETTING_STARTED.md#rust-libraries'], ['CQELS-QL specification', rust + '/blob/main/CQELS-QL_SPEC.md'], ['Distribution README', rust]])),
      section('mcp', '5. Run CQELS through MCP', p('Download the cqels-mcp archive for your platform, verify its adjacent SHA256 checksum and follow SUPPLY_CHAIN.md before extracting and running the binary. Standard input/output is the default transport; Streamable HTTP is opt-in via CQELS_MCP_TRANSPORT=http. See the server guide for configuration.'), links([['Release ' + rustRelease, rust + '/releases/tag/v' + rustRelease], ['MCP server guide', rust + '/blob/main/mcp-server/README.md'], ['Verify artifacts', rust + '/blob/main/SUPPLY_CHAIN.md']])), source('CQELS-RS README', rust));
  }
  function ResearchFeature() {
    return h('section', {className: 'cq-content cq-research-feature'}, h('span', {className: 'cq-eyebrow'}, 'DOWNSTREAM / AAAI 2021'), h('h2', null, 'Neural-symbolic stream fusion'), p('SSR connects stream reasoning with neural-symbolic research. The AAAI 2021 paper describes fusion pipelines expressed through logic rules with learnable weights; the public SSR-AAAI21 repository provides a fixed-input demonstration artifact.'), links([['Explore the SSR demo', '/docs/ssr-aaai21'], ['Read the paper', paper], ['Browse the artifact', ssr]]));
  }
  function SSR() {
    return page('DOWNSTREAM RESEARCH / AAAI 2021', 'SSR: from paper to reproducible demo', 'A fixed-input demonstration for “A Scalable Reasoning and Learning Approach for Neural-Symbolic Stream Fusion”.', [['paper', 'Research context'], ['run', 'Run the demo'], ['api', 'Explore the API'], ['verify', 'Verify results'], ['artifacts', 'Artifact navigation']],
      section('paper', 'Research context', p('Danh Le-Phuoc, Thomas Eiter and Anh Le-Tuan · AAAI 2021 · Volume 35(6), pages 4996–5005.'), p('The paper studies how logic rules with learnable probabilistic weights can describe neural-network-based stream fusion. It combines incremental reasoning with weight learning, evaluated on multi-object tracking for autonomous driving and traffic monitoring.'), links([['Paper & citation', paper], ['DOI', 'https://doi.org/10.1609/aaai.v35i6.16633']]), note('Distinguish the research system from this distribution: the public demo runs one bundled synthetic scenario. It is not an arbitrary-input solver, a model-training service, or a reproduction of every experiment in the paper.')),
      section('run', '1. Run the pinned container', p('Supported platform: Linux amd64 with Docker. Run locally with the read-only filesystem and resource restrictions used by the upstream guide. The service binds only to localhost.'), code('bash', `docker pull ${image}
docker run --rm --read-only \\
  --tmpfs /tmp:rw,noexec,nosuid,nodev,size=16m \\
  --cap-drop ALL --security-opt no-new-privileges \\
  --pids-limit 128 --memory 1g --cpus 2 \\
  --publish 127.0.0.1:8080:8080 \\
  ${image}`)),
      section('api', '2. Run the fixed scenario', p('In a second terminal, check the service, list the available scenario and run it. No request body is required.'), code('bash', 'curl --fail http://127.0.0.1:8080/healthz\ncurl --fail http://127.0.0.1:8080/v1/scenarios\ncurl --fail --request POST \\\n  http://127.0.0.1:8080/v1/scenarios/paper-synthetic-v1/run'), note('The API does not accept custom rules, frames, files, paths, URLs, manifests, weights or solver options. Configuration, weights and synthetic stream data are fixed inputs.')),
      section('verify', '3. Verify the result and provenance', p('Compare the SHA256 of the exact raw response body with fixed_response_sha256 in release.json. Do not pretty-print the JSON before hashing.'), code('bash', 'curl --fail --silent --show-error --request POST \\\n  http://127.0.0.1:8080/v1/scenarios/paper-synthetic-v1/run | sha256sum'), p('locked-inputs.sha256 pins the bundled inputs. SHA256SUMS, SLSA v1 provenance and the detached Sigstore bundle support release inspection; follow the repository’s verification instructions. The image digest identifies the exact artifact.'), links([['Release metadata', ssr + '/blob/main/release.json'], ['Verification instructions', ssr], ['SLSA provenance', ssr + '/blob/main/provenance.json']])),
      section('artifacts', '4. Navigate the research artifact', links([['Configuration', ssr + '/blob/main/config.json'], ['Fixed weights', ssr + '/blob/main/weights.json'], ['Synthetic stream', ssr + '/blob/main/synthetic-stream.jsonl'], ['Input checksums', ssr + '/blob/main/locked-inputs.sha256'], ['Third-party notices', ssr + '/blob/main/THIRD_PARTY_NOTICES.txt'], ['clasp-rs binary notice', ssr + '/blob/main/CLASP_RS_BINARY_NOTICE.txt']]), p('SSR and CQELS-RS license notices are included. The compiled private clasp-rs dependency has a separate binary notice; its implementation source is not provided. This artifact should not be described as a fully source-rebuildable, uniformly MIT-licensed stack.')), source('SSR-AAAI21 README', ssr));
  }
  function Ecosystem() {
    return page('PROJECT DIRECTORY', 'One ecosystem, multiple entry points', 'Explore the current Java and Rust distributions, the peer-to-peer plugin, downstream research artifacts, and the projects surrounding CQELS.', [['projects', 'Current projects'], ['relationships', 'How they fit together'], ['related', 'Related repositories']],
      section('projects', 'Implementations, plugin & downstream research', cards()),
      section('relationships', 'How the projects fit together', p('CQELS4J and CQELS-RS are separate language distributions of the CQELS stream-processing framework. CQELS P2P is a plugin for the Java MCP server; it does not run with CQELS-RS. SSR-AAAI21 is a downstream neural-symbolic research artifact, not another CQELS language binding. Its notices include CQELS-RS and a separately governed clasp-rs binary.'),
        h('div', {className: 'cq-compare-wrap'}, h('table', {className: 'cq-compare'}, h('thead', null, h('tr', null, ...['Project', 'Start with', 'Public repository contents'].map(v => h('th', {key: v, scope: 'col'}, v)))), h('tbody', null,
          ...[['CQELS4J', 'Maven / Java examples', 'Guides, examples and release artifacts'], ['CQELS-RS', 'Cargo / MCP binary', 'Documentation, crate examples and artifact verification; no engine workspace'], ['CQELS P2P', 'Plugin zip + Java MCP server', 'Plugin source, guides, examples and releases'], ['SSR-AAAI21', 'Pinned Docker image', 'Fixed inputs, release metadata, provenance and license notices']].map(row => h('tr', {key: row[0]}, ...row.map(v => h('td', {key: v}, v))))))),
        links([['CQELS4J repository', java], ['CQELS-RS repository', rust], ['CQELS P2P repository', p2p], ['SSR-AAAI21 repository', ssr]])),
      section('related', 'Related repositories', p('Follow the individual repository documentation for status, licensing and setup; these are not interchangeable install targets.'), links([['Legacy CQELS 1.x', 'https://github.com/cqels/CQELS-1.x'], ['Linked Stream Benchmark', 'https://github.com/cqels/LSBench'], ['Stream benchmarks', 'https://github.com/cqels/benchmark'], ['Vision', 'https://github.com/cqels/vision'], ['Fed4Edge', 'https://github.com/cqels/Fed4Edge'], ['SSR components', 'https://github.com/cqels/SSR'], ['All organization repositories', 'https://github.com/cqels']])), source('Current Java and Rust release pages', rust + '/releases'), source('CQELS P2P release page', p2p + '/releases', '1 January 2027'));
  }
  return {ProjectCards, Docs, Java, Rust, P2P, SSR, ResearchFeature, Ecosystem};
}
