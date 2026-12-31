import {stops,plan} from './route.mjs?v=manual1';
const clean=s=>s.toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const aliases={'Alter Botanischer Garten':['botanischer garten'],Karlstor:['stachus'],Wittelsbacherbrunnen:['brunnen'],'Neues Rathaus':['rathaus','glockenspiel'],Nationaltheater:['oper','rheingold'],Maximilianeum:['landtag'],Maximiliansbrücke:['isar'],'St. Michael':['michael'],'St.-Veit-Straße':['berg am laim','lehm','sankt veit']};
const unknown='Das weiß ich aus den Tourdaten nicht. Frag mich nach einem Ort, dem nächsten Halt oder der Blickrichtung.';
export function answer(question,tour,index){
 const q=clean(question), here=tour.items[index], end=tour.items.at(-1);
 if(!q||/preis|eintritt|kostet|offnungszeit|geoffnet|verspat|wetter|restaurant|abfahrt/.test(q))return unknown;
 if(/nachst|kommt danach|kommt dann/.test(q)){
  const next=tour.items.slice(index+1).find(p=>p.s!==here.s);
  return next?`Nächster Halt: ${stops[next.s]}. ${next.hook}.`:'Du bist am Ziel der Tour.';
 }
 if(/wo (bin|sind)|welcher halt$/.test(q))return `Ausgewählter Halt: ${stops[here.s]}. Thema: ${here.title}.`;
 const all=plan(0,stops.length-1).items;
 const matches=name=>` ${q} `.includes(` ${clean(name)} `);
 const hit=all.find(p=>matches(p.title))||all.find(p=>aliases[p.title]?.some(matches))||all.find(p=>matches(stops[p.s].split(' (')[0]));
 const target=hit&&tour.items.find(p=>p.title===hit.title);
 if(hit&&!target)return `${hit.title} liegt außerhalb der gewählten Tour. Halt: ${stops[hit.s]}. ${hit.text}`;
 if(/wie viele|wieviele|wie weit|wie lang|minuten|noch bis/.test(q)){
  const dest=target||end, delta=tour.items.indexOf(dest)-index;
  if(!target&&!/ziel|fahrt|tour|noch$|noch zu fahren/.test(q)&&!/(halte|stationen).*noch$/.test(q))return unknown;
  if(delta<0&&dest.s!==here.s)return `${stops[dest.s]} liegt bereits hinter dir.`;
  const n=Math.abs(dest.s-here.s);
  return n?`Bis ${stops[dest.s]}: ${n} ${n===1?'Halt':'Halte'}, etwa ${plan(here.s,dest.s).time} Minuten laut Tourplan.`:'Das ist dein aktueller Halt.';
 }
 if(/welche linie|wohin|fahrtrichtung|umsteigen/.test(q))return tour.legs.join('. ');
 const p=target||here;
 if(/seite|schauen|blick|aussteig|links|rechts|wo ist|wo liegt/.test(q)){
  if(!target&&!/\b(hier|dort|dieses|das hier)\b|^(auf welcher seite|wohin schauen|links oder rechts)$/.test(q))return unknown;
  const view={links:'Schau in Fahrtrichtung links.',rechts:'Schau in Fahrtrichtung rechts.',beidseitig:'Schau auf beide Seiten.',Ausstieg:'Dafür lohnt sich der Ausstieg.'};
  return `${p.title} · Halt ${stops[p.s]}. ${view[p.view]||'Eine bestimmte Blickrichtung ist nicht angegeben.'}`;
 }
 if(/berg am laim|lehm/.test(q)&&/warum|wieso|name|heisst|bedeut/.test(q))return '„Laim“ steht für Lehm. Die Ziegeleien in Berg am Laim verarbeiteten ihn zu Ziegeln für München.';
 if(/landtag/.test(q))return all.find(x=>x.title==='Maximilianeum').text;
 if(/isar/.test(q))return all.find(x=>x.title==='Maximiliansbrücke').text;
 if(!target&&!/hier|dieses|daruber|erzahl mir mehr|was sehe|was gibt es zu sehen/.test(q))return unknown;
 if(/wann|welchem jahr/.test(q)&&!/[0-9]{4}/.test(p.text))return unknown;
 return `Aus der Tour zu „${p.title}“: ${p.text}`;
}
