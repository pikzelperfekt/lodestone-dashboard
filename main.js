// Dashboard — a sample plugin that renders its OWN UI via a web panel.
// `lodestone.addTab` adds a sidebar tab; the panel HTML gets the same `lodestone` bridge.

lodestone.addTab({
  id: "dash",
  title: "Dashboard",
  icon: "gauge.with.dots.needle.bottom.50percent",
  html: `
    <h1 style="margin-top:0">Your Instances</h1>
    <p id="count" style="color:rgba(255,255,255,0.5)">Loading…</p>
    <div id="list"></div>
    <p style="margin-top:18px;color:rgba(255,255,255,0.35);font-size:12px">
      Rendered by the <b>Dashboard</b> plugin · <code>lodestone.addTab</code>
    </p>
    <script>
      async function render() {
        const list = await lodestone.listInstances();
        document.getElementById('count').textContent =
          list.length ? (list.length + ' instance' + (list.length === 1 ? '' : 's')) : '';
        const html = list.map(function (i) {
          return '<div class="card" style="margin-bottom:10px;display:flex;align-items:center;gap:12px">'
               +   '<div style="flex:1"><b>' + i.name + '</b><br>'
               +   '<code>' + i.version + ' · ' + i.loader + '</code></div>'
               +   '<button onclick="go(\\'' + i.id + '\\',\\'' + i.name + '\\')">Launch</button>'
               + '</div>';
        }).join('');
        document.getElementById('list').innerHTML = html || '<div class="card">No instances yet — create one in the Instances tab.</div>';
      }
      function go(id, name) { lodestone.notify('Launching ' + name + '…'); lodestone.launch(id); }
      render();
    </script>
  `
});

lodestone.log("Dashboard tab registered.");
