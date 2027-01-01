(() => {
const PHARMACIES_FRANCE_CARD_VERSION = '1.0.0';
const VERSION = PHARMACIES_FRANCE_CARD_VERSION;
const CSS = ":host{display:block}*{box-sizing:border-box}.shell{--paper:#fff;--bg:#edf2f7;--ink:#19283b;--sub:#54657b;--line:#dce4ec;--tint:#f4f7fa;--accent:#08705b;--sky:#d3f0ef;--sun:#ffca66;--cloud:#fff;--hill:#b3daca;--town:#82b3a8;--ground:#327669;--window:#9fdbda;--screen:#f5fbff;margin:0;background:transparent;color:var(--ink);font:14px/1.45 system-ui,sans-serif}\n.shell.dark{--paper:#1d2737;--bg:#101926;--ink:#edf5ff;--sub:#b0bfd1;--line:#364258;--tint:#263245;--accent:#67dfbb;--sky:#263b57;--sun:#fff2c2;--cloud:#7890ad;--hill:#254752;--town:#345368;--ground:#192f40;--window:#ffe6a1;--screen:#e1eeff}\nmain{max-width:864px;margin:auto}nav,.flex,header,.row,.stat{display:flex;align-items:center;justify-content:space-between;gap:8px}nav{margin:0 0 22px}small,.sub{color:var(--sub);font-size:12px}h1{font-size:22px;letter-spacing:-.7px;margin:0 0 3px}h2{font-size:15px;margin:0 0 10px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,420px));gap:24px}\narticle{border-radius:16px;background:var(--paper);box-shadow:0 3px 14px #0e254211;overflow:hidden}header{height:90px;position:relative;background:var(--sky);padding:0 14px;justify-content:flex-start;isolation:isolate}header svg{position:absolute;width:100%;height:90px;inset:0;z-index:-2}header:after{content:'';position:absolute;inset:0 0 6px;background:linear-gradient(90deg,var(--paper),transparent 74%);z-index:-1}header b{font-size:17px;letter-spacing:-.5px}i{font-style:normal;color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent);display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font-weight:800;font-size:23px}\nbutton,select{cursor:pointer;border:1px solid var(--line);border-radius:18px;font:inherit;font-size:12px;color:inherit;padding:6px 11px;background:transparent}select{background:var(--paper)}button:hover,button[aria-pressed=true]{color:var(--accent);border-color:currentColor}section{padding:14px}.tile{background:var(--tint);padding:12px;border-radius:10px;margin-top:10px}em{font:600 11px system-ui;color:var(--accent);border-radius:24px;padding:4px 8px;background:color-mix(in srgb,currentColor 10%,transparent);white-space:nowrap}em.unknown{color:var(--sub)}em.close{color:#bb691e}.dark em.close{color:#ffbf75}.row{padding:10px 0;border-bottom:1px solid var(--line)}.row:last-child{border:0}.row button{border:0;padding:0;color:var(--accent);font-weight:600}summary{cursor:pointer;color:var(--accent);font-size:12px;margin-top:8px}details{font-size:13px}.num{font-size:26px;letter-spacing:-1px;font-weight:700}.stat>div{flex:1}.bar{height:7px;background:var(--line);border-radius:8px;overflow:hidden;margin-top:6px}.bar div{height:100%;background:var(--accent);border-radius:8px}.chart{display:flex;gap:9px;align-items:flex-end;margin-top:16px;text-align:center}.chart div{flex:1}.chart span{border-radius:5px 5px 2px 2px;display:block;margin:4px 0;background:#90a6eb}.chart div:nth-child(5) span{background:var(--accent)}.dots{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;margin:8px 0}.dots span{aspect-ratio:1;border-radius:4px;background:var(--accent)}footer{margin-top:20px;font-size:12px;color:var(--sub)}.service{font-weight:650;font-size:13px;color:var(--accent);margin-top:6px}.tags{display:flex;gap:6px;flex-wrap:wrap}\n.shell{--zenith:#acd9ef;--dusk:#fff4d0;--tower:#8db7bb;--roof:#638e9c;--lit:#e9ffff;--pave:#d8d6bc;--lamp:#fff9dd;--glaze:#c1edf1;--wall:#dcb88d;--stone:#fff4d6;--desk:#e0b48b}\n.shell.dark{--zenith:#142349;--dusk:#9f739e;--tower:#364767;--roof:#1c3052;--lit:#ffdb97;--pave:#59697e;--lamp:#ffdf89;--glaze:#ffbd74;--wall:#587673;--stone:#bdd2bc;--desk:#976d57}\n.moon,.dark .day{display:none}.dark .moon{display:inline}\narticle{container-type:inline-size;box-shadow:none;background:transparent}\nheader{overflow:hidden}header svg{width:420px;left:auto;right:0}\nheader:after{background:linear-gradient(90deg,var(--paper) 7%,color-mix(in srgb,var(--paper) 96%,transparent) 38%,transparent 49%)}\n@container(max-width:395px){header i{display:none}header svg{transform-origin:100% 100%;transform:scale(.88)}header{background:var(--zenith)}header:after{background:linear-gradient(90deg,var(--paper) 5%,color-mix(in srgb,var(--paper) 95%,transparent) 38%,transparent 53%)}}\n@container(max-width:348px){header svg{transform:scale(.76)}header b{font-size:15px}header small{font-size:11px}}\n\n.shell{--paper:var(--ha-card-background,var(--card-background-color,#fff));--ink:var(--primary-text-color,#19283b);--sub:var(--secondary-text-color,#54657b)}\nha-card{display:block;overflow:hidden}article{color:inherit}summary{font-weight:550}\nbutton,summary,a,select{touch-action:manipulation}button:focus-visible,summary:focus-visible{outline:2px solid var(--accent)}\na{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}\nheader.plain{height:auto;min-height:60px;background:none}header.plain:after{display:none}\nheader b,header small{display:block;max-width:125px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nheader small{font-size:11px}header{background:linear-gradient(180deg,var(--zenith),var(--dusk))}\nheader .expand{margin-left:auto;font-size:18px;border:0;color:var(--ink)}\n.tile,.row{overflow-wrap:anywhere}i{flex:none}.row b{min-width:0}b{line-height:1.35}\n@container(max-width:395px){header i{display:none}header{padding:0 10px}.plain i{display:grid}header b{font-size:15px}}\n@container(max-width:340px){.flex{flex-wrap:wrap}header b,header small{max-width:100px}}\n@container(max-width:265px){.plain i{display:none}header svg{opacity:.42}header:after{background:linear-gradient(90deg,var(--paper),transparent)}}\nsection{max-height:520px;overflow:auto}article{max-height:610px;overflow:auto}details .tags{margin:8px 0}details button{margin:4px 0}.shell{background:transparent}\nha-card{background:var(--ha-card-background,var(--card-background-color,#fff))}article.shell.dark{background:var(--ha-card-background,var(--card-background-color,#1d2737))}article.shell{padding:0}header small{color:var(--sub)}\nheader.plain div{flex:1;min-width:0}header.plain b,header.plain small{max-width:100%}\n";
const SCENE = "<svg viewBox=\"0 0 420 90\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs>\n<linearGradient id=\"0-sky\" x2=\"0\" y2=\"1\"><stop stop-color=\"var(--zenith)\"/><stop offset=\"1\" stop-color=\"var(--dusk)\"/></linearGradient>\n<linearGradient id=\"0-glass\" x2=\".8\" y2=\"1\"><stop stop-color=\"var(--glaze)\"/><stop offset=\"1\" stop-color=\"var(--window)\"/></linearGradient>\n<radialGradient id=\"0-light\"><stop stop-color=\"#ffe4a3\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#ffc16b\" stop-opacity=\"0\"/></radialGradient>\n</defs><rect width=\"420\" height=\"90\" fill=\"url(#0-sky)\"/>\n<g class=\"day\"><circle cx=\"343\" cy=\"18\" r=\"13\" fill=\"#ffda87\"/><path d=\"M167 29q2-6 10-5 5-11 13-3 9-3 13 8zm207-12q4-6 9-5 7-11 14 0 9-1 12 5z\" fill=\"#fff\" opacity=\".8\"/><path d=\"M204 14q4-2 7 3 2-5 7-4m-28-3q3-1 5 2 2-4 5-3\" stroke=\"#587589\" fill=\"none\"/></g>\n<g class=\"moon\"><path d=\"M349 6a13 13 0 1 0 6 19Q338 24 349 6\" fill=\"#fff4cc\"/><path d=\"M169 22h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M199 9h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M234 6h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M369 9h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M402 23h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M386 17h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M333 7h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><circle cx=\"155\" cy=\"4\" r=\".7\" fill=\"#fff\"/><circle cx=\"166\" cy=\"23\" r=\".7\" fill=\"#fff\"/><circle cx=\"177\" cy=\"13\" r=\".7\" fill=\"#fff\"/><circle cx=\"188\" cy=\"32\" r=\".7\" fill=\"#fff\"/><circle cx=\"199\" cy=\"22\" r=\".7\" fill=\"#fff\"/><circle cx=\"210\" cy=\"12\" r=\".7\" fill=\"#fff\"/><circle cx=\"221\" cy=\"31\" r=\".7\" fill=\"#fff\"/><circle cx=\"232\" cy=\"21\" r=\".7\" fill=\"#fff\"/><circle cx=\"243\" cy=\"11\" r=\".7\" fill=\"#fff\"/><circle cx=\"254\" cy=\"30\" r=\".7\" fill=\"#fff\"/><circle cx=\"265\" cy=\"20\" r=\".7\" fill=\"#fff\"/><circle cx=\"276\" cy=\"10\" r=\".7\" fill=\"#fff\"/><circle cx=\"287\" cy=\"29\" r=\".7\" fill=\"#fff\"/><circle cx=\"298\" cy=\"19\" r=\".7\" fill=\"#fff\"/><circle cx=\"309\" cy=\"9\" r=\".7\" fill=\"#fff\"/><circle cx=\"320\" cy=\"28\" r=\".7\" fill=\"#fff\"/><circle cx=\"331\" cy=\"18\" r=\".7\" fill=\"#fff\"/><circle cx=\"342\" cy=\"8\" r=\".7\" fill=\"#fff\"/><circle cx=\"353\" cy=\"27\" r=\".7\" fill=\"#fff\"/><circle cx=\"364\" cy=\"17\" r=\".7\" fill=\"#fff\"/><circle cx=\"375\" cy=\"7\" r=\".7\" fill=\"#fff\"/><circle cx=\"386\" cy=\"26\" r=\".7\" fill=\"#fff\"/><circle cx=\"397\" cy=\"16\" r=\".7\" fill=\"#fff\"/><circle cx=\"408\" cy=\"6\" r=\".7\" fill=\"#fff\"/></g><path fill=\"var(--tower)\" d=\"M149 80V33h18V80Z\"/><path fill=\"var(--roof)\" d=\"M148 33l10-9 10 9v2h-20Z\"/><rect x=\"153\" y=\"38\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"160\" y=\"38\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"153\" y=\"46\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"160\" y=\"46\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"153\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"160\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M168 80V50h18V80Z\"/><path fill=\"var(--roof)\" d=\"M167 50l10-9 10 9v2h-20Z\"/><rect x=\"172\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"179\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"172\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"179\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"172\" y=\"71\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"179\" y=\"71\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M187 80V43h18V80Z\"/><path fill=\"var(--roof)\" d=\"M186 43l10-9 10 9v2h-20Z\"/><rect x=\"191\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"198\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"191\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"198\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"191\" y=\"64\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"198\" y=\"64\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M206 80V36h18V80Z\"/><path fill=\"var(--roof)\" d=\"M205 36l10-9 10 9v2h-20Z\"/><rect x=\"210\" y=\"41\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"217\" y=\"41\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"210\" y=\"49\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"217\" y=\"49\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"210\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"217\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M225 80V53h18V80Z\"/><path fill=\"var(--roof)\" d=\"M224 53l10-9 10 9v2h-20Z\"/><rect x=\"229\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"236\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"229\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"236\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"229\" y=\"74\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"236\" y=\"74\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M244 80V46h18V80Z\"/><path fill=\"var(--roof)\" d=\"M243 46l10-9 10 9v2h-20Z\"/><rect x=\"248\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"255\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"248\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"255\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"248\" y=\"67\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"255\" y=\"67\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M263 80V39h18V80Z\"/><path fill=\"var(--roof)\" d=\"M262 39l10-9 10 9v2h-20Z\"/><rect x=\"267\" y=\"44\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"274\" y=\"44\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"267\" y=\"52\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"274\" y=\"52\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"267\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"274\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M282 80V56h18V80Z\"/><path fill=\"var(--roof)\" d=\"M281 56l10-9 10 9v2h-20Z\"/><rect x=\"286\" y=\"61\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"293\" y=\"61\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"286\" y=\"69\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"293\" y=\"69\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"286\" y=\"77\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"293\" y=\"77\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M301 80V49h18V80Z\"/><path fill=\"var(--roof)\" d=\"M300 49l10-9 10 9v2h-20Z\"/><rect x=\"305\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"312\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"305\" y=\"62\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"312\" y=\"62\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"305\" y=\"70\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"312\" y=\"70\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M320 80V42h18V80Z\"/><path fill=\"var(--roof)\" d=\"M319 42l10-9 10 9v2h-20Z\"/><rect x=\"324\" y=\"47\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"331\" y=\"47\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"324\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"331\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"324\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"331\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M339 80V35h18V80Z\"/><path fill=\"var(--roof)\" d=\"M338 35l10-9 10 9v2h-20Z\"/><rect x=\"343\" y=\"40\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"350\" y=\"40\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"343\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"350\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"343\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"350\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M358 80V52h18V80Z\"/><path fill=\"var(--roof)\" d=\"M357 52l10-9 10 9v2h-20Z\"/><rect x=\"362\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"369\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"362\" y=\"65\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"369\" y=\"65\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"362\" y=\"73\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"369\" y=\"73\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M377 80V45h18V80Z\"/><path fill=\"var(--roof)\" d=\"M376 45l10-9 10 9v2h-20Z\"/><rect x=\"381\" y=\"50\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"388\" y=\"50\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"381\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"388\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"381\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"388\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M396 80V38h18V80Z\"/><path fill=\"var(--roof)\" d=\"M395 38l10-9 10 9v2h-20Z\"/><rect x=\"400\" y=\"43\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"407\" y=\"43\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"400\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"407\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"400\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"407\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M415 80V55h18V80Z\"/><path fill=\"var(--roof)\" d=\"M414 55l10-9 10 9v2h-20Z\"/><rect x=\"419\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"426\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"419\" y=\"68\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"426\" y=\"68\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"419\" y=\"76\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"426\" y=\"76\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--pave)\" d=\"M130 75h290v13H130z\"/><path stroke=\"#426768\" opacity=\".45\" d=\"M159 80h261m-252 0-5 5m50-5-3 5m145-5 4 5m39-5 5 5\"/>\n<g stroke=\"#264953\" fill=\"#314e53\" stroke-width=\"1.5\"><path d=\"M177 81h9l-3-7V37h-3v37Z\"/><path d=\"M175 27h13l-2 11h-9Z\" fill=\"var(--lamp)\"/><path d=\"M173 27l8-6 9 6zM181 22v-3m0 9v9\"/></g><circle class=\"moon\" fill=\"url(#0-light)\" cx=\"181\" cy=\"31\" r=\"21\"/>\n<ellipse cx=\"288\" cy=\"82\" rx=\"70\" ry=\"3\" fill=\"#122d42\" opacity=\".22\"/><g stroke=\"#225957\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path fill=\"var(--stone)\" d=\"M232 19h96v62h-96z\"/><path fill=\"var(--wall)\" d=\"M328 19l17 8v54h-17z\"/>\n<path d=\"M227 15h102l19 8v6l-20-6H227Z\" fill=\"#28736a\"/>\n<path fill=\"#359987\" d=\"M238 45h84v36h-84z\"/><path fill=\"url(#0-glass)\" d=\"M242 50h26v26h-26zm32 0h16v31h-16zm22 0h22v26h-22z\"/>\n<path d=\"M230 36h98l5 10H225Z\" fill=\"#fcf5dd\"/><path fill=\"#209e79\" stroke=\"none\" d=\"M230 36h10l-3 10h-12zm20 0h10l-1 10h-12zm20 0h10v10h-11zm20 0h10l2 10h-11zm20 0h10l4 10h-11z\"/>\n<path d=\"M230 47h100M243 68h24m30-4h21M281 50v30\" fill=\"none\"/>\n<path d=\"M236 26h29m28 0h29m-86 5h29m28 0h29\" stroke=\"#61987f\" stroke-width=\".9\"/>\n<path d=\"M231 18h95m4 0 14 6\" stroke=\"#71c7a6\"/><path stroke=\"#b37f5a\" stroke-width=\".8\" d=\"M330 29l13 5m-13-1 13 5m-13 9 13 5m-13 1 13 5\"/>\n<path fill=\"#1bbb84\" stroke=\"#fff9df\" stroke-width=\"2\" d=\"M273 17h11v7h7v10h-7v7h-11v-7h-7V24h7z\"/>\n<path d=\"M329 36h29v11\" fill=\"none\"/><path d=\"M350 41h8v5h5v8h-5v5h-8v-5h-5v-8h5z\" fill=\"#33cf96\"/>\n<path stroke=\"#effbf6\" stroke-width=\"2\" d=\"M246 61l7-7m0 9 9-9m38 6 6-7\"/>\n<path d=\"M252 67v-5h4v5m4 0v-7h4v7m40-4v-5h4v5\" fill=\"#f5ab63\" stroke-width=\"1\"/>\n</g>\n<g fill=\"#398975\"><path stroke=\"#6b5243\" stroke-width=\"3\" d=\"M386 81V48m-176 33V53\"/><circle cx=\"386\" cy=\"43\" r=\"15\"/><circle cx=\"209\" cy=\"50\" r=\"12\"/><circle cx=\"378\" cy=\"53\" r=\"11\"/><circle cx=\"394\" cy=\"51\" r=\"9\"/></g>\n<path d=\"M371 46q9-22 23-10m-193 15q4-14 14-8\" stroke=\"#82be82\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<path fill=\"#ce7857\" d=\"M219 70h15l-3 12h-9zM324 70h14l-2 12h-9Z\"/>\n<path fill=\"#3ba774\" d=\"M226 71q-15-12-5-10l4 5q0-18 5-1 10-11 3 6M330 71q-13-14-3-9 5-13 7 3 11-7 0 6\"/>\n<path d=\"M225 46h12q-1 6-6 5t-6-5\" fill=\"#128362\"/><path d=\"M237 46h12q-1 6-6 5t-6-5\" fill=\"#fff2cb\"/><path d=\"M249 46h12q-1 6-6 5t-6-5\" fill=\"#128362\"/><path d=\"M261 46h12q-1 6-6 5t-6-5\" fill=\"#fff2cb\"/><path d=\"M273 46h12q-1 6-6 5t-6-5\" fill=\"#128362\"/><path d=\"M285 46h12q-1 6-6 5t-6-5\" fill=\"#fff2cb\"/><path d=\"M297 46h12q-1 6-6 5t-6-5\" fill=\"#128362\"/><path d=\"M309 46h12q-1 6-6 5t-6-5\" fill=\"#fff2cb\"/><path d=\"M321 46h12q-1 6-6 5t-6-5\" fill=\"#128362\"/><g transform=\"translate(244 67)\"><rect y=\"-4\" width=\"3.3\" height=\"4\" rx=\".6\" fill=\"#11776b\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(249 67)\"><rect y=\"-5\" width=\"3.3\" height=\"5\" rx=\".6\" fill=\"#e89444\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(255 67)\"><rect y=\"-6\" width=\"3.3\" height=\"6\" rx=\".6\" fill=\"#e36b5f\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(261 67)\"><rect y=\"-7\" width=\"3.3\" height=\"7\" rx=\".6\" fill=\"#457abc\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(245 75)\"><rect y=\"-4\" width=\"3.3\" height=\"4\" rx=\".6\" fill=\"#11776b\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(251 75)\"><rect y=\"-5\" width=\"3.3\" height=\"5\" rx=\".6\" fill=\"#e89444\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(256 75)\"><rect y=\"-6\" width=\"3.3\" height=\"6\" rx=\".6\" fill=\"#e36b5f\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(263 75)\"><rect y=\"-7\" width=\"3.3\" height=\"7\" rx=\".6\" fill=\"#457abc\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(298 63)\"><rect y=\"-4\" width=\"3.3\" height=\"4\" rx=\".6\" fill=\"#11776b\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(303 63)\"><rect y=\"-5\" width=\"3.3\" height=\"5\" rx=\".6\" fill=\"#e89444\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(309 63)\"><rect y=\"-6\" width=\"3.3\" height=\"6\" rx=\".6\" fill=\"#e36b5f\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(314 63)\"><rect y=\"-7\" width=\"3.3\" height=\"7\" rx=\".6\" fill=\"#457abc\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(299 75)\"><rect y=\"-4\" width=\"3.3\" height=\"4\" rx=\".6\" fill=\"#11776b\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(305 75)\"><rect y=\"-5\" width=\"3.3\" height=\"5\" rx=\".6\" fill=\"#e89444\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g><g transform=\"translate(310 75)\"><rect y=\"-6\" width=\"3.3\" height=\"6\" rx=\".6\" fill=\"#e36b5f\"/><path d=\"M.6 -2h2\" stroke=\"white\" stroke-width=\".8\"/></g>\n<path d=\"M281 51v29M271 81h22m-25 2h28\" stroke=\"#2b5b54\" stroke-width=\"1.6\"/><path d=\"M279 64v5m5-5v5\" stroke=\"#fdf2d4\" stroke-width=\"1.4\"/>\n<rect x=\"275\" y=\"55\" width=\"13\" height=\"6\" rx=\"1\" fill=\"#176c59\"/><path d=\"M277 58h9\" stroke=\"#effbe4\" stroke-dasharray=\"2 1\"/>\n<path d=\"M239 52h30m26 0h25\" stroke=\"#1b5b56\" stroke-width=\"2\"/>\n<path d=\"M279 21v15m-8-7h16M354 44v12m-6-6h12\" stroke=\"#b2ffce\" stroke-width=\"2\"/>\n<g fill=\"#f3a268\"><circle cx=\"221\" cy=\"62\" r=\"2\"/><circle cx=\"231\" cy=\"65\" r=\"2\"/><circle cx=\"330\" cy=\"61\" r=\"2\"/></g>\n<path d=\"M385 75V48m0 15-9-8m9 3 9-11\" stroke=\"#5d503e\" stroke-width=\"2\" fill=\"none\"/>\n<g transform=\"translate(353 73)\" stroke-linejoin=\"round\" fill=\"none\"><ellipse cx=\"17\" cy=\"9\" rx=\"26\" ry=\"2\" fill=\"#18242c\" opacity=\".26\"/>\n<g stroke=\"#233d4a\" stroke-width=\"2\"><circle r=\"8\"/><circle cx=\"31\" r=\"8\"/></g>\n<path stroke=\"#eff5ec\" d=\"M0-6a6 6 0 1 0 .1 0m31 0a6 6 0 1 0 .1 0\"/>\n<path stroke=\"#d85a36\" stroke-width=\"2.1\" d=\"M0 0l11-12 5 12H0m16 0 10-12H11m20 12-6-17\"/>\n<path stroke=\"#233d4a\" stroke-width=\"1.6\" d=\"M22-17h7M7-14h8m-5 0 2 4m4 10 3 4h3\"/>\n<circle cx=\"16\" r=\"2.3\" fill=\"#233d4a\"/><path d=\"M29-16h10l-2 7h-7Z\" stroke=\"#704330\" fill=\"#eeb461\"/><path d=\"M31-13h6m-5 2h4\" stroke=\"#945a3b\"/></g>\n<path fill=\"var(--ground)\" d=\"M0 84h420v6H0z\"/><path stroke=\"#95c7b5\" stroke-width=\".8\" d=\"M0 85h420\"/></svg>\n";
const EN = {
  "ed_title": "Title",
  "ed_illustration": "Show illustration",
  "ed_illustration_theme": "Illustration theme",
  "ed_zoom": "Detail button",
  "theme_auto": "Automatic (follows the theme)",
  "theme_day": "Day",
  "theme_night": "Night",
  "zoom_in": "Show the full card",
  "zoom_out": "Back to the compact view",
  "ed_entity": "Entity",
  "until": "until {time}",
  "open": "Open",
  "closed": "Closed",
  "title": "Pharmacies",
  "all": "All",
  "access": "Wheelchair access",
  "near": "Nearby",
  "details": "Details",
  "map": "Map",
  "site": "Website",
  "favourite": "Favourite",
  "soon": "Closing soon",
  "reopens": "Opens {time}",
  "unknown": "Unknown",
  "rx": "Prescription dispensing",
  "note": "Regular hours only. On-call duty is not listed.",
  "empty": "No matching location."
};
// ── Card picker: light previews ──────────────────────────────────────────────
// Home Assistant's card picker builds a live preview of every card registered with `preview: true`, all at once and
// with no lazy loading. A preview here is drawn only once it scrolls into view: the picker calls getStubConfig() right
// before it creates the preview, which marks the next instance of that card; once connected under <hui-card-picker>,
// that instance holds Home Assistant's state (no render, no history, no animation) until it is visible. Anywhere else
// (a dashboard, the card editor) the card behaves as before. Editors and other elements are defined unchanged.
function pickerDefine(tag, Card, options) {
  const isCard = !tag.endsWith("-editor") && (typeof Card.getStubConfig === "function" || typeof Card.getConfigElement === "function");
  if (!isCard || typeof IntersectionObserver !== "function") return customElements.define(tag, Card, options);
  let marks = [];
  const lazy = class extends Card {
    static getStubConfig(...args) {
      marks.push(Date.now());
      return Card.getStubConfig ? Card.getStubConfig(...args) : {};
    }

    constructor() {
      super();
      const now = Date.now();
      marks = marks.filter((t) => now - t < 5000);
      if (marks.length) {
        marks.shift();
        this._plHold = true;
      }
    }

    set hass(hass) {
      if (this._plHold) this._plHass = hass;
      else super.hass = hass;
    }

    get hass() {
      return this._plHold ? this._plHass : super.hass;
    }

    connectedCallback() {
      if (!this._plHold) return super.connectedCallback?.();
      if (this.getRootNode()?.host?.localName !== "hui-card-picker") return this._plRelease();
      if (this._plIo) return;
      // A custom element is inline until its styles arrive: a block of a card's height keeps the cells apart, so
      // that only the previews actually on screen intersect.
      this.style.display = "block";
      this.style.minHeight = "120px";
      this._plIo = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && this._plRelease(), {
        rootMargin: "200px",
      });
      this._plIo.observe(this);
    }

    disconnectedCallback() {
      if (this._plHold) return;
      super.disconnectedCallback?.();
    }

    _plRelease() {
      this._plIo?.disconnect();
      this._plIo = null;
      this._plHold = false;
      this.style.display = "";
      this.style.minHeight = "";
      if (this._plHass !== undefined) super.hass = this._plHass;
      this._plHass = undefined;
      if (this.isConnected) super.connectedCallback?.();
    }
  };
  return customElements.define(tag, lazy, options);
}

const DEFAULTS={illustration:true,illustration_theme:"auto",zoom:true};
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const bundles=new Map([["en",EN]]);
const loading=new Map();
function words(hass,owner){
 const lang=(hass?.language||"en").split("-")[0];
 const key=hass?.language==="sr-Latn"?"sr-Latn":lang;
 if(bundles.has(key))return bundles.get(key);
 if(!/^(bg|cs|da|de|el|es|fr|hu|it|lv|nl|pl|pt|ro|ru|sk|sl|sr|sr-Latn|sv|uk)$/.test(key))return EN;
 if(!loading.has(key))loading.set(key,fetch(`/pharmacies_france/${key}.json?v=${VERSION}`).then(r=>r.ok?r.json():EN).catch(()=>EN).then(t=>bundles.set(key,t)));
 if(owner.pending!==key){
   owner.pending=key;
   loading.get(key).then(()=>{owner.pending=null;owner.render()});
 }
 return EN;
}
function header(cfg,t,title,subtitle,dark,mini,expanded,scene=SCENE){
 const plain=cfg.illustration===false||(mini&&!expanded);
 const button=mini&&cfg.zoom!==false?`<button class="expand" aria-expanded="${expanded}" aria-label="${esc(expanded?t.zoom_out:t.zoom_in)}">${expanded?"−":"＋"}</button>`:"";
 return `<header class="${plain?'plain':''}">${plain?'':scene}<i>✚</i><div><b title="${esc(title)}">${esc(title)}</b><small>${esc(subtitle)}</small></div>${button}</header>`;
}
class Shell extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>${CSS}</style><ha-card><article></article></ha-card>`;
  this.el=this.shadowRoot.querySelector('article');
  this.expanded=false;
  this.el.addEventListener("click",ev=>{
   if(ev.target.closest(".expand")){
    this.expanded=!this.expanded;
    this.render();
    this.el.querySelector('.expand')?.focus({preventScroll:true});
   }
  });
 }
 static getConfigElement(){
  const editor=document.createElement("pharmacies-france-card-editor");editor.mini=this===Mini;return editor;
 }
 setConfig(config){
  this.cfg={...DEFAULTS,...config};
  this.render();
 }
 set hass(h){this.h=h;this.render()}
 get hass(){return this.h}
 getCardSize(){return this.mini&&!this.expanded?1:5}
 get dark(){return this.cfg.illustration_theme==='night'||(this.cfg.illustration_theme!=='day'&&this.h.themes?.darkMode)}
 fill(html){
  const cls=this.dark?'shell dark':'shell';
  if(this.el.className!==cls)this.el.className=cls;
  if(this.last===html)return;
  this.last=html;
  const scroll=this.el.scrollTop, offset=this.el.querySelector("section")?.scrollTop||0;
  const opened=new Set([...this.el.querySelectorAll("details[open]")].map(d=>d.dataset.key));
  this.el.innerHTML=html;
  for(const d of this.el.querySelectorAll("details"))if(opened.has(d.dataset.key))d.open=true;
  this.el.scrollTop=scroll;if(offset&&this.el.querySelector("section"))this.el.querySelector("section").scrollTop=offset;
 }
}
function register(Full,Small){
 for(const [key,cls] of [['pharmacies-france-card-editor',Editor],['pharmacies-france-card',Full],['pharmacies-france-mini-card',Small]]){
  if(customElements.get(key))continue;
  pickerDefine(key,cls);
  if(cls!==Editor)(window.customCards??=[]).push({type:key,name:cls===Small?'Pharmacies France Mini':'Pharmacies France',preview:true,version:VERSION,documentationURL:'https://github.com/juju35/ha-pharmacies-france'});
 }
}

class Editor extends HTMLElement {
  render(){this._draw()}
  set hass(h) {
    this._hass = h;
    this._draw();
  }

  setConfig(config) {
    this._config = config;
    this._draw();
  }

  _draw() {
    if (!this._hass || !this._config) return;
    const t = words(this._hass,this);
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        this._changed(e.detail.value);
      });
    }
    this.form.computeLabel = (field) => t[`ed_${field.name}`] || field.name;
    this.form.schema = [
      { name: "entity", required: true, selector: { entity: { filter: { integration: "pharmacies_france", domain: "sensor" } } } },
      { name: "title", selector: { text: {} } },
      { name: "illustration", selector: { boolean: {} } },
      { name: "illustration_theme", selector: { select: { options: ["auto", "day", "night"].map((value) => ({ value, label: t[`theme_${value}`] })) } } },
      ...(this.mini ? [{ name: "zoom", selector: { boolean: {} } }] : []),
    ];
    this.form.hass = this._hass;
    this.form.data = { ...DEFAULTS, ...this._config };
  }

  // Only what differs from the defaults is written in the card's YAML.
  _changed(value) {
    const config = { ...this._config, ...value };
    for (const [key, v] of Object.entries(config)) {
      if (!(key in this._config) && (v === "" || v == null || v === DEFAULTS[key])) delete config[key];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

const SOURCE="https://www.data.gouv.fr/datasets/localisation-des-pharmacies-dans-openstreetmap";
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
class PharmacyCard extends Shell{
 static getStubConfig(h){
  return {entity:Object.keys(h?.states||{}).find(id=>h.states[id].attributes?.source===SOURCE)||"sensor.pharmacies_france"};
 }
 constructor(){
  super();
  this.filter='all';
  this.el.addEventListener('change',ev=>{this.filter=ev.target.value;this.render()});
  this.el.addEventListener('click',ev=>{
   const key=ev.target.closest('[data-favourite]')?.dataset.favourite;
   if(!key)return;
   this.favourite=this.favourite===key?'':key;
   try{localStorage.setItem(this.storageKey,this.favourite)}catch{}
   this.render();
  });
 }
 setConfig(cfg){
  this.storageKey='pharmacies-france:'+cfg.entity;
  try{this.favourite=localStorage.getItem(this.storageKey)}catch{}
  super.setConfig(cfg);
 }
 row(r,t){
  const time=r.next_change?new Date(r.next_change):null;
  const closing=r.status==='open'&&time&&time-Date.now()>0&&time-Date.now()<=1800000;
  const state=closing?t.soon:t[r.status]||t.unknown;
  const formatted=time&&Number.isFinite(+time)?time.toLocaleString(this.h.language,{weekday:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'}):'';
  const address=[r.address,r.hours].filter(Boolean).map(esc).join('<br>');
  const map='https://www.openstreetmap.org/?mlat='+encodeURIComponent(r.lat)+'&mlon='+encodeURIComponent(r.lon);
  const links=[link(map,t.map)];
  if(r.phone&&/^[+\d ().-]+$/.test(r.phone))links.push(link('tel:'+r.phone.replace(/[^+\d]/g,''),r.phone));
  if(/^https?:\/\//i.test(r.website))links.push(link(r.website,t.site));
  const fav=this.favourite===r.id;
  const services=[r.wheelchair==='yes'?t.access:'',r.dispensing==='yes'?t.rx:''].filter(Boolean);
  return `<div class="tile"><div class="flex"><b>${esc(r.name)}</b><em class="${closing?'close':r.status==='open'?'':'unknown'}">${esc(state)}</em></div>
  <small>${esc(Number(r.km).toLocaleString(this.h.language))} km ${formatted?' · '+esc((r.status==='open'?t.until:t.reopens).replace('{time}',formatted)):''}</small>
  <details data-key="${esc(r.id)}" ${fav?'open':''}><summary>${esc(t.details)} ${fav?'★':''}</summary>${address}
  <div class="service">${esc(services.join(' · '))}</div><div class="tags">${links.join(' · ')}</div>
  <button data-favourite="${esc(r.id)}" aria-pressed="${fav}">${fav?'★':'☆'} ${esc(t.favourite)}</button></details></div>`;
 }
 render(){
  if(!this.h||!this.cfg)return;
  const t=words(this.h,this),entity=this.h.states[this.cfg.entity];
  const rows=entity?.state==='unavailable'?[]:entity?.attributes?.locations||[];
  const items=rows.filter(r=>this.filter==='all'||(this.filter==='accessible'?r.wheelchair==='yes':r.status==='open'));
  items.sort((a,b)=>Number(b.id===this.favourite)-Number(a.id===this.favourite));
  const top=items.find(r=>r.status==='open')||items[0];
  const brief=this.mini&&!this.expanded;
  const sub=brief&&top?`${t[top.status]||t.unknown} · ${top.km} km`:entity?.attributes?.friendly_name||t.unknown;
  const title=this.cfg.title||(brief&&top?top.name:t.title);
  let scene=SCENE;
  if(!rows.some(r=>r.status==='open'))scene=scene.replaceAll('#1bbb84','#869d99').replaceAll('#b2ffce','#c3d4d0');
  const head=header(this.cfg,t,title,sub,this.dark,this.mini,this.expanded,scene);
  const select=['all','open','accessible'].map(k=>`<option value="${k}" ${k===this.filter?'selected':''}>${esc(k==='accessible'?t.access:t[k])}</option>`).join('');
  this.fill(head+(brief?'':`<section><div class="flex"><b>${esc(t.near)} · ${items.length}</b><select aria-label="${esc(t.near)}">${select}</select></div>
  ${items.map(r=>this.row(r,t)).join('')||`<p>${esc(!entity||entity.state==='unavailable'?t.unknown:t.empty)}</p>`}
  <p><small>${esc(t.note)}</small></p><small>${link(SOURCE,'MagOSM')} · © OpenStreetMap</small></section>`));
 }
}
class Mini extends PharmacyCard{mini=true}
register(PharmacyCard,Mini);

})();
