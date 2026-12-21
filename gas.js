// Fixed amount of ideal gas. Reference state: 4 l, 100 kPa, 300 K.
// The adiabatic curve models reversible expansion or compression of air.
const processes = [
  { name: 'Izotermický', constant: 'T = 300 K', x: 'V (l)', y: 'p (kPa)', maxX: 8, maxY: 300,
    state: r => [4*r, 100/r, 300] },
  { name: 'Izobarický', constant: 'p = 100 kPa', x: 'T (K)', y: 'V (l)', maxX: 600, maxY: 8,
    state: r => [4*r, 100, 300*r] },
  { name: 'Izochorický', constant: 'V = 4 l', x: 'T (K)', y: 'p (kPa)', maxX: 600, maxY: 300,
    state: r => [4, 100*r, 300*r] },
  { name: 'Adiabatický', constant: 'Q = 0 J, κ = 1,4', x: 'V (l)', y: 'p (kPa)', maxX: 8, maxY: 300,
    state: r => [4*r, 100/r**1.4, 300/r**0.4] },
];

const fmt = value => value.toLocaleString('cs-CZ', { maximumFractionDigits: 2 });

export function gasGraph() {
  return `<section class="gas-demo panel">
    <label>Porovnej děje
      <select>${processes.map(p => `<option>${p.name}</option>`).join('')}</select>
    </label>
    <div class="plot"></div>
    <label class="slider"><span></span><input type="range" min="50" max="200" value="100"></label>
    <output></output>
  </section>`;
}

export function initGasGraph(root) {
  const select = root.querySelector('select');
  const slider = root.querySelector('input');
  const plot = root.querySelector('.plot');

  function draw() {
    const process = processes[select.selectedIndex];
    const { x, y, maxX, maxY, constant, state } = process;
    const left = 38, bottom = 163, width = 264, height = 132;
    function point(r) {
      const [volume, pressure] = state(r);
      const value = y === 'V (l)' ? volume : pressure;
      return [left + width*r/2, bottom - height*value/maxY];
    }
    const curve = Array.from({ length: 151 }, (_, i) => point((50 + i)/100).join(',')).join(' ');
    const grid = [0, 1, 2, 3, 4].map(i => {
      const gx = left + width*i/4, gy = bottom - height*i/4;
      return `<path d="M${gx} 31V163M38 ${gy}H302"/>
        <text x="${gx}" y="180" text-anchor="middle">${fmt(maxX*i/4)}</text>
        <text x="31" y="${gy + 4}" text-anchor="end">${fmt(maxY*i/4)}</text>`;
    }).join('');
    plot.innerHTML = `<svg viewBox="0 0 324 205" role="img" aria-label="${process.name} děj, ${y} v závislosti na ${x}">
      <text x="16" y="17">${y}</text><text x="303" y="17" text-anchor="end">${constant}</text>
      ${grid}<text x="170" y="199" text-anchor="middle">${x}</text>
      <polyline points="${curve}" stroke="var(--accent)" stroke-width="2" fill="none"/>
      <circle r="5" fill="var(--accent)" stroke="var(--panel)" stroke-width="1.5"/>
    </svg>`;
    root.querySelector('.slider span').textContent = x;
    slider.value = 100;
    slider.oninput = () => {
      const ratio = slider.valueAsNumber/100;
      const [cx, cy] = point(ratio);
      const dot = plot.querySelector('circle');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      slider.setAttribute('aria-valuetext', fmt(maxX*ratio/2) + ' ' + (maxX === 8 ? 'l' : 'K'));
      const [v, p, t] = state(ratio).map(fmt);
      root.querySelector('output').value = `V = ${v} l   ·   p = ${p} kPa   ·   T = ${t} K`;
    };
    slider.oninput();
  }
  select.onchange = draw;
  draw();
}
