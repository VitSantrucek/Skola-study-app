// Line icons share the same stroke and inherit the surrounding text color.
const paths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  pen: '<path d="m15 5 4 4M4 20l4.5-1L21 6.5a2.8 2.8 0 0 0-4-4L4.5 15 4 20Zm9 0h8"/>',
  sigma: '<path d="M19 7V4H5l8 8-8 8h14v-3"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
  book: '<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  device: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3m-4-10 3 3 5-6"/>',
  cards: '<rect x="7" y="7" width="14" height="14" rx="2"/><path d="M3 17V5a2 2 0 0 1 2-2h12"/>',
  atom: '<circle cx="12" cy="12" r="1" fill="currentColor"/><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(-45 12 12)"/>',
  rotate: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
};

export const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;

// Miniature diagrams for the four parts of molecular physics.
const diagrams = {
  atom: `<g transform="rotate(15 32 32)">
    ${[0,60,120].map(a => `<g transform="rotate(${a} 32 32)"><ellipse cx="32" cy="32" rx="11" ry="28"/><circle cx="32" cy="4" r="2.2" fill="currentColor"/></g>`).join('')}
    <circle cx="32" cy="32" r="5" fill="currentColor"/></g>`,
  gas: `<g stroke-dasharray="2 3"><path d="M32 6v27L9 46m23-13 23 13"/></g>
    <path d="m32 6 23 13v27L32 59 9 46V19L32 6ZM9 19l23 13 23-13M32 32v27"/>
    ${[[23,18],[40,18],[19,33],[26,45],[45,39],[38,30],[32,24],[17,41],[45,26],[27,35]].map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="${i%3 ? 1.5:2.6}" fill="currentColor"/>`).join('')}`,
  graph: `<path opacity=".4" stroke-dasharray="2 3" d="M23 12v42M36 12v42M49 12v42M10 18h44M10 30h44M10 42h44"/>
    <path d="M10 7v47h48M7 11l3-4 3 4m40 40 5 3-5 3"/>
    <path stroke-width="2" d="M16 10c2 22 8 32 39 36"/><circle cx="26" cy="35" r="3" fill="currentColor"/> `,
  piston: `<path d="M10 16v30a22 9 0 0 0 44 0V16M10 22a22 9 0 0 0 44 0M28 7v10a4 2 0 0 0 8 0V7M28 7a4 2 0 1 0 8 0 4 2 0 1 0-8 0ZM28 10a22 8 0 1 0 8 0"/>
    <path d="M16 49l10-14m0 17 13-20m-1 19 11-17M16 37l3-4m29 15 3-5" opacity=".6"/> `,
};

export const diagram = name => `<span class="diagram ${name}"><svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${diagrams[name] || diagrams.atom}</svg></span>`;
