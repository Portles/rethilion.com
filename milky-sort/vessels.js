// One drawing for artboards and the offline level viewer. Layers run from bottom to top.
(() => {
  const shapes = {
    C:'M0 9C-2 7-12 1-10-5Q-7-12 0-6Q7-12 10-5C12 1 2 7 0 9',
    V:'M0-11 3-4 11-3 5 2 7 10 0 6-7 10-5 2-11-3-3-4Z',
    N:'M-10 9-7 5Q-13-6 2-7L10-10Q11 9-4 7L5-4-11 12Z',
    M:'M0-11 10 0 0 11-10 0Z',
    U:'M5-10A11 11 0 1 0 10 4A9 9 0 0 1 5-10Z',
    K:'M0-10A10 10 0 1 0 .01-10M0-5A5 5 0 1 0 .01-5',
    P:'M0-12 3-7 9-9 7-3 12 0 7 3 9 9 3 7 0 12-3 7-9 9-7 3-12 0-7-3-9-9-3-7ZM0-4A4 4 0 1 0 .01-4'
  };
  function draw(id, style, layers, flavors, lit=false) {
    const pouch=style==='pouch', carton=style==='carton', closed=layers.length===4 && new Set(layers).size===1;
    const ref=name=>'url(#'+id+'-'+name+')';
    const gradient=(name, stops, vertical=false)=>'<linearGradient id="'+id+'-'+name+'" '+(vertical?'x2="0" y2="1"':'')+'>'+
      stops.map(([o,c,a=1])=>'<stop offset="'+o+'" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</linearGradient>';
    const body=carton?'M10 43L73 43 91 49V171L75 179H12Q8 179 8 174V47Z':pouch
      ? 'M8 17L'+(closed?'92 17':'76 17 88 33')+'Q82 44 89 67C96 91 96 127 91 147Q86 162 92 172Q50 169 8 172Q15 157 9 143C3 119 4 83 11 61Q17 36 8 17Z'
      : 'M31 14H69V30C69 43 88 45 88 68V157Q88 176 70 176H30Q12 176 12 157V68C12 45 31 43 31 30Z';
    const rim=lit?'#ffdf62':'#e2faff';
    const gloss=gradient('glass',[[0,'#e5ffff',.9],[.05,'#2580ba',.23],[.15,'white',.4],[.35,'white',.04],[.6,'white',0],[.86,'#163766',.28],[.95,'#aaecff',.32],[1,'white',.95]]);
    const seal=gradient('seal',[[0,'#dafaff'],[.2,'#fbffff'],[.6,'#b0e4ff'],[1,'#558dc4']],true);
    const cap=gradient('cap',[[0,'#a92a54'],[.24,'#ff8690'],[.62,'#f54261'],[1,'#b01a42']]);
    const milk=Array.from(layers,(c,k)=>{
      const y=140-28*k, fill=flavors[c].fill;
      return `<g data-flavor="${c}">
        <path d="M0 ${y}h100v${k===0?42:29}H0Z" fill="${fill}"/>
        <ellipse cx="50" cy="${y}" rx="49" ry="4.7" fill="${fill}" stroke="#fcfff7" stroke-width="1.5" stroke-opacity=".65"/>
        <ellipse cx="50" cy="${y}" rx="49" ry="4.7" fill="white" opacity=".34"/>
        <path transform="translate(50 ${y+15})" d="${shapes[c]}" fill-rule="evenodd" fill="#17375a"/>
      </g>`;
    }).join('');
    const folds=`<path d="M10 21L29 52 18 43 11 83M88 34L67 56 84 47 89 93M13 136L32 163 13 154M92 122L84 158 64 166" fill="#1b478b" opacity=".23"/>
      <path d="M12 22L34 49 19 38M86 38L64 65 79 54M13 155L32 167 41 168M84 149L72 161 85 157" fill="#edffff" opacity=".75"/>
      <path d="M21 52Q10 87 15 118M19 128L22 136M85 75Q90 97 85 116" stroke="white" opacity=".65" stroke-width="4.5" fill="none"/>`;
    const glints=`<path d="M21 75V65Q21 57 30 50M21 86V122M21 133V139M22 160Q23 166 32 167" fill="none" stroke-width="5.5" opacity=".82" stroke="#fff"/>
      <path d="M80 68V110M79 150Q80 160 74 164" fill="none" stroke-width="3" opacity=".55" stroke="white"/>
      <path d="M17 166Q50 174 83 166" stroke="#edffff" stroke-opacity=".78" stroke-width="4" fill="none"/>`;
    function crimp(y,w) {
      return `<g transform="translate(6 ${y})"><rect width="${w}" height="12" rx="2" fill="${ref('seal')}" stroke="${rim}" stroke-width="2"/>
        <path d="M3 6H${w-3}" stroke="#508dba" stroke-dasharray="1.25 3" stroke-width="8" opacity=".54" stroke-linecap="butt"/></g>`;
    }
    const film=`${crimp(5,closed?88:68)}${crimp(170,88)}
      <path d="M19 24L28 34M66 22L59 29" stroke="#efffff" opacity=".64" stroke-width="2.6"/>
      ${closed?'':'<path d="M75 16L89 33" stroke="white" stroke-width="5"/><path d="M75 16L89 33" stroke="#1d547d" stroke-width="2.2"/>'}`;
    const glass=`<path d="M37 22V32Q37 37 32 41M63 23V31" stroke="#eaffff" stroke-width="4" opacity=".83" fill="none"/>
      <rect x="26" y="6" width="48" height="12" rx="5" fill="${ref('seal')}" stroke="${rim}" stroke-width="2.4"/>
      <ellipse cx="50" cy="7.5" rx="22" ry="4.3" fill="#19507b" stroke="${rim}" stroke-width="2.6"/>
      <path d="M34 13H42" stroke="white" stroke-width="3"/>
      ${closed?`<rect x="24" y="3" width="52" height="16" rx="4" fill="${ref('cap')}" stroke="#ffe6d7" stroke-width="2.5"/><path d="M28 11H72" stroke="#ffd5c5" stroke-width="8" stroke-opacity=".6" stroke-dasharray="1 3"/>`:''}`;
    const box=`<g>
      <path d="M8 45L20 15H80L92 47V172L77 179H12Q8 179 8 175Z" fill="#cbf1ff" fill-opacity=".12" fill-rule="evenodd" stroke="${rim}" stroke-width="${lit?5:3}"/>
      <path d="M8 45L20 15H80L77 45Z" fill="#ff6571" fill-opacity=".92"/>
      <path d="M77 45L80 15 92 47 92 171 77 179Z" fill="#b2e6ff" fill-opacity=".26"/>
      <path d="M77 45L80 15 92 47Z" fill="#ae3357"/>
      <path d="M80 18L84 39 90 46M77 45L84 39" stroke="#ff9f95" stroke-width="2" fill="none"/>
      <path d="M77 45L92 47M77 45H8" stroke="#fff4d6" stroke-width="2.6"/>
      <path d="M19 15V7Q19 5 21 5H78Q81 5 81 7V15Z" fill="#fff5dd" stroke="${rim}" stroke-width="2"/>
      <path d="M21 11H79" stroke="#ed8083" stroke-width="3.5" stroke-dasharray="2 2"/>
      <path d="M80 53V165" stroke="#edffff" stroke-width="2" opacity=".69"/>
      <path d="M77 46V178M11 172H77L90 166" stroke="#cbf2ff" stroke-width="1.6" opacity=".85" fill="none"/>
      <g clip-path="${ref('window')}">
        <g transform="translate(-6 0)">${milk}</g>
        <path d="M77 44L91 48V168L77 175Z" fill="#18436e" opacity=".21"/>
        <path d="M77 47V176" stroke="#efffff" stroke-width="2" opacity=".62"/>
        <rect x="9" y="46" width="82" height="130" fill="${ref('glass')}" opacity=".64"/>
        <path d="M16 54V105M16 116V138" stroke="white" opacity=".64" stroke-width="3.6"/>
      </g>
      <path d="M11 172H77L90 166" stroke="white" stroke-width="2.2" fill="none" opacity=".75"/>
      <path d="M8 45L20 15H80L92 47V172L77 179H12Q8 179 8 175Z" fill="none" stroke="${rim}" stroke-width="${lit?4:2}"/>
      <g transform="translate(25 26) rotate(-20)">
        <rect x="-11" y="-5" width="22" height="10" rx="3" fill="#fff2d6" stroke="#fffef3" stroke-width="2"/>
        <ellipse cy="-5" rx="10" ry="4.5" fill="#5e304a" stroke="#fffaf0" stroke-width="2.4"/>
        ${closed?`<rect x="-13" y="-10" width="26" height="11" rx="4" fill="${ref('cap')}" stroke="#ffe6d7" stroke-width="2"/><path d="M-10-5H10" stroke="#ffbea4" stroke-dasharray="1 3" stroke-width="6"/>`:''}
      </g>
      <path d="M41 20H72" stroke="#ffb6a4" stroke-width="3"/>

    </g>`;
    const clearBody=`<path d="${body}" stroke="#0e426e" stroke-width="6" fill="#b8f0ff" fill-opacity=".25"/>
      <g clip-path="${ref('inside')}">${milk}<path d="${body}" fill="${ref('glass')}"/>${pouch?folds:glints}</g>
      <path d="${body}" fill="none" stroke="${rim}" stroke-width="${lit?5:3.2}"/>
      ${pouch?film:glass}`;
    return `<svg class="vessel" data-kind="${style}" data-closed="${closed}" viewBox="0 0 100 186" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">
      <defs>${gloss+seal+cap}${carton?`<clipPath id="${id}-window"><path d="M10 46H77L90 48V166L77 172H10Z"/></clipPath>`:`<clipPath id="${id}-inside"><path d="${body}"/></clipPath>`}</defs>
      <ellipse cx="50" cy="178" rx="41" ry="6" fill="#071d43" opacity=".32"/>
      ${carton?box:clearBody}
    </svg>`;
  }
  const symbol = code => `<svg aria-hidden="true" viewBox="-14 -14 28 28" width="22" height="22"><path d="${shapes[code]}" fill-rule="evenodd" fill="#17375a"/></svg>`;
  globalThis.MilkVessel = {draw,symbol};
})();
