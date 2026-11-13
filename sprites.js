// Ilustraciones SVG propias de cada microorganismo, dibujadas según su morfología.
// Paleta: Gram− rosa, Gram+ violeta, pigmentados de negro en gris oscuro.
(function(){
  const NEG = '#e26aa6', NEGD = '#9b2f66', POS = '#8a76e0', POSD = '#4d3aa8', BLK = '#3a3a44', BLKD = '#15151a';
  const svg = (inner, extra='') => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" ${extra}>${inner}</svg>`;
  const rod = (x,y,w,h,rot,fill,stroke,extra='') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" transform="rotate(${rot} ${x+w/2} ${y+h/2})" fill="${fill}" stroke="${stroke}" stroke-width="2.5" ${extra}/>`;
  const coc = (cx,cy,r,fill,stroke) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
  const shine = (cx,cy,r) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*0.55}" fill="#fff" opacity=".45"/>`;
  const star = (cx,cy,R,r,fill) => {
    let p=''; for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r:R; p+=`${cx+rr*Math.cos(a)},${cy+rr*Math.sin(a)} `;}
    return `<polygon points="${p}" fill="${fill}"/>`;
  };
  const fusi = (cx,cy,len,wid,rot,fill,stroke,extra='') =>
    `<path d="M${cx-len/2} ${cy} Q${cx} ${cy-wid} ${cx+len/2} ${cy} Q${cx} ${cy+wid} ${cx-len/2} ${cy} Z" transform="rotate(${rot} ${cx} ${cy})" fill="${fill}" stroke="${stroke}" stroke-width="2.5" ${extra}/>`;
  const hairs = (cx,cy,rx,ry,n,color) => {
    let s=''; for(let i=0;i<n;i++){const a=i*2*Math.PI/n; const x1=cx+rx*Math.cos(a), y1=cy+ry*Math.sin(a); const x2=cx+(rx+9)*Math.cos(a+.25), y2=cy+(ry+9)*Math.sin(a+.25);
      s+=`<path d="M${x1} ${y1} Q${(x1+x2)/2+3} ${(y1+y2)/2-3} ${x2} ${y2}" stroke="${color}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;}
    return s;
  };
  const flag = (x,y,dir,color) => `<path d="M${x} ${y} q${8*dir} -6 ${14*dir} 0 t${14*dir} 0 t${12*dir} 0" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;

  const S = {
    // 1 · A.a.: bacilo de extremos redondeados sobre colonia con centro estrellado
    1: () => svg(`<circle cx="50" cy="52" r="36" fill="#fde7c2" stroke="#e8b86a" stroke-width="2"/>
      ${star(50,52,22,9,'#f0b429')}${rod(32,44,36,15,-20,NEG,NEGD)}${shine(44,46,6)}`),
    // 2 · P. gingivalis: cocobacilos cortos negros con fimbrias
    2: () => svg(`${hairs(50,50,22,16,14,BLKD)}${rod(28,40,44,22,0,BLK,BLKD)}${shine(40,45,8)}
      ${rod(18,66,22,13,25,BLK,BLKD)}${rod(62,70,22,13,-15,BLK,BLKD)}`),
    // 3 · T. forsythia: fusiforme pleomorfo con capa S (contorno punteado), colonia diminuta
    3: () => svg(`${fusi(50,50,70,20,-25,'none','#c74d86','stroke-dasharray="3 3"')}${fusi(50,50,58,13,-25,NEG,NEGD)}
      ${shine(42,44,5)}<circle cx="84" cy="82" r="4" fill="${NEG}" stroke="${NEGD}" stroke-width="1.5"/>`),
    // 4 · Treponema: espiroqueta helicoidal
    4: () => svg(`<path d="M12 50 c6 -22 12 -22 18 0 s12 22 18 0 s12 -22 18 0 s12 22 18 0" fill="none" stroke="${NEGD}" stroke-width="9" stroke-linecap="round"/>
      <path d="M12 50 c6 -22 12 -22 18 0 s12 22 18 0 s12 -22 18 0 s12 22 18 0" fill="none" stroke="${NEG}" stroke-width="5" stroke-linecap="round"/>`),
    // 5 · P. intermedia / nigrescens: dos bacilos negros idénticos
    5: () => svg(`${rod(14,30,40,16,-30,BLK,BLKD)}${shine(26,33,5)}${rod(46,54,40,16,-30,BLK,BLKD)}${shine(58,57,5)}
      <text x="50" y="94" font-size="11" text-anchor="middle" fill="${BLKD}" font-family="monospace" font-weight="700">ADN ≠</text>`),
    // 6 · F. nucleatum: fusiforme largo haciendo de puente entre cocos y anaerobios
    6: () => svg(`${coc(16,30,8,POS,POSD)}${coc(26,18,7,POS,POSD)}${coc(14,48,7,POS,POSD)}
      ${fusi(50,50,76,12,-35,NEG,NEGD)}
      ${rod(66,66,20,12,20,BLK,BLKD)}${rod(78,80,18,11,-10,BLK,BLKD)}${coc(88,62,6,BLK,BLKD)}`),
    // 7 · C. rectus: vibrión curvo con flagelo polar y capa S
    7: () => svg(`<path d="M30 70 Q40 30 72 32" fill="none" stroke="#c74d86" stroke-width="22" stroke-linecap="round" stroke-dasharray="2 3" opacity=".5"/>
      <path d="M30 70 Q40 30 72 32" fill="none" stroke="${NEGD}" stroke-width="15" stroke-linecap="round"/>
      <path d="M30 70 Q40 30 72 32" fill="none" stroke="${NEG}" stroke-width="10" stroke-linecap="round"/>
      ${flag(74,30,1,NEGD)}<text x="14" y="92" font-size="10" fill="${NEGD}" font-family="monospace" font-weight="700">H₂</text>`),
    // 8 · M. micros: cocos grampositivos pequeños, genotipo liso y rugoso
    8: () => svg(`${coc(36,44,14,POS,POSD)}${shine(31,38,5)}${coc(60,36,10,POS,POSD)}${coc(62,62,11,POS,POSD)}${coc(40,70,9,POS,POSD)}
      <circle cx="78" cy="78" r="9" fill="${POS}" stroke="${POSD}" stroke-width="2.5" stroke-dasharray="2 2"/>`),
    // 9 · E. nodatum: bacilos grampositivos irregulares
    9: () => svg(`${rod(18,36,46,14,-15,POS,POSD)}${rod(44,54,40,14,10,POS,POSD)}${rod(22,64,30,12,-35,POS,POSD)}${shine(32,38,5)}`),
    // 10 · S. milleri: cadena de cocos
    10: () => svg(`${[14,32,50,68,86].map((x,i)=>coc(x,50+(i%2?8:-8),9,POS,POSD)).join('')}
      <path d="M14 42 L32 58 L50 42 L68 58 L86 42" fill="none" stroke="${POSD}" stroke-width="2" opacity=".4"/>`),
    // 11 · E. corrodens: bacilo pequeño que "corroe" el agar (hoyo)
    11: () => svg(`<ellipse cx="50" cy="60" rx="34" ry="12" fill="#e3e8dd" stroke="#b7c0b0" stroke-width="2"/>
      <ellipse cx="50" cy="58" rx="22" ry="7" fill="#c9d1c2"/>${rod(34,46,32,12,0,NEG,NEGD)}${shine(44,49,4)}`),
    // 12 · Capnocytophaga: bacilos deslizantes unidos al cemento
    12: () => svg(`<rect x="8" y="70" width="84" height="18" fill="#f3e4c6" stroke="#cfae78" stroke-width="2"/>
      <text x="50" y="84" font-size="8" text-anchor="middle" fill="#8a6a3a" font-family="sans-serif" font-weight="700">CEMENTO</text>
      ${rod(14,52,34,12,0,NEG,NEGD)}${rod(52,52,34,12,0,NEG,NEGD)}${rod(32,34,34,12,0,NEG,NEGD)}
      <path d="M20 66 l-6 -8 M60 66 l-6 -8" stroke="${NEGD}" stroke-width="2"/>`),
    // 13 · Veillonella: cocos gramnegativos diminutos en racimo, con lactato
    13: () => svg(`${[[40,40],[56,36],[48,52],[36,58],[62,54],[50,68]].map(([x,y])=>coc(x,y,8,'#b57cd8','#6c3a93')).join('')}
      <text x="78" y="22" font-size="11" fill="#6c3a93" font-family="monospace" font-weight="700">lac</text>
      <path d="M72 26 L62 34" stroke="#6c3a93" stroke-width="2"/>`),
    // 14 · Actinomyces: bacilos ramificados en Y
    14: () => svg(`<path d="M50 88 L50 50 L28 24 M50 50 L72 26 M28 24 L16 14 M72 26 L84 12 M50 70 L34 62" fill="none" stroke="${POSD}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M50 88 L50 50 L28 24 M50 50 L72 26 M28 24 L16 14 M72 26 L84 12 M50 70 L34 62" fill="none" stroke="${POS}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
    // 15 · S. sanguis: cadena de cocos adherida a la película adquirida sobre el esmalte
    15: () => svg(`<rect x="8" y="74" width="84" height="16" fill="#f7f7f2" stroke="#c9ccc2" stroke-width="2"/>
      <rect x="8" y="68" width="84" height="6" fill="#ffe08a"/>
      ${[20,36,52,68,84].map((x,i)=>coc(x,54-(i%2?10:0),8,'#f0b429','#a8730a')).join('')}
      <text x="50" y="86" font-size="8" text-anchor="middle" fill="#7a7a70" font-family="sans-serif" font-weight="700">24 h</text>`),
    // 16 · Entéricos y hongos: bacilo peritrico + levadura en gemación
    16: () => svg(`${rod(14,40,44,16,-10,NEG,NEGD)}
      ${flag(16,44,-1,NEGD)}${flag(20,36,-1,NEGD)}${flag(54,38,1,NEGD)}${flag(50,56,1,NEGD)}
      <ellipse cx="74" cy="70" rx="14" ry="18" fill="#cfe3b0" stroke="#5f8a3c" stroke-width="2.5"/>
      <circle cx="86" cy="52" r="7" fill="#cfe3b0" stroke="#5f8a3c" stroke-width="2.5"/>`)
  };
  window.sprite = b => (S[b.id] || S[16])();
})();
