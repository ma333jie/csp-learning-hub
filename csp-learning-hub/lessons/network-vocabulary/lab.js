(() => {
  'use strict';
  const journey = [
  {
    "title": "Enter a URL",
    "label": "Web address \u00b7 Client",
    "icon": "01",
    "headline": "The browser identifies the resource you want.",
    "body": "Enter https://learn.example.org/lesson. This URL includes a scheme, a domain and a path. The browser acts as a client, preparing to request a resource from a server.",
    "note": "learn.example.org is the domain; /lesson is the resource path. A URL and an IP address are different things.",
    "visual": "<div class=\"nl-address\"><span>https://</span><strong>learn.example.org</strong><span>/lesson</span></div><div class=\"nl-caption\">Scheme / Domain / Path</div>"
  },
  {
    "title": "Look up an IP address",
    "label": "DNS \u00b7 IP address",
    "icon": "02",
    "headline": "Match a memorable name to an address.",
    "body": "Assuming no usable cached record, the Domain Name System (DNS) helps look up IP address records for the domain. IP addresses identify network interfaces. A domain may have several addresses.",
    "note": "DNS looks up the domain, rather than the entire URL. It does not deliver the page content. The diagram uses a documentation address.",
    "visual": "<div class=\"nl-mini-flow\"><span>learn.example.org</span><b>DNS \u2192</b><span>203.0.113.8</span></div>"
  },
  {
    "title": "Secure the connection",
    "label": "Client \u00b7 Server \u00b7 CA \u00b7 Encryption",
    "icon": "03",
    "headline": "Verify the endpoint and protect content.",
    "body": "For an HTTP/1.1 or HTTP/2 connection over HTTPS, first establish TCP, then perform a TLS handshake. The client verifies the server certificate and trust chain. A certificate authority signs certificates binding names to public keys. Encryption protects content in transit.",
    "note": "A valid certificate does not guarantee trustworthy website content or reliable products. Some metadata, including timing, addresses and traffic size, may remain observable.",
    "visual": "<div class=\"nl-mini-flow\"><span>Client \ud83d\udd12</span><b>Encrypted data \u21c4</b><span>\ud83d\udd12 Server</span></div>"
  },
  {
    "title": "Packetize and route",
    "label": "Packet \u00b7 IP \u00b7 Router \u00b7 Packet routing",
    "icon": "04",
    "headline": "Split the message and forward it hop by hop.",
    "body": "Protocols define shared communication rules. Data is encapsulated into packets. Internet Protocol provides addressing and best-effort delivery. A router uses routing information to choose a next hop; different packets can follow different routes.",
    "note": "IP alone does not guarantee arrival, order or freedom from duplication. A router does not need a complete route for every packet in advance. Open standards support compatible implementations.",
    "visual": "<div class=\"nl-mini-flow\"><span>1 \u00b7 2 \u00b7 3 \u00b7 4</span><b>\u2192 Router \u2192</b><span>Another network</span></div>"
  },
  {
    "title": "Receive and reassemble",
    "label": "TCP \u00b7 UDP \u00b7 Reassemble",
    "icon": "05",
    "headline": "Choose transport to fit the application.",
    "body": "TCP uses sequence information, acknowledgments and retransmission to provide a reliable, ordered byte stream while the connection remains usable. UDP sends independent datagrams without itself guaranteeing delivery or ordering. Applications may add their own recovery mechanisms.",
    "note": "Persistent network failure can still cause TCP to fail. HTTP/3 uses QUIC over UDP and can provide reliable transfer; UDP does not imply that every application ignores loss.",
    "visual": "<div class=\"nl-mini-flow\"><span>Arrival: 3 \u00b7 1 \u00b7 2 \u00b7 4</span><b>Reassemble \u2192</b><span>1 \u00b7 2 \u00b7 3 \u00b7 4</span></div>"
  },
  {
    "title": "Display the page",
    "label": "WWW \u00b7 Internet",
    "icon": "06",
    "headline": "The Web is one service over the Internet.",
    "body": "The browser displays the received resources. The World Wide Web is a system of linked pages and files accessed over the Internet, a global network of interconnected networks. A classroom network can form one small part of this larger system.",
    "note": "The Internet is the infrastructure; the Web is one of its services. Email, games and other applications also use the Internet.",
    "visual": "<div class=\"nl-nested\"><span>Internet \u00b7 Interconnected networks</span><div><b>Web</b><b>Email</b><b>Other applications</b></div></div>"
  }
];
  const btn = (action, text, attrs = '', primary = false) => `<button type="button" class="nl-button${primary ? ' nl-primary' : ''}" data-nl-action="${action}" ${attrs}>${text}</button>`;
  const httpLesson = `<aside class="nl-http-lesson" aria-labelledby="nl-http-title">
    <div class="nl-http-heading"><p class="nl-eyebrow">HTTP · HYPERTEXT TRANSFER PROTOCOL</p><h3 id="nl-http-title">What does HTTP do?</h3><p><strong>HTTP defines application messages</strong> used by clients and servers to request resources and return responses. It specifies the meaning and format of these messages.</p></div>
    <p class="nl-caption">Simplified HTTP/1.1 example; headers and other details are omitted.</p>
    <div class="nl-http-exchange"><div class="nl-http-message"><span>Client · Browser request</span><code>GET /lesson HTTP/1.1</code><p>Request the resource at <b>/lesson</b>.</p></div><span class="nl-http-arrow" aria-hidden="true">⇄</span><div class="nl-http-message"><span>Server · Response</span><code>HTTP/1.1 200 OK</code><p><b>200 OK</b> indicates success. In this example, the response body contains HTML.</p><code class="nl-http-body">&lt;html&gt;…Course content…&lt;/html&gt;</code></div></div>
    <div class="nl-http-roles"><div><strong>DNS</strong><span>Which address records match this domain?</span></div><div><strong>IP</strong><span>How is this packet addressed and forwarded?</span></div><div><strong>HTTP</strong><span>Which resource is requested, and what is the response?</span></div></div>
    <p class="nl-http-security"><strong>HTTPS protects HTTP traffic using TLS.</strong> It protects content in transit, rather than all metadata. A valid certificate does not guarantee that a website is truthful or harmless.</p>
    <p class="nl-small">HTTP/1.1 and HTTP/2 commonly use TCP. HTTP/3 uses QUIC over UDP. HTTP defines application messages; lower-level protocols provide transport.</p>
  </aside>`;
  function render(container) {
    const state = { step: 0, upper: true, lower: true, sent: false, bandwidth: 20, latency: 100, transport: 'tcp', stage: 0 };
    container.innerHTML = `<div class="netlab-shell">
      <div class="nl-breadcrumb"><button type="button" data-action="home">← Back to vocabulary home</button><span>Network concept lab</span></div>
      <header class="nl-intro"><p class="nl-eyebrow">THE NETWORK, CONNECTED</p><h1>Connect every word to a working network.</h1><p>Start with a web request, then change a network. Observe packet routes, timing and the effects of link failures.</p></header>
      <section class="nl-section" aria-labelledby="nl-journey-title"><div class="nl-section-heading"><span class="nl-section-number">01</span><div><h2 id="nl-journey-title">What happens when you open a web page?</h2><p>Use six steps to connect the concepts.</p></div></div><p class="nl-small">These steps group concepts rather than independent time phases. A DNS query, a TCP connection and a  TLS handshake also use packets and  IP routing.</p><div id="nl-journey-tabs" class="nl-steps" aria-label="Web request steps"></div><div id="nl-journey-card" class="nl-story-card" aria-live="polite"></div>${httpLesson}</section>
      <section class="nl-section" aria-labelledby="nl-route-title"><div class="nl-section-heading"><span class="nl-section-number">02</span><div><h2 id="nl-route-title">Can data arrive after a link fails?</h2><p>Disable one link and send a packet. Then try disabling both.</p></div></div><div class="nl-two-columns"><div class="nl-network-panel"><div id="nl-network-map"></div><div class="nl-controls"><button type="button" class="nl-button" data-nl-action="upper" aria-pressed="false">Disable upper link</button><button type="button" class="nl-button" data-nl-action="lower" aria-pressed="false">Disable lower link</button>${btn('send', 'Send packet →', '', true)}</div><div id="nl-route-status" class="nl-feedback" role="status"></div></div><aside class="nl-concepts"><div><b>Redundancy</b><p>This model has two possible routes. An alternative route can help provide fault tolerance.</p></div><div><b>Fault tolerance</b><p>The ability to continue providing service despite some component failures.</p></div><div><b>Reroute</b><p>Once routing information is updated, a packet can use another next hop that still reaches its destination.</p></div><p class="nl-small">Simplified model: routing updates immediately here. Real networks need failure detection and information propagation. Shared nodes can still fail and interrupt both routes.</p></aside></div></section>
      <section class="nl-section" aria-labelledby="nl-speed-title"><div class="nl-section-heading"><span class="nl-section-number">03</span><div><h2 id="nl-speed-title">Does more bandwidth always mean a faster response?</h2><p>Send the same  8 MB file while changing capacity and delay independently.</p></div></div><div class="nl-speed-grid"><div class="nl-sliders"><label for="nl-bandwidth"><span>Bandwidth</span><strong id="nl-bandwidth-label"></strong></label><input id="nl-bandwidth" type="range" min="1" max="100" step="1" value="20"><div class="nl-range-ends"><span>1 Mbps</span><span>100 Mbps</span></div><label for="nl-latency"><span>One-way latency</span><strong id="nl-latency-label"></strong></label><input id="nl-latency" type="range" min="10" max="300" step="10" value="100"><div class="nl-range-ends"><span>10 ms</span><span>300 ms</span></div><p class="nl-small">Bandwidth is capacity, measured in  bits per second (bps). This model assumes actual throughput equals the chosen bandwidth. Real throughput can be lower.</p></div><div class="nl-speed-visual"><div class="nl-pipe-label"><span>Data capacity each second</span><span id="nl-pipe-note"></span></div><div class="nl-pipe-area"><div id="nl-pipe" class="nl-pipe"><span>▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣</span></div></div><div class="nl-metrics"><div><span>Serialize all bits</span><strong id="nl-serial-time"></strong></div><div><span>One-way latency</span><strong id="nl-delay-time"></strong></div><div><span>Ideal total time</span><strong id="nl-total-time"></strong></div></div><div class="nl-time-bar" aria-hidden="true"><i id="nl-serial-bar"></i><i id="nl-delay-bar"></i></div><p id="nl-speed-summary" class="nl-feedback" aria-live="polite"></p></div></div><div class="nl-formula"><strong>8 MB × 8 = 64 Mb</strong><span>Ideal time = 64 ÷ Bandwidth (Mbps)  + One-way latency (ms) ÷ 1000</span></div><p class="nl-small nl-model-note">Teaching estimate: MB means megabytes; Mb means megabits, using decimal units. Assume one constant-rate link, no packet loss and no overhead from protocols, TCP/TLS handshakes, congestion, queueing or server processing. Latency here means the one-way path delay in this model.</p></section>
      <section class="nl-section" aria-labelledby="nl-transport-title"><div class="nl-section-heading"><span class="nl-section-number">04</span><div><h2 id="nl-transport-title">One packet is lost. What do TCP and UDP do?</h2><p>Same network conditions: packet 2 is lost; the others arrive as  3, 1, 4 .</p></div></div><div class="nl-transport-controls"><div class="nl-segment" aria-label="Choose transport protocol"><button type="button" data-nl-action="tcp" class="nl-button" aria-pressed="true">TCP</button><button type="button" data-nl-action="udp" class="nl-button" aria-pressed="false">UDP</button></div>${btn('transport-send', 'Send  4  packets', '', true)}${btn('transport-reset', 'Start again')}</div><div id="nl-transport-result" class="nl-transport-result" aria-live="polite"></div><p class="nl-small nl-model-note">Four numbered packets illustrate the mechanism. Real  TCP uses byte sequence numbers; TCP segments need not match application-message boundaries. TCP retransmission also requires the network and connection to remain usable. UDP applications may implement loss recovery, ordering or retransmission themselves.</p></section>
      <div class="nl-finish"><strong>Explain it in your own words</strong><p>How does a page cross multiple networks to reach my browser? What do bandwidth, latency and alternative routes affect?</p><button type="button" class="nl-button nl-primary" data-action="home">Back to word practice →</button></div>
    </div>`;
    const q = selector => container.querySelector(selector);
    function updateJourney() {
      q('#nl-journey-tabs').innerHTML = journey.map((item, index) => `<button type="button" class="nl-step${index === state.step ? ' nl-step-active' : ''}" data-nl-action="journey" data-nl-step="${index}" aria-pressed="${index === state.step}"><span>${item.icon}</span>${item.title}</button>`).join('');
      const item = journey[state.step];
      q('#nl-journey-card').innerHTML = `<div class="nl-story-main"><p class="nl-eyebrow">${item.label}</p><h3>${item.headline}</h3><p>${item.body}</p><div class="nl-story-visual">${item.visual}</div></div><aside class="nl-story-note"><span>Remember the distinction</span><p>${item.note}</p><div class="nl-story-nav">${btn('previous', '← Previous step', state.step === 0 ? 'disabled' : '')}${btn('next', 'Next step →', state.step === journey.length - 1 ? 'disabled' : '')}</div></aside>`;
    }
    function updateNetwork() {
      const path = state.upper ? 'upper' : state.lower ? 'lower' : '';
      const active = state.sent && path;
      const upperClass = !state.upper ? ' nl-wire-broken' : active === 'upper' ? ' nl-wire-active' : '';
      const lowerClass = !state.lower ? ' nl-wire-broken' : active === 'lower' ? ' nl-wire-active' : '';
      q('#nl-network-map').innerHTML = `<svg class="nl-network-svg" viewBox="0 0 600 270" role="img" aria-label="Client via router A or B to C, then the server. Upper link: ${state.upper ? 'available' : 'down'}; lower link: ${state.lower ? 'available' : 'down'}. "><path class="nl-wire${upperClass}" d="M65 135 L220 55 L380 135"/><path class="nl-wire${lowerClass}" d="M65 135 L220 215 L380 135"/><path class="nl-wire${active ? ' nl-wire-active' : ''}" d="M380 135 L535 135"/>${!state.upper ? '<text class="nl-break" x="297" y="94">×</text>' : ''}${!state.lower ? '<text class="nl-break" x="297" y="188">×</text>' : ''}<g class="nl-svg-node"><rect x="31" y="110" width="68" height="50" rx="10"/><text x="65" y="140">Client</text><circle cx="220" cy="55" r="26"/><text x="220" y="60">A</text><circle cx="220" cy="215" r="26"/><text x="220" y="220">B</text><circle cx="380" cy="135" r="26"/><text x="380" y="140">C</text><rect x="500" y="110" width="70" height="50" rx="10"/><text x="535" y="140">Server</text></g><g class="nl-svg-caption"><text x="220" y="12">Router</text><text x="220" y="260">Router</text><text x="380" y="183">Router</text><text x="65" y="185">Network 1</text><text x="535" y="185">Network 2</text></g>${active ? `<g class="nl-svg-packet"><circle cx="${active === 'upper' ? 300 : 300}" cy="${active === 'upper' ? 95 : 175}" r="12"/><text x="300" y="${active === 'upper' ? 100 : 180}">1</text><circle cx="450" cy="135" r="12"/><text x="450" y="140">2</text></g>` : ''}</svg>`;
      ['upper', 'lower'].forEach(key => {
        const control = q(`[data-nl-action="${key}"]`);
        control.textContent = `${state[key] ? 'Disable' : 'Restore'} ${key} link`;
        control.setAttribute('aria-pressed', String(!state[key]));
      });
      const status = q('#nl-route-status');
      status.classList.toggle('nl-feedback-warning', state.sent && !path);
      status.textContent = !state.sent ? 'Ready. The connected links form a network of networks. Send a packet to observe one possible route.' : !path ? 'Unreachable: both candidate paths are down. Redundancy cannot withstand every failure. Restore a link and try again.' : path === 'lower' ? 'Delivered: Client → B → C → Server. With the upper link down, the packet takes the lower route, illustrating fault tolerance.' : 'Delivered: Client → A → C → Server. Routers forward hop by hop. This is one of the available paths.';
    }
    function updateSpeed() {
      const serial = 64 / state.bandwidth;
      const delay = state.latency / 1000;
      const total = serial + delay;
      q('#nl-bandwidth-label').textContent = `${state.bandwidth} Mbps`;
      q('#nl-latency-label').textContent = `${state.latency} ms`;
      q('#nl-serial-time').textContent = `${serial.toFixed(2)} s`;
      q('#nl-delay-time').textContent = `${delay.toFixed(2)} s`;
      q('#nl-total-time').textContent = `${total.toFixed(2)} s`;
      q('#nl-pipe').style.height = `${18 + state.bandwidth * 0.5}px`;
      q('#nl-pipe').style.setProperty('--nl-packet-opacity', String(.25 + state.bandwidth / 135));
      q('#nl-pipe-note').textContent = `${state.bandwidth} million bit / s`;
      q('#nl-serial-bar').style.width = `${serial / total * 100}%`;
      q('#nl-delay-bar').style.width = `${delay / total * 100}%`;
      q('#nl-speed-summary').textContent = `Dark green: serialization takes  ${serial.toFixed(2)}  seconds; light orange: path delay is  ${delay.toFixed(2)}  seconds. More bandwidth only reduces the first part; it does not eliminate delay.`;
    }
    function packets(values, missing = false) {
      return `<div class="nl-packets">${values.map(number => `<span class="nl-packet${missing && number === 2 ? ' nl-packet-missing' : ''}">${number}${missing && number === 2 ? '<small>Lost</small>' : ''}</span>`).join('')}</div>`;
    }
    function updateTransport() {
      ['tcp', 'udp'].forEach(key => q(`[data-nl-action="${key}"]`).setAttribute('aria-pressed', String(state.transport === key)));
      const host = q('#nl-transport-result');
      if (!state.stage) {
        host.innerHTML = `<div class="nl-transport-intro"><strong>${state.transport === 'tcp' ? 'TCP · reliable, ordered byte stream' : 'UDP · independent datagrams'}</strong><p>To send: </p>${packets([1, 2, 3, 4])}<p>Click Send  4  packets to see what the receiver gets.</p></div>`;
      } else if (state.transport === 'udp') {
        host.innerHTML = `<div class="nl-transport-columns"><div><span class="nl-caption">Arrival order at receiver</span>${packets([3, 1, 4])}</div><div><span class="nl-caption">Missing packet</span>${packets([2], true)}</div></div><div class="nl-feedback nl-feedback-warning"><strong>UDP does not itself recover packet  2 or guarantee delivery in sending order.</strong><p>A live call may skip outdated data to keep playing. Applications can implement their own ordering or recovery; not all  UDP applications ignore loss.</p></div>`;
      } else if (state.stage === 1) {
        host.innerHTML = `<div class="nl-transport-columns"><div><span class="nl-caption">Arrival order: 3, 1, 4</span>${packets([3, 1, 4])}</div><div><span class="nl-caption">Contiguous delivery: 1; Buffered, waiting: 3, 4</span>${packets([1, 2, 3, 4], true)}</div></div><div class="nl-feedback"><strong>TCP detects missing data; retransmission is needed.</strong><p>The receiver buffers out-of-order data and waits for packet  2 . Acknowledgments or timeouts can help the sender detect the loss and retransmit.</p></div>${btn('retransmit', 'Retransmit packet  2  →', '', true)}`;
      } else {
        host.innerHTML = `<div class="nl-transport-columns"><div><span class="nl-caption">2  retransmitted successfully</span>${packets([2])}</div><div><span class="nl-caption">Reassembled in order</span>${packets([1, 2, 3, 4])}</div></div><div class="nl-feedback"><strong>Retransmission succeeds, allowing delivery of the complete data in order.</strong><p>Reliability requires extra acknowledgments, buffers and waiting. A persistent network failure can still cause TCP to fail and report a connection error to the application.</p></div>`;
      }
    }
    container.onclick = event => {
      const target = event.target.closest('[data-nl-action]');
      if (!target || !container.contains(target)) return;
      const action = target.dataset.nlAction;
      if (action === 'journey' || action === 'next' || action === 'previous') {
        state.step = action === 'journey' ? Number(target.dataset.nlStep) : Math.max(0, Math.min(journey.length - 1, state.step + (action === 'next' ? 1 : -1)));
        updateJourney();
        const navigation = action === 'journey' ? null : q(`[data-nl-action="${action}"]`);
        if (!navigation || navigation.disabled) q(`[data-nl-step="${state.step}"]`).focus();
        else navigation.focus();
      } else if (action === 'upper' || action === 'lower') {
        state[action] = !state[action]; state.sent = false; updateNetwork();
      } else if (action === 'send') { state.sent = true; updateNetwork(); }
      else if (action === 'tcp' || action === 'udp') { state.transport = action; state.stage = 0; updateTransport(); }
      else if (action === 'transport-send') { state.stage = 1; updateTransport(); }
      else if (action === 'transport-reset') { state.stage = 0; updateTransport(); }
      else if (action === 'retransmit') { state.stage = 2; updateTransport(); q('#nl-transport-result').focus(); }
    };
    container.oninput = event => {
      if (event.target.id === 'nl-bandwidth') state.bandwidth = Number(event.target.value);
      else if (event.target.id === 'nl-latency') state.latency = Number(event.target.value);
      else return;
      updateSpeed();
    };
    q('#nl-transport-result').setAttribute('tabindex', '-1');
    updateJourney(); updateNetwork(); updateSpeed(); updateTransport();
  }
  window.NetworkLab = { render };
})();
