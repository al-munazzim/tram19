export const stops=['Hauptbahnhof','Karlsplatz (Stachus)','Lenbachplatz','Marienplatz (Theatinerstr.)','Nationaltheater','Kammerspiele','Maxmonument','Maximilianeum','Max-Weber-Platz','Ostbahnhof','Haidenauplatz','Baumkirchner Straße','Kreillerstraße','St.-Veit-Straße'];
const minutes=[0,2,4,6,8,10,12,14,16,21,23,29,32,33];
// Trigger points on the route, not building entrances. Eastbound view.
const places=[
[0,48.1402,11.5615,'Ausstieg','Alter Botanischer Garten','Ein Garten auf Wanderschaft','Geh vom Bahnhof über die Elisenstraße nach Norden zum Neptunbrunnen. Hier lag Münchens erster botanischer Garten. 1914 zogen die wissenschaftlichen Sammlungen nach Nymphenburg um.','Alter Botanischer Garten (München)'],
[1,48.1393,11.5656,'rechts','Karlstor','Ein Tor zur Altstadt','Schau über den Platz zu den zwei Türmen. Dazwischen stand einst ein viel höherer Mittelturm. Eine Explosion im Jahr 1857 zerstörte ihn – die heutige Verbindung ist ein späterer Ersatz.','Karlstor (München)'],
[2,48.1414,11.568,'links','Wittelsbacherbrunnen','Ein Stier und ein Wasserpferd','Am Rand des Maximiliansplatzes reiten zwei Figuren auf Tieren. Der Stier steht für die zerstörerische Kraft des Wassers, das Wasserpferd für seine lebensspendende Seite.','Wittelsbacherbrunnen (Lenbachplatz)'],
[3,48.1398,11.5758,'Ausstieg','Neues Rathaus','Ein Ritter geht zu Boden','Folge der Weinstraße etwa vier Minuten nach Süden zum Marienplatz. Im oberen Teil des Glockenspiels treten zwei Ritter an. Beim Turnier zur Fürstenhochzeit von 1568 gewinnt der bayerische Ritter.','Neues Rathaus (München)'],
[4,48.1396,11.579,'links','Nationaltheater','Oper hinter Tempelsäulen','Achte auf die beiden Dreiecksgiebel über der Säulenfront. Hier hörte das Publikum 1869 zum ersten Mal Wagners „Das Rheingold“. Der im Krieg zerstörte Bau öffnete 1963 wieder.','Nationaltheater München'],
[5,48.1384,11.583,'Ausstieg','Münchner Kammerspiele','Jugendstil hinter der Straßenfront','Auf der Südseite der Maximilianstraße führt der Zugang zum Schauspielhaus in den Innenhof. Der 1901 eröffnete Theatersaal versteckt sich hinter den Fassaden der Prachtstraße.','Münchner Kammerspiele'],
[6,48.1374,11.588,'beidseitig','Maxmonument','Der König auf der Säule','Die Gleise führen um das Denkmal für Maximilian II. Er gab der Straße ihren Namen. Unten am Sockel stehen vier Figuren für Frieden, Gerechtigkeit, Stärke und Weisheit.','Maxmonument'],
[7,48.1365,11.592,'beidseitig','Maximiliansbrücke','Die Isar in zwei Etappen','Schau beim Überqueren der Isar auf die Bäume zwischen den Flussarmen. Die Brücke nutzt die Nordspitze der Praterinsel als Zwischenstation. Am östlichen Hochufer steht das Maximilianeum.','Maximiliansbrücke'],
[7,48.136,11.5947,'Ausstieg','Maximilianeum','Parlament und Studenten-WG','Von der Haltestelle lohnt sich der Blick auf die lange Bogenfront Richtung Isar. Seit 1949 tagt hier der Bayerische Landtag. Zugleich wohnen im Haus Studierende der Stiftung Maximilianeum.','Maximilianeum'],
[8,48.1357,11.5986,'Ausstieg','Alte Pfarrkirche St. Johann Baptist','Die kleinere der beiden Kirchen','Geh zur Kirchenstraße in Haidhausen. Im alten Friedhof steht die kleine Vorgängerin der großen neugotischen Kirche am Johannisplatz. Die beiden tragen denselben Namen.','Alte Pfarrkirche St. Johann Baptist (Haidhausen)'],
[9,48.1274,11.604,'Ausstieg','Orleansplatz','Ein Stück Frankreich in Haidhausen','Nimm den Ausgang Orleansplatz. Von hier führen Straßen sternförmig ins Franzosenviertel. Die Namen erinnern an Orte des Deutsch-Französischen Kriegs von 1870/71.','Haidhausen'],
[10,48.13209,11.60963,'Ausstieg','Haidenauplatz','Wo früher die Züge hielten','Hier am Rand von Haidhausen liegt die Bahnstrecke nach Osten. Bevor der Ostbahnhof seinen heutigen Namen bekam, hieß er Bahnhof Haidhausen.','Bahnhof München Ost'],
[11,48.12838,11.63025,'Ausstieg','St. Michael','Ein Festsaal im alten Dorf','Südlich der Haltestelle steht die Kirche Sankt Michael in Berg am Laim. Hinter ihrer Fassade verbirgt sich ein prächtiger Rokokoraum. Johann Michael Fischer entwarf die Kirche für den Kölner Kurfürsten.','St. Michael (Berg am Laim)'],
[12,48.12588,11.64614,'Ausstieg','Kreillerstraße','Zwei Stockwerke Nahverkehr','Unter den Schienen der Tram fährt hier die U zwei. Ihre Verlängerung zur Messestadt wurde 1999 eröffnet. Auf dem früheren Flughafengelände in Riem entstand ein neuer Stadtteil.','U-Bahnhof Kreillerstraße'],
[13,48.12211,11.64223,'Haltestelle','St.-Veit-Straße','Willkommen in Berg am Laim','Willkommen bei Fensterplatz! Ihr seid an der Sankt-Veit-Straße, im Münchner Osten. Der Name Berg am Laim verrät, was hier unter den Füßen liegt: Lehm. Daraus formten die Ziegeleien früher die Bausteine für das wachsende München.','Berg am Laim']
];
export function plan(a,b){
 if(a===b)return null;
 const east=a<b;
 const legs=[`Tram 19 Richtung ${east?'St.-Veit-Straße':'Pasing Bf.'} bis ${stops[b]}`];
 const items=places.filter(([s])=>s>=Math.min(a,b)&&s<=Math.max(a,b)).map(([s,lat,lon,side,title,hook,text,wiki])=>({s,lat,lon,title,hook,text,wiki,audio:`audio/${Math.round(lon*100000)}.mp3`,radius:140,view:east?side:({links:'rechts',rechts:'links'}[side]||side)}));
 return {items:east?items:items.reverse(),legs,time:Math.abs(minutes[b]-minutes[a])};
}
