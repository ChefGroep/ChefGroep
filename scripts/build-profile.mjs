import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function build(d){
 const files={};const p=d.projects;const link=x=>`${d.source}/${x.slug}`;
 const by=s=>p.find(x=>x.slug===s);
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const palette=dark=>dark?{bg:"#1B1A19",ink:"#F0EEEB",muted:"#B9B3AC",line:"#514C46",paper:"#252321",accent:"#8AB4FF",soft:"#293B56"}:{bg:"#F7F6F5",ink:"#191919",muted:"#5C5853",line:"#D2CCC5",paper:"#FFFFFF",accent:"#1D5FD6",soft:"#E7EDF9"};
 const mark=`<path d="M5 15.2a1.8 1.8 0 0 1 1.2-1.7L10 12v17.2a1.8 1.8 0 0 1-1.2 1.7L5 32V15.2Z" fill="#103D3B"/><path d="M15 9.2a1.8 1.8 0 0 1 1.2-1.7L20 6v23.2a1.8 1.8 0 0 1-1.2 1.7L15 32V9.2Z" fill="#176857"/><path d="M25 5.2a1.8 1.8 0 0 1 1.2-1.7L30 2v23.2a1.8 1.8 0 0 1-1.2 1.7L25 28V5.2Z" fill="#AE4E32"/>`;
 const txt=(x,y,s,size,fill,extra="")=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;
 const rect=(x,y,w,h,fill,stroke="none",rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
 const line=(path,stroke,width=1)=>`<path d="${path}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const svg=(title,desc,w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc>${body}</svg>\n`;
 const group=(font,body)=>`<g font-family="${font}">${body}</g>`;
 const sans="General Sans, Arial, sans-serif", serif="Instrument Serif, Georgia, serif", mono="IBM Plex Mono, monospace";
 const cardDefs=[
 {id:"opencodex",slug:"opencodex",index:"01",headline:"Your models.",sub:"One gateway.",label:"MODEL ACCESS",kind:"gateway"},
 {id:"commander",slug:"chefgroep-commander",index:"02",headline:"Execute",sub:"with boundaries.",label:"DISTRIBUTED EXECUTION",kind:"execution"},
 {id:"orchestra",slug:"Smart-load-orchestra",index:"03",headline:"Place work.",sub:"Move capacity.",label:"WORKLOAD ORCHESTRATION",kind:"orchestra"},
 {id:"pi",slug:"pi-agent-orchestrator",index:"04",headline:"One session.",sub:"A team of agents.",label:"PI AGENT ECOSYSTEM",kind:"agents"}];
 for(const dark of [false,true]){
  const c=palette(dark), suffix=dark?"-dark":"";
  let nodes="";
  for(let row=0;row<7;row++)for(let col=0;col<7;col++) {
   const on=(row===3||col===3||row===col&&row>0&&row<6||row+col===6&&row>0&&row<6);
   nodes+=circle(727+col*34,102+row*34,on?6:2.5,on?c.accent:c.line);
  }
  let tracks=line("M727 204H931M829 102V306M761 136L897 272M897 136L761 272",c.line,1.2);
  let hero=rect(.5,.5,999,429,c.bg,c.line,13)+line("M40 87H960M40 348H960M681 103V331",c.line);
  hero+=rect(40,26,48,48,"#F7F6F5",c.line,6)+`<g transform="translate(44 30) scale(1.12)">${mark}</g>`;
  hero+=group(sans,txt(104,58,"ChefGroep",31,c.ink,'font-weight="600"')+txt(960,57,"GROEPONLINE / ENGINEERING",17,c.muted,'text-anchor="end" font-weight="500"')+txt(43,321,"First-party infrastructure for agentic software engineering.",22,c.muted));
  hero+=group(serif,txt(39,176,"Make agents",87,c.ink,'letter-spacing="-2"')+txt(42,270,"work.",100,c.ink,'font-style="italic" letter-spacing="-2"'));
  hero+=tracks+nodes+group(mono,txt(829,330,"CONCEPT / AGENT NETWORK",12,c.muted,'text-anchor="middle"'));
  const labels=["MODEL ACCESS","ORCHESTRATION","EXECUTION","VERIFICATION"];
  labels.forEach((s,i)=>{const x=42+i*232;hero+=group(mono,txt(x,376,`0${i+1}`,13,c.muted))+group(sans,txt(x,403,s,18,c.ink,'font-weight="500"'));if(i>0)hero+=line(`M${x-13} 365V408`,c.line);});
  files[`assets/chefgroep-profile-banner${suffix}.svg`]=svg("ChefGroep — Make agents work.","GroepOnline Engineering. First-party infrastructure for agentic software engineering. Model access, orchestration, execution, verification.",1000,430,hero);
  for(const card of cardDefs){
   let body=rect(.5,.5,999,219,c.bg,c.line,10)+line("M28 49H970M637 64V194",c.line);
   body+=group(mono,txt(30,32,card.index+" / "+card.label,16,c.muted)+txt(970,32,"CHEFGROEP / PORTFOLIO",13,c.muted,'text-anchor="end"'));
   body+=group(serif,txt(30,112,card.headline,58,c.ink,'letter-spacing="-1"')+txt(32,177,card.sub,52,c.ink,'font-style="italic" letter-spacing="-0.5"'));
   const dot=(x,y)=>circle(x,y,5,c.accent);
   if(card.kind==="gateway"){
    for(let i=0;i<3;i++){body+=rect(678,72+i*49,38,24,c.paper,c.line,4)+line(`M716 ${84+i*49}H747L784 133`,c.line,2);}
    body+=rect(784,111,70,44,c.soft,c.accent,5)+group(mono,txt(819,139,"ocx",18,c.accent,'text-anchor="middle"'))+line("M854 133H887",c.accent,2)+rect(887,101,76,64,c.paper,c.line,5);
    for(let i=0;i<3;i++)body+=line(`M900 ${116+i*16}H949`,c.muted,2);
   }else if(card.kind==="execution"){
    body+=rect(753,66,118,47,c.soft,c.accent,5)+group(mono,txt(812,95,"MCP",18,c.accent,'text-anchor="middle"'))+line("M812 113V138M715 138H908M715 138V155M812 138V155M908 138V155",c.line,2);
    for(const x of [678,775,871])body+=rect(x,155,74,40,c.paper,c.line,5)+line(`M${x+12} 168L${x+22} 175L${x+12} 182M${x+30} 182H${x+57}`,c.accent,2);
   }else if(card.kind==="orchestra"){
    for(let i=0;i<5;i++)body+=rect(681+i*55,72,38,25,c.paper,c.line,4);
    body+=line("M700 97V116H920V97M755 97V116M810 97V139M865 97V116",c.line,2);
    body+=rect(762,139,96,28,c.soft,c.accent,4)+group(mono,txt(810,158,"DISPATCH",12,c.accent,'text-anchor="middle"'));
    for(let i=0;i<3;i++)body+=line(`M810 167V177H${717+i*93}V183`,c.line,2)+rect(679+i*93,183,76,20,c.paper,c.line,3);
   }else{
    body+=rect(679,109,75,48,c.soft,c.accent,5)+group(mono,txt(716,139,"PI",18,c.accent,'text-anchor="middle"'));
    for(let i=0;i<3;i++){let y=83+i*50;body+=line(`M754 133H780L818 ${y}`,c.line,2)+rect(818,y-15,145,30,c.paper,c.line,4)+dot(835,y)+line(`M849 ${y}H949`,c.muted,2);}
   }
   files[`assets/${card.id}-cover${suffix}.svg`]=svg(`${by(card.slug).name}: ${card.headline} ${card.sub}`,`Concept illustration for ${by(card.slug).name}. ${by(card.slug).description}`,1000,220,body);
  }
 }
 const picture=(id,alt)=>`<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="assets/${id}-dark.svg">\n  <img src="assets/${id}.svg" alt="${esc(alt)}" width="1000">\n</picture>`;
 const cover=(card)=>`<a href="${link(by(card.slug))}">\n${picture(card.id+"-cover",by(card.slug).name+": "+card.headline+" "+card.sub)}\n</a>\n`;
 const project=x=>`**[${x.name}](${link(x)})** · ${x.description}${x.site?" [Website / package]("+x.site+").":""}${x.demo?" [See it in action]("+x.demo+").":""}`;
 let readme=picture("chefgroep-profile-banner","ChefGroep. Make agents work. GroepOnline Engineering.")+`\n\n# ChefGroep Engineering\n\n**First-party infrastructure for agentic software engineering.** Built in the Netherlands under [GroepOnline](${d.source}): local-first model gateways, bounded distributed execution, ephemeral workload orchestration and a modular operator toolkit for Pi.\n\n[Website](https://chefgroep.online) · [GroepOnline Org](${d.source}) · [Project catalog](docs/projects.md) · [Quick start](#quick-start) · [Engineering principles](#engineering-principles)\n\n## Infrastructure & runtimes\n\n`;
 for(const card of cardDefs.slice(0,3)){readme+=cover(card)+"\n"+project(by(card.slug))+"\n\n";}
 const extraRuntime=p.filter(x=>x.group==="runtime"&&!cardDefs.some(c=>c.slug===x.slug));
 if(extraRuntime.length){
  for(const x of extraRuntime)readme+=`- ${project(x)}\n`;
  readme+="\n";
 }
 readme+="## The Pi ecosystem\n\n"+cover(cardDefs[3])+"\n"+project(by("pi-agent-orchestrator"))+"\n\nTurn any Pi session into an operator cockpit, a coordinated swarm or a durable mission. Each package is independently maintained — adopt only what fits your workflow.\n\n";
 for(const x of p.filter(x=>x.group==="pi"&&x.slug!=="pi-agent-orchestrator"))readme+=`- ${project(x)}\n`;
 readme+=`\n## Quick start\n\n**Run a local-first model gateway** — review the [OpenCodex prerequisites](${d.source}/opencodex#get-started), then install:\n\n\`\`\`sh\n${by("opencodex").install}\n\`\`\`\n\n**Extend an existing Pi installation** — pick the packages you need (check each README for version requirements):\n\n| Goal | Install with Pi |\n| --- | --- |\n| Coordinate subagents, swarms & worktrees | \`${by("pi-agent-orchestrator").install}\` |\n| Turn your terminal into an operator cockpit | \`${by("pi-wishcraft").install}\` |\n| Inspect sessions, tools & runtime state | \`${by("pi-control").install}\` |\n| Run durable, resumable missions | \`${by("pi-missions").install}\` |\n| Search code & files with a Rust core | \`${by("pi-tools").install}\` |\n| Route Codex accounts with quota visibility | \`${by("openai-pi").install}\` |\n\n## Design, factory & distribution\n\n`;
 for(const x of p.filter(x=>x.group==="design"))readme+=`- ${project(x)}\n`;
 readme+=`\n## Engineering principles\n\n- **Evidence before claims.** Verify the exact revision. Keep source, published artifacts and live runtime behavior strictly separate.\n- **Control before autonomy.** Explicit capabilities, bounded execution, auditable decisions and recoverable handoffs.\n- **Composition over lock-in.** Local-first where it fits, stable interfaces between components and clear ownership of state.\n- **Interfaces as instruments.** The [Signaal design language](${d.source}/design-system) favors calm surfaces, high-signal telemetry and visible proof.\n\n## Explore GroepOnline\n\nBrowse the [full public catalog](docs/projects.md), explore [GroepOnline public repositories](https://github.com/orgs/GroepOnline/repositories?type=public), or open any repository README for licensing, setup and contribution details.\n\n<sub>ChefGroep is the engineering profile for GroepOnline. Covers are conceptual illustrations, not runtime screenshots. Public source availability does not establish production availability or an open-source license.</sub>\n`;
 files["README.md"]=readme;
 let doc="# Public project catalog\n\nCurated from public, non-archived GroepOnline repositories. The catalog is not a service-status page. A public repository does not imply an open-source license, production availability, or compatibility with every other project. Refer to each repository for current terms and instructions.\n\n";
 for(const [g,title] of [["runtime","Infrastructure and runtimes"],["pi","Pi ecosystem"],["design","Design, factory and distribution"]]){doc+=`## ${title}\n\n`;for(const x of p.filter(x=>x.group===g)){doc+=`### [${x.name}](${link(x)})\n\n${x.description}\n\nStack: ${x.stack}.${x.site?" [Website or package]("+x.site+").":""}${x.demo?" [Demo or project evidence]("+x.demo+").":""}\n\n${x.install?"Documented install: `"+x.install+"` (check prerequisites in the repository).\n\n":""}`;}}
 doc+="[Back to ChefGroep Engineering](../README.md)\n";
 files["docs/projects.md"]=doc;return files;
}
const d = JSON.parse(fs.readFileSync(path.join(root, 'catalog/projects.json'), 'utf8'));
const ids = d.projects.map(x => x.slug.toLowerCase());
if (d.schema !== 1 || new Set(ids).size !== ids.length || d.projects.some(x => !/^[a-zA-Z0-9-]+$/.test(x.slug) || !['runtime','pi','design'].includes(x.group) || !x.name || !x.description)) throw new Error('Invalid catalog');
const check = process.argv.includes('--check');
let changed = [];
for (const [name, content] of Object.entries(build(d))) {
 const file = path.join(root, name);
 if (check) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) changed.push(name); }
 else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content); }
}
if (changed.length) { console.error('Regenerate profile: ' + changed.join(', ')); process.exit(1); }
console.log((check ? 'Verified' : 'Generated') + ' profile for ' + d.projects.length + ' projects');
