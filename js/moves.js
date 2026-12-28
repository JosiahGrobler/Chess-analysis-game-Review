// Four hundred attacks, each written out by hand, and no two alike (tools/moves.mjs proves it). A line is a name and what he does, blow by blow.
// First the way the blade goes: R from his right, L from his left, D down, U up, DR DL UR UL slantwise from there, T a thrust, B with the shield or the hilt. l = with the left hand.
// Then where it lands: hd head, nk neck, sR sL shoulders, aR aL arms, hR hL hands, ch chest, wa waist, hi hip, ft foot.
// Then how: ^.7 a leap that high, *1 whole turns, ~1.4 a slide over the floor from that far, >1.4 a rush, o90 round him by so many degrees, x right past him, ! head over heels, q the floor shakes, f only a feint, + held back a moment longer, <.1 so long after the last one.
const QUEEN = `
Silver Parting|R.nk
Twin Verdict|DRl.sR DL.sL
Moonrise|U.ch^.5 D.hd
Quiet Farewell|R.waX
Widow's Curtsey|R.ft Ll.nk
Four Winds|R.aL Ll.aR R.hi*1 L.nk
Falling Petal|D.sL^.9!
The Long Goodbye|T.ch<.1 Rl.nk+
Mirror Cut|UR.wa URl.wa
Needle and Thread|T.sR T.sL T.ch
Spun Silk|R.hi*2 L.nk*1
Crown Taker|DR.nk^.6
Scissor Step|Rl.wa R.wa
Swallow Turn|DR.sR U.aL
Falling Star|D.hd^1.1+
River Under Ice|R.ft~1.4 U.ch
Rose in Winter|T.ch L.aR DR.nk
Seven Steps|Rl.hR R.hL Rl.aR R.aL DL.sR DRl.sL T.ch
Night Swan|URl.hi^.6 DR.nk
Broken Mirror|DRl.aR DR.aL R.wa*1
Behind the Curtain|T.waX R.nk
Cold Embrace|Rl.sR<.02 R.sL
Circling Hawk|L.aRo80 R.nk
The Red Queen's Bow|D.ft U.ch^.4 R.nk*1
Whisper|T.nk
Glass Rain|DR.hd<.05 DRl.hd<.05 DR.sR<.05 DRl.sL<.05 D.ch
Half a Heartbeat|Rf UL.nk
Turning Tide|L.wa R.wa L.nk
Feather and Stone|Tl.sL D.hd^.8
Serpent's Kiss|T.hi UR.nk
Wheel of Thorns|R.aL*1 Rl.aR*1 D.hd
Cross of Ash|D.ch R.ch
Last Dance|R.hio-70 Ll.aR R.nk*2
Leaving the Table|Ll.hL Rl.hR T.chX
Cat's Cradle|URl.aR UL.aL DRl.nk
Lightfoot|T.ft^.3 T.hd^.5
Moth to Flame|T.ch>1.6
Double Eclipse|R.nk<.0 Rl.wa
Weeping Willow|DL.aR DL.wa DL.hi
Queen's Gambit|Rlf R.aL T.nk
Butterfly Knife|URl.sR DR.sR URl.nk
Skipping Stone|R.ft^.2 R.wa^.35 R.hd^.55
The Unkind Cut|UL.ch+
Silver Spiral|UR.hi*1^.5 DR.nk*1
Fan of Blades|DRl.sL R.sL URl.sL
Two Truths|T.sR<.0 Tl.sL
Low Sun|R.hi~1.2*1
Bird from the Hedge|U.hd~.8^.7
Morning Bell|D.sR D.sL Dl.hd
Stolen Breath|T.waf DLl.nk
Open Window|Ll.ch*1x
Black Ribbon|L.hio120 L.nk
Tumbling Dice|Dl.sL!^.8 R.wa
Ice Skater|Rl.hi~1.8 R.nk*1
Thousandth Night|T.ch<.0 Tl.ch<.0 T.nk<.0 Tl.nk<.0 R.nk
Velvet Hammer|Bl.ch D.hd^.4
Hundred Year Rose|URl.hi UR.wa DRl.sR DR.nk*1
Farthest Shore|L.nk>1.8x
Whirl of Autumn|R.wa*3
The Queen Is Not Amused|Bl.hd Rl.nk R.wa<.0`;
const KING = `
Royal Decree|D.hd+q.8
Harvest|R.wa
Oath Breaker|DR.sL
Kingfall|D.ch^.8q1
The Heavy Crown|DL.nk
Winter's Gate|L.wa R.wa
Lion's Rise|U.ch
Father's Lesson|R.hi D.hd
Raze|R.ft D.sR
Sunken Throne|T.ch+
Old Debt|DR.aL UL.aR
Iron Sunrise|UR.sL^.5
Long Shadow|R.nk~1.5
Three Sons|DR.sL DL.sR D.hd
Grey Tide|R.wa*1q.4
Splitting Oak|D.hdq.5 D.ch
Banner Down|DL.wa*1
March of Kings|T.wa>1.5 R.nk
The Quarrel Ends|L.nk+
Cleft Mountain|D.ch!^.9q1
Ploughshare|D.ft U.hd
Tithe|L.hR R.hL
Rampart|B.ch R.wa
Winter King|T.sL UR.nk
Stone of Judgement|Df R.nk
Falling Portcullis|D.sL^.6 D.sR^.4
Two Handed Truth|UL.hi DR.nk
Reaping Moon|R.hio60 R.nk
King's Highway|R.waX+
Broken Sceptre|DR.hR DL.hL T.ch
Thunder on the Moor|D.hd>1.8^.9q.9
The Unbent|T.hi T.ch T.nk
Heir to Nothing|DL.sR R.nk*1
Black Harvest|R.ft~1.6 L.wa
Final Word|D.nk+
Northern Gate|UR.wa DL.sR
Stag at Bay|U.wa T.ch
Longest Winter|L.hio-80 D.hd
Bitter Crown|B.hd D.sL
Full Circle|L.wa*2
Bones of the Hall|R.aL L.aR R.nk
King's Mercy|T.nk+
Shield Splitter|D.aL D.aR R.wa
Ember Watch|URf DL.nk
Slow Avalanche|DR.sL+ DR.wa+ D.hd+q1
Cold Hearth|UL.ch^.4
Wolf in the Fold|T.waX U.ch
Turn of the Age|R.ch*1 L.ch*1
No More Kings|R.nkX*1
Sword in the Stone|T.ft U.ch^.6 D.hdq.8`;
const PAWN = `
First Step|T.ch
Shield and Sting|B.ch T.wa
Short Work|R.hi
Little Giant|D.hd^.7
Under the Guard|U.waf T.nk
Ankle Biter|R.ft L.ft
Ladder|T.ft T.wa T.nk
Hedge Cutter|L.aR
Doorstop|B.ch>1.4
Stubborn as Stone|B.ch B.hd R.wa
Farmer's Luck|DR.sL B.ch
Hop and Chop|D.sR^.45
Weed Puller|U.hi^.3
Mud Slide|R.ft~1.5
Tin Soldier|R.aL T.ch
Eighth Rank|D.hd!^1
Bread Knife|L.wa T.hi
The Small Door|T.waX
Roof Beam|D.sL B.wa
Cart Wheel|R.wa!-^.6
Holdfast|B.hR R.hL
Rat Catcher|D.ft T.ch
Bucket and Rope|UR.hi DL.sR
Spinning Top|R.hi*2
Long Odds|T.nk>1.7^.4
Nail on the Head|T.hd^.6
Barn Door|B.sR L.sL
Turnip Harvest|U.ft B.ch D.hd
Three Quick Lies|T.chf T.waf R.nk
Milk Run|T.wa<.02 T.ch<.02 T.wa
Peasant's Crown|DL.nk^.5
Kitchen Quarrel|R.hR L.hL B.hd
Round the Well|L.hio90 T.ch
Old Boots|B.ft D.hd
En Passant|L.waX
Gate Crash|B.wa~1.3 U.ch
Woodcutter|DR.wa DR.hi
Small Mercy|T.sL R.nk
Up the Stairs|R.ft^.2 T.wa^.3 D.hd^.6
Promotion|U.ch^.6 R.nk*1`;
const ROOK = `
Hammerfall|D.hdq1
Gate Breaker|R.wa
Landslide|DR.sLq.6
Anvil|D.ch+q1.2
Tower's Answer|L.wa
Undermine|U.wa
Falling Bell|D.hd^.7q1.2
Millstone|R.wa*1
Quarry Song|R.hi L.wa
Deep Foundation|D.ftq1.4
Earthshaker|D.ft^.8q1.5
Uppercut of the Mountain|U.hd^.4
Battering Ram|T.ch>1.5
Long Pendulum|R.hi~1.3
Side Door|L.aRx
Two Tolls|D.sLq.5 D.sRq.5
Grindstone|R.wa*2
Drawbridge|D.chq.8 U.hd
The Slow Yes|R.nk+
Buttress|T.wa R.ch
Cornerstone|DL.sRq.6
Rubble Maker|DR.sL DL.sR
Breakwater|L.hi R.ch
Hard Rain|D.hdq.3 D.hdq.6 D.hdq.9
Ox Turn|L.wa*1
Kicked Door|T.ch+
Siege Engine|D.hd>1.9^1q1.4
Cellar Stairs|D.hdq.4 D.waq.5 D.ftq.8
Wrecking Swing|R.chx
Stone Uppercut|UR.nk
Crooked Arch|UL.sR
Knee Breaker|R.ft
Falling Chimney|DL.nk^.6q.9
Weight of Years|DR.wa+q.8
Old Bridge Down|R.ft D.hdq1
Bell and Clapper|L.hd R.hd
Smith's Rhythm|D.sLq.3 D.chq.3 R.wa
Shove and Shatter|B.ch D.hdq1
Wall Walker|B.ch>1.2 R.wa
Cartwheel of Stone|D.hd!^1q1.3
Backhand of the Keep|L.nk+
Rolling Boulder|R.hi~1.7*1
Hollow Drum|T.ch T.ch
Clean Sweep|R.ft*1
Crushing Tithe|DR.hR DL.hLq.6
Avalanche Gate|DR.nk^.9q1.2
Tilted Tower|UL.wa DR.sLq.7
Four Walls|R.wa L.wa R.nk L.nk
Moat Jump|D.sR^1.1>1q1.1
Mason's Mark|T.nk D.hdq.7
Slab|D.ch^.3q.9
Iron Weather|R.sL*1 D.hdq1
Great Wheel|U.ch*1
Stamp of the Guild|D.nk+q.7
Granite Handshake|R.hL L.hR
Crossbeam|L.sL
Lintel|D.sLx
Tower Turning|R.hio90
Long Way Round|L.wao-100
Broken Stair|U.hi^.3 D.hdq.7
Bulwark|B.hd B.ch R.hi
Fault Line|D.ft~1.2q1.2
The Floor Remembers|D.ftq.9 U.ch^.5
Catapult|U.wa+
Thrown Gate|UR.hi*1
Dropped Keystone|D.nk^1.2q1.5
Sledge|R.aL
Double Doors|R.ch<.3 L.ch
Post and Pile|D.sR+q.6 D.sR+q.9
Forgotten Bell|R.hdf L.hd
Dam Burst|T.wa>1.8 U.hd
Millrace|L.ft R.hi U.ch
Weather Vane|L.nk*2
Ballast|DL.hiq.8
Pressed Wine|D.hd^.5q.6 D.ch^.5q1
Stubborn Wall|Df T.ch
Heavy Curtain|DL.sR+ R.wa
Ridge Pole|UR.aL L.aR
Stone's Throw|U.hix
Cracked Bell|L.hd*1q.3
Pile Driver|D.hd!-^.7q1.3
Shoulder of the Hill|B.sL R.nk
Barrow Door|L.ch+
Ten Ton Bow|D.wa+q1 U.nk
Hearth Breaker|R.wa~1 D.hdq1
Mill Wheel|D.sL!^.8q.8 D.chq1
Undertow|L.ft~1.4
Snapped Pillar|R.ft L.nk
Rook Takes|DR.ch>1.4q.7
Buried Echo|D.ftq.4 D.ftq.7 D.ftq1.1
Tremor|D.hiq.9
Forge Heart|U.ch R.ch D.hdq.9
Hinge|L.wax R.wa
Winter Demolition|DR.sL*1q.8
Sinking Tower|T.hi D.sLq.8
Grave Digger|U.ft U.hd^.4
King's Road Paved|D.ch~1.6q1.1
End of the Wall|R.nkx+
Crushed Velvet|T.sR T.sL R.wa*1
Last Stone|D.hd*1^.9q1.5`;
const KNIGHT = `
Lance Home|T.ch>1.8
Over the Hedge|D.hd^.9
L-Shaped Farewell|T.wao90 R.nk
Fork|T.sR T.sL
Tilt|T.chX
Horsefall|D.ch^1.1>1.2q1
Splinter|T.nk+
Hoof and Iron|B.ch T.ch
Wild Hunt|R.nk>1.6x
Rearing|U.ch^.7
Spur|T.hi
Three Leaps|T.wa^.3 T.ch^.45 D.hd^.8
Long Reach|T.hd
Butt and Blade|L.hd T.ch
Sweep the Lists|R.ft
Steeplechase|T.nk^1>1.5
Turnabout|R.wa*1 T.ch
Spitted|T.wa~1.6
Reins Loose|T.ch T.wa T.ch T.nk
Broken Lance|DR.sL
Tournament's End|L.nk R.nk
Pike Wall|T.ft U.ch
Night Rider|T.chX R.nk
Bridle|L.aR T.sL
High Gate|D.sR^.8 T.hi
Whirlwind Lance|R.hi*2
Gallows Hop|D.nk^1.3
Cut the Corner|T.sLo-90
Second Wind|T.wa>1.2 T.ch>1
Hay Fork|U.hi^.4 D.hd
Stirrup Cut|UR.wa
Lone Charge|T.hd>2x
Kicking Mule|B.hi D.sL
Weathercock|L.wa*1 R.nk
Under and Up|T.ft~1.2 U.hd^.5
Needle's Eye|T.chf T.nk
Farrier|D.ft D.hdq.6
Silver Bit|T.hR T.hL T.ch
Saddle Roll|T.ch!^.7
Moor Crossing|R.ft~1.8 T.nk
Hunter's Knot|UL.aR UR.aL T.ch
Bolt from Horseback|D.hd>1.6^1.1!
Marsh Light|L.hio70 T.nk
Unseated|U.wa T.ch
Hammer and Hoof|D.sL^.5q.6 D.sR^.5q.6
Pennant|R.sL L.sR R.nk
Ride By|R.wax L.nkx
Horseshoe|R.hio170
Ditch and Bank|T.hi^.4 T.hd^.7
Checkered Past|L.ft R.wa L.nk T.ch`;
// Light, from far away: name | what it's made of | how he calls it | what comes. (spells.js knows the shapes.)
const BISHOP = `
Heaven's Answer|storm|sky|sky,1
Three Judgements|storm|sky|sky,3,.5
Vesper Bell|gold|stamp|pillar,1
Candle Rain|gold|sky|rain,12
Cold Psalm|frost|stamp|spikes,7,line
Ember Rosary|magma|sweep|orb,5,fan
Penance|shade|draw|pull,1
Thorn Garden|wind|stamp|spikes,9,ring
Slow Star|magma|sky|meteor,1,1.1
Choir of Blades|gold|sweep|blades,6,ring
White Chain|storm|point|chain,4
Hail Mary|frost|sky|rain,24
Lantern Bearer|gold|hurl|orb,1,arc
Storm in a Chalice|storm|stamp|cage,8
Winter Rose|frost|scoop|vortex,2
Burning Bush|magma|stamp|pillar,3,row
Black Halo|shade|sky|halo,1
Pilgrim's Road|gold|stamp|crawl,1
Fork of Heaven|storm|point|ray,3,fan
Weight of Sin|shade|sky|lift,1
Sandal of Fire|magma|sweep|wave,2
Open Hand|wind|thrust|ray,1
Falling Choir|gold|sky|spear,5,above
Judgement Seat|storm|sky|sigil,1+sky,1
Frozen Vow|frost|point|spikes,5,cage
Ash Wednesday|magma|scoop|vortex,3
Midnight Mass|shade|stamp|sigil,1+pillar,1
Turning Page|wind|sweep|blades,3,flat
Votive|magma|hurl|orb,3,arc
Cathedral|frost|stamp|spikes,12,line
Lightning Rod|storm|hurl|spear,1,throw+sky,1
Bell, Book and Candle|gold|stamp|halo,1+pillar,1
Crow Feathers|shade|sweep|spear,7,fan
Second Sunrise|gold|sky|meteor,1,.7+halo,1
Whispering Gallery|wind|sweep|wave,3
Broken Vow|shade|draw|pull,1+blades,2,cross
Icicle|frost|point|spear,1,throw
Seven Candles|magma|sweep|pillar,7,ring
Stained Glass|gold|point|blades,4,cross
Rolling Thunder|storm|sky|sky,6,.3
Dust to Dust|wind|scoop|lift,1+wave,1
Confession|shade|point|chain,2+halo,1
Frostbite|frost|thrust|ray,2,twin
Hellmouth|magma|stamp|sigil,1+spikes,8,ring
Shepherd's Crook|gold|draw|pull,1+pillar,1
Silent Order|shade|sky|rain,16+halo,1
Blue Hour|storm|scoop|vortex,1+sky,1
Kindling|magma|point|chain,3+pillar,1
Snow Blind|frost|sweep|wave,1+rain,10
Guardian Spears|gold|sky|spear,6,ring
Relic|gold|hurl|orb,1,straight
Stormbird|storm|sweep|spear,3,fan+sky,2,.4
Autumn Mass|wind|sky|rain,8+vortex,1
Nine Lashes|shade|sweep|blades,9,ring
Comet|frost|hurl|meteor,1,.5
Three Kings|gold|sky|meteor,3,.45
Tolling|storm|stamp|wave,2+sky,1
Grave Lights|shade|scoop|orb,7,ring
Scripture|gold|point|ray,1+sigil,1
Unholy Ground|shade|stamp|crawl,3
Winter Fence|frost|stamp|cage,6+spikes,4,cage
Heretic's Fire|magma|stamp|crawl,1+pillar,2,row
Northern Lights|wind|sky|blades,5,flat
Crown of Lightning|storm|sky|halo,1+sky,3,.3
Vow of Stone|gold|stamp|spikes,3,line+lift,1
Broken Hymn|shade|thrust|ray,4,fan
Eye of the Needle|storm|thrust|ray,1+chain,1
Sleet|frost|sky|rain,30+wave,1
Coal Walker|magma|stamp|pillar,5,row
Tide of Souls|shade|sweep|wave,2+orb,3,ring
Compass Rose|wind|stamp|spear,4,ring
Morning Star|gold|hurl|orb,1,arc+wave,1
Bottled Storm|storm|draw|cage,8+halo,1
Ice Saints|frost|sky|spear,3,above+spikes,6,ring
Smoke and Psalms|shade|scoop|vortex,2+blades,2,cross
Fever Dream|magma|sweep|orb,4,ring+pillar,1
Last Rites|gold|sky|sigil,1+spear,8,above
Static Prayer|storm|point|chain,6
Bitter Wind|wind|thrust|blades,7,flat
Rose Window|gold|sky|sigil,1+blades,8,ring
Funeral Bell|shade|stamp|wave,1+lift,1
Firebrand|magma|thrust|spear,2,throw
White Noise|storm|sweep|ray,5,fan+cage,5
Glacier|frost|stamp|spikes,16,ring
Three Hail Marys|gold|hurl|orb,3,straight
Vulture's Turn|shade|sky|vortex,3+meteor,1,.6
Weathervane Prayer|wind|scoop|vortex,1
Trial by Fire|magma|sky|cage,7+pillar,1
Trial by Water|frost|scoop|wave,3+lift,1
Trial by Lightning|storm|sky|cage,9+sky,2,.2
Censer|magma|sweep|orb,2,ring
Threshing Floor|gold|sweep|blades,2,flat+rain,6
Buried Bell|storm|stamp|crawl,5
Dark Lantern|shade|draw|orb,6,fan+pull,1
Hoarfrost|frost|scoop|spikes,10,line+blades,1,flat
Prodigal|gold|draw|pull,1+meteor,1,.8
Four Horsemen|magma|sky|spear,4,throw+wave,1
Ladder of Heaven|storm|sky|sky,5,0
Final Blessing|gold|stamp|sigil,1+halo,1+meteor,1,1
Amen|shade|sky|sigil,1+rain,20+sky,1`;

const DIR = { R: [0, -1], L: [0, 1], D: [-1, 0], U: [1, 0], DR: [-0.72, -0.7], DL: [-0.72, 0.7], UR: [0.72, -0.7], UL: [0.72, 0.7] }, PART = { hd: 'head', nk: 'neck', sR: 'shR', sL: 'shL', aR: 'armR', aL: 'armL', hR: 'handR', hL: 'handL', ch: 'chest', wa: 'waist', hi: 'hip', ft: 'foot' };
export function blow(t) {
  const m = /^(DR|DL|UR|UL|[RLDUTB])(l?)(f?)(?:\.(..))?(.*)$/.exec(t); if (!m) throw new Error(`attack: ${t}`); const [, dir, left, feint, at, rest] = m, o = { dir, part: PART[at] || 'chest', x: {} }; if (dir === 'T') o.thrust = 1; else if (dir === 'B') o.bash = 1; else [o.uy, o.uz] = DIR[dir]; if (left) o.left = 1; if (feint) o.x.feint = 1; let r = rest; const eat = (re, f) => { const q = re.exec(r); if (q) { r = r.replace(q[0], ''); f(q[1]); } };
  eat(/>(-?[\d.]+)/, (v) => { o.x.charge = +v; }); eat(/<([\d.]+)/, (v) => { o.gap = +v; }); eat(/\^([\d.]+)/, (v) => { o.x.leap = +v; }); eat(/\*(\d)/, (v) => { o.x.spin = +v; }); eat(/~([\d.]+)/, (v) => { o.x.slide = +v; }); eat(/o(-?\d+)/, (v) => { o.x.round = (+v * Math.PI) / 180; }); eat(/!(-?)/, (v) => { o.x.flip = v ? -1 : 1; }); eat(/q([\d.]*)/, (v) => { o.x.quake = +v || 0.6; }); eat(/[xX]/, () => { o.x.past = 1; }); eat(/\+/, () => { o.slow = 1; }); eat(/f/, () => { o.x.feint = 1; }); if (r) throw new Error(`attack: ${t} (${r})`); return o;
}
export const SETS = { sword: 'Sword', hammer: 'Hammer', magic: 'Magic', lance: 'Lance' };
const cut = (text) => text.trim().split('\n').map((l) => l.split('|'));
/** All four hundred. { id: 1..400, name, set, type: whose it is, blows } or, for magic, { el, cast, forms }. */
export const MOVES = [];
for (const [text, type, set] of [[QUEEN, 'q', 'sword'], [KING, 'k', 'sword'], [PAWN, 'p', 'sword'], [ROOK, 'r', 'hammer'], [BISHOP, 'b', 'magic'], [KNIGHT, 'n', 'lance']]) for (const l of cut(text)) { const o = { id: MOVES.length + 1, name: l[0], type, set }; if (set === 'magic') { o.el = l[1]; o.cast = l[2]; o.forms = l[3].split('+').map((f) => { const [k, n, p] = f.split(','); return { k, n: +n, p: p === undefined || Number.isNaN(+p) ? p : +p }; }); } else o.blows = l[1].split(' ').map(blow); MOVES.push(o); }
export const byId = (id) => MOVES[id - 1];
const OF = {}; for (const m of MOVES) { (OF[m.type] ||= []).push(m.id); (OF[m.set] ||= []).push(m.id); } OF.all = MOVES.map((m) => m.id);
export const listOf = (k) => OF[k] || OF.all;
/** A bag: everything in it comes out once, in no order, before anything comes back. And it's remembered, so tomorrow goes on where today stopped. */
const bags = {};
export function draw(k, dice = Math.random, ok = null) {
  const b = (bags[k] ||= read(k)); for (let go = 0; go < 2; go++) { if (!b.length) { b.push(...listOf(k)); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(dice() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } } for (let i = b.length - 1; i >= 0; i--) if (!ok || ok(byId(b[i]))) { const [id] = b.splice(i, 1); keep(k, b); return byId(id); } if (ok) b.length = 0; } return byId(listOf(k)[0]);
}
const read = (k) => { try { const l = JSON.parse(localStorage.getItem(`moves-${k}`) || '[]'), all = new Set(listOf(k)); return Array.isArray(l) ? l.filter((x) => all.has(x)) : []; } catch { return []; } }, keep = (k, b) => { try { localStorage.setItem(`moves-${k}`, JSON.stringify(b)); } catch { /* no room: then it starts again tomorrow */ } };
export const left = (k) => (bags[k] ||= read(k)).length;
