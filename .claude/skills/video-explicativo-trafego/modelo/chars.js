/* Personagens planos (estilo explainer). Cada um é um SVG 300x760 com braços articulados. */
function person(id, o) {
  const S = o.skin, Sd = o.skinDark, H = o.hair, T = o.top, P = o.pants, Tl = o.sleeve || o.top;
  const hairBack = o.hairStyle === 'long'
    ? `<path d="M80 125 Q68 40 150 30 Q232 40 222 125 L236 300 Q150 330 64 300 Z" fill="${H}"/>` : '';
  const hairFront = o.hairStyle === 'long'
    ? `<path d="M86 122 Q90 52 150 48 Q212 50 216 120 Q196 82 150 84 Q112 86 86 122 Z" fill="${H}"/><path d="M150 50 Q120 70 104 112" stroke="${o.hairHi || '#5a3a28'}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>`
    : `<path d="M88 118 Q84 50 150 46 Q218 48 214 118 Q206 92 186 88 Q160 72 130 84 Q100 88 88 118 Z" fill="${H}"/>`;
  const sleeveLen = o.topStyle === 'tee' ? 58 : 112;
  const arm = (side) => {
    const sx = side === 'L' ? 92 : 208;
    return `<g id="${id}-arm${side}"><rect x="${sx - 18}" y="238" width="36" height="${Math.min(sleeveLen, 112)}" rx="18" fill="${Tl}"/>` +
      (o.topStyle === 'tee' ? `<rect x="${sx - 15}" y="286" width="30" height="70" rx="15" fill="${S}"/>` : '') +
      `<g id="${id}-fore${side}"><rect x="${sx - 15}" y="342" width="30" height="${o.topStyle === 'tee' ? 100 : 100}" rx="15" fill="${o.topStyle === 'tee' ? S : Tl}"/>` +
      (o.topStyle === 'tee' ? '' : `<rect x="${sx - 15}" y="420" width="30" height="22" rx="10" fill="${S}"/>`) +
      `<circle cx="${sx}" cy="452" r="19" fill="${S}"/><g id="${id}-prop${side}"></g></g></g>`;
  };
  const stripe = o.stripe ? `<clipPath id="${id}-tc"><path d="M88 240 Q92 216 150 213 Q208 216 212 240 L222 432 L78 432 Z"/></clipPath><g clip-path="url(#${id}-tc)"><rect x="60" y="300" width="180" height="9" fill="#00AEDA"/><rect x="60" y="309" width="180" height="9" fill="#ED007E"/><rect x="60" y="318" width="180" height="9" fill="#FFDC00"/></g>` : '';
  return `<svg class="char" id="${id}" viewBox="0 0 300 760" xmlns="http://www.w3.org/2000/svg"><g id="${id}-body">
    <ellipse cx="150" cy="742" rx="110" ry="14" fill="rgba(0,0,0,.18)"/>
    ${hairBack}
    <path d="M84 430 L148 430 L142 704 L96 704 Z" fill="${P}"/><path d="M152 430 L216 430 L204 704 L158 704 Z" fill="${P}"/>
    <path d="M88 700 h58 q10 0 10 14 v12 h-74 v-10 q0 -16 6 -16z" fill="${o.shoes || '#f5f5f5'}"/><rect x="82" y="722" width="74" height="10" rx="4" fill="#cfcfcf"/>
    <path d="M154 700 h58 q6 0 6 16 v10 h-74 v-12 q0 -14 10 -14z" fill="${o.shoes || '#f5f5f5'}"/><rect x="144" y="722" width="74" height="10" rx="4" fill="#cfcfcf"/>
    <path d="M88 240 Q92 216 150 213 Q208 216 212 240 L222 432 L78 432 Z" fill="${T}"/>${stripe}
    <path d="M128 214 L150 ${o.topStyle === 'tee' ? 232 : 250} L172 214 Z" fill="${S}"/>
    ${arm('L')}${arm('R')}
    <rect x="134" y="186" width="32" height="40" rx="10" fill="${Sd}"/>
    <g id="${id}-head">
      <ellipse cx="88" cy="140" rx="12" ry="16" fill="${S}"/><ellipse cx="212" cy="140" rx="12" ry="16" fill="${S}"/>
      <ellipse cx="150" cy="130" rx="62" ry="72" fill="${S}"/>
      ${hairFront}
      <ellipse cx="116" cy="160" rx="10" ry="7" fill="#f08f8f" opacity=".45"/><ellipse cx="184" cy="160" rx="10" ry="7" fill="#f08f8f" opacity=".45"/>
      <path id="${id}-browL" d="M114 112 Q127 104 138 111" stroke="${H}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path id="${id}-browR" d="M162 111 Q173 104 186 112" stroke="${H}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g id="${id}-eyes"><ellipse cx="127" cy="134" rx="6.5" ry="8.5" fill="#1d1a18"/><ellipse cx="173" cy="134" rx="6.5" ry="8.5" fill="#1d1a18"/><circle cx="129" cy="131" r="2" fill="#fff"/><circle cx="175" cy="131" r="2" fill="#fff"/></g>
      <path d="M150 140 q-7 15 3 17" stroke="${Sd}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path id="${id}-mS" d="M132 170 Q150 186 168 170" stroke="#7a2b2b" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <path id="${id}-mO" d="M134 168 Q150 168 166 168 Q164 190 150 190 Q136 190 134 168 Z" fill="#7a2b2b" opacity="0"/>
      <path id="${id}-mF" d="M138 174 Q150 172 162 174" stroke="#7a2b2b" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>
    </g></g></svg>`;
}
/* pose: aL/aR = ângulo do braço no ombro, fL/fR = cotovelo; mouth: smile|open|flat; blink 0..1; bob px; lean graus */
function pose(id, p) {
  const q = (s) => document.getElementById(id + s);
  q('-armL').setAttribute('transform', `rotate(${p.aL || 0} 92 248)`); q('-foreL').setAttribute('transform', `rotate(${p.fL || 0} 92 350)`);
  q('-armR').setAttribute('transform', `rotate(${p.aR || 0} 208 248)`); q('-foreR').setAttribute('transform', `rotate(${p.fR || 0} 208 350)`);
  q('-eyes').setAttribute('transform', `translate(0 ${134 * (p.blink || 0)}) scale(1 ${1 - (p.blink || 0) * .9})`);
  q('-mS').style.opacity = p.mouth === 'smile' || !p.mouth ? 1 : 0; q('-mO').style.opacity = p.mouth === 'open' ? 1 : 0; q('-mF').style.opacity = p.mouth === 'flat' ? 1 : 0;
  q('-head').setAttribute('transform', `rotate(${p.tilt || 0} 150 200)`);
  q('-body').setAttribute('transform', `translate(0 ${p.bob || 0}) rotate(${p.lean || 0} 150 740)`);
  const br = p.brow || 0; q('-browL').setAttribute('transform', `translate(0 ${-br})`); q('-browR').setAttribute('transform', `translate(0 ${-br})`);
}
