// Line icons share the same stroke and inherit the surrounding text color.
const paths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home: '<path d="m3 11 9-8 9 8M5.5 9v11.5h13V9M10 20.5V14h4v6.5"/>',
  flask: '<path d="M9 3h6m-5 0v6.5L4.4 18.6A1.6 1.6 0 0 0 5.8 21h12.4a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3M7.5 15h9"/>',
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

// Miniature diagrams, one per chapter.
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
  // Liquids: molecule inside pulled evenly, molecule at the surface pulled inwards.
  surface: `<path d="M4 22c9-3 18 3 28 0s19-3 28 0" stroke-width="2"/>
    <circle cx="32" cy="23" r="3" fill="currentColor"/><path d="M32 27v10m-3-3 3 3 3-3M28 25l-7 5m15-5 7 5" />
    <circle cx="32" cy="46" r="3" fill="currentColor"/><path d="M32 42v-6m0 14v6m-4-10h-6m14 0h6" opacity=".6"/>`,
  drop: `<path d="M32 6C24 20 14 30 14 41a18 18 0 0 0 36 0C50 30 40 20 32 6Z"/>
    <path d="M32 50v-8m-5 3 5-5 5 5M22 37l6 3m14-3-6 3" opacity=".6"/>`,
  capillary: `<path d="M4 44h56M8 44v14h48V44" opacity=".6"/>
    <path d="M22 8v44m6-44v44M36 8v44m8-44v44" stroke-width="1.6"/>
    <path d="M22 22a3 3 0 0 0 6 0M36 34a4 4 0 0 0 8 0" stroke-width="2"/>`,
  expansion: `<path d="M27 8a5 5 0 0 1 10 0v34a9 9 0 1 1-10 0Z"/><circle cx="32" cy="49" r="5" fill="currentColor"/>
    <path d="M32 44V20" stroke-width="3"/><path d="M41 14h6m-6 8h4m-4 8h6m-6 8h4" opacity=".6"/>`,
  // Chemistry.
  shells: `<circle cx="32" cy="32" r="5" fill="currentColor"/><circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="25" opacity=".6"/>
    ${[[32,18],[32,46],[57,32],[7,32],[49.7,14.3],[14.3,49.7]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor"/>`).join('')}`,
  bond: `<circle cx="22" cy="32" r="16"/><circle cx="42" cy="32" r="16"/><circle cx="32" cy="28" r="2.4" fill="currentColor"/><circle cx="32" cy="36" r="2.4" fill="currentColor"/>
    <path d="M15 32h6m-3-3v6m25-3h6m-3-3v6" opacity=".6"/>`,
  oxide: `<circle cx="32" cy="38" r="11"/><circle cx="14" cy="22" r="7"/><circle cx="50" cy="22" r="7"/><path d="m19.5 27 4 3.5m21-3.5-4 3.5" stroke-width="2"/>
    <path d="M29 38h6m-24-16h6m-3-3v6m33-3h6m-3-3v6" opacity=".6"/>`,
  scale: `<path d="M32 10v42M20 54h24M12 18h40" stroke-width="2"/><path d="m12 18-7 18h14Zm40 0-7 18h14Z" opacity=".6"/><path d="M5 36a7 6 0 0 0 14 0Zm40 0a7 6 0 0 0 14 0Z" fill="currentColor"/>`,
  flask: `<path d="M25 7h14M27 7v17L12 50a5 5 0 0 0 4 7h32a5 5 0 0 0 4-7L37 24V7"/><path d="M19 38c5-3 9 3 14 0s8-1 12 0" stroke-width="2"/>
    <g fill="currentColor"><circle cx="26" cy="47" r="2.4"/><circle cx="36" cy="44" r="1.6"/><circle cx="40" cy="51" r="2"/></g>`,
  reaction: `<circle cx="11" cy="22" r="5" fill="currentColor"/><circle cx="11" cy="42" r="5"/><path d="M23 32h16m-5-5 5 5-5 5" stroke-width="2"/>
    <circle cx="51" cy="27" r="5" fill="currentColor"/><circle cx="51" cy="37" r="5"/>`,
  heat: `<path d="M33 6c3 10 15 16 15 31a16 16 0 0 1-32 0c0-7 4-11 7-15 1 4 3 6 5 7 1-9 1-15 5-23Z"/><path d="M32 53c-5 0-8-3-8-8 0-4 4-7 7-11 2 5 9 6 9 12 0 4-3 7-8 7Z" opacity=".6"/>`,
  balance: `<path d="M10 25h44m-9-8 9 8M54 39H10m9 8-9-8" stroke-width="2"/><g opacity=".6"><circle cx="22" cy="13" r="3"/><circle cx="42" cy="51" r="3"/></g>`,
  ph: `<path d="M8 42a24 24 0 0 1 48 0" stroke-width="2"/><path d="M8 42h5m38 0h5M32 18v5M15 25l4 4m30-4-4 4" opacity=".6"/><path d="m32 42 11-13" stroke-width="2"/><circle cx="32" cy="42" r="3.5" fill="currentColor"/>`,
  redox: `<circle cx="14" cy="36" r="9"/><circle cx="50" cy="36" r="9"/><path d="M18 21c7-10 21-10 28 0m0-7v7h-7" stroke-width="2"/><circle cx="32" cy="13.5" r="3" fill="currentColor"/>
    <path d="M10 36h8m-4-4v8m32-4h8" opacity=".6"/>`,
};

export const diagram = name => `<span class="diagram ${name}"><svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${diagrams[name] || diagrams.atom}</svg></span>`;
