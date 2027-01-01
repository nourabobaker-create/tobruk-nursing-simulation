/* Original lightweight recognition art. Not operating diagrams. */
(()=>{const old=window.atlasArt;
const p=(d,a='')=>`<path d="${d}" ${a}/>`;
const r=(x,y,w,h,f='#dce8df',rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const c=(x,y,rr,f='#eaf0e4')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}"/>`;
const t=(x,y,s,z=16)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="#214d3c" stroke="none" font-family="Arial">${s}</text>`;
const wheel=(x,y,rad=17)=>c(x,y,rad,'#526c60')+c(x,y,rad-6,'#f7f7ee');
const board=r(45,32,231,169,'#fdfcf3',4)+r(36,195,249,12,'#9eb6a5',2)+r(64,56,80,53,'#d8e9db',3)+r(168,56,82,53,'#eddbb4',3)+r(64,129,80,50,'#e8dfcf',3)+r(168,129,82,50,'#d5e5e8',3);
const caseKit=r(66,83,192,128,'#507d67',15)+p('M120 81V56H198V81','fill="none" stroke-width="10"')+r(144,108,35,72,'#fcf8e7',2)+r(125,127,73,34,'#fcf8e7',2);
// Both frames share a three-quarter view so students can compare their feet.
const frameView=(x,label,frontWheels)=>`<g transform="translate(${x} 0)" direction="ltr">
  ${p('M20 169L30 76Q32 68 39 73L61 87Q66 90 66 97L62 194 M94 159L99 65Q100 57 107 61L129 74Q134 77 134 85L140 184','fill="none" stroke="#67867a" stroke-width="6"')}
  ${p('M28 107L64 127 M99 96L135 117 M65 112L135 101 M64 128L136 117','fill="none" stroke="#8da99d" stroke-width="4"')}
  ${p('M36 72L53 82 M105 61L122 70','stroke="#385b50" stroke-width="8"')}
  ${r(15,165,11,10,'#365a4c',2)}${r(89,155,11,10,'#365a4c',2)}
  ${frontWheels ? wheel(62,193,9)+wheel(140,183,9) : r(57,189,11,10,'#365a4c',2)+r(135,179,11,10,'#365a4c',2)}
  ${t(81,228,label,23)}
</g>`;
const shapes={
 'oral-syringe': `<g direction="ltr">
   ${r(44,100,207,54,'#f7f9f2',3)}
   ${p('M44 104L32 119H15V135H32L44 150Z','fill="#a8d8df"')}
   <rect x="45" y="102" width="99" height="50" fill="#a8d8df" stroke="none"/>
   ${r(151,120,139,14,'#bdcfc5',2)}${r(287,102,10,49,'#819c8e',4)}
   <rect x="144" y="102" width="12" height="50" fill="#32554b" stroke="none"/>
   ${r(247,89,7,76,'#c0d2c7',3)}
   ${Array.from({length:11},(_,i)=>p('M'+(44+20*i)+' 101 v'+(i%2?10:18),'stroke="#274e47"')).join('')}
   ${[0,1,2,3,4,5].map(i=>t(44+40*i,90,String(i),17)).join('')}
   ${t(218,65,'mL',18)}
   ${p('M144 181V159m-4 6 4-6 4 6','fill="none" stroke="#335e52"')}
 </g>`,
 'walking-frame-pair':frameView(0,'A',false)+frameView(160,'B',true),
 'exam-penlight': `
   <g direction="ltr">
     ${p('M68 116L20 98V160L68 141Z','fill="#fbefbd" stroke="none"')}
     ${r(70,111,198,36,'#7eaa9b',15)}
     ${r(65,109,28,40,'#4b7768',5)}
     <ellipse cx="67" cy="129" rx="5" ry="16" fill="#fff5c9"/>
     ${p('M252 113V99Q252 94 245 94H192Q185 94 185 102','fill="none" stroke="#487063" stroke-width="5"')}
     ${p('M65 148L48 171','fill="none"')}${t(44,195,'1',23)}
     ${p('M153 148V175','fill="none"')}${t(153,199,'2',23)}
     ${p('M216 91V69','fill="none"')}${t(216,59,'3',23)}
   </g>`,
 'inhaler-spacer': `
   <g direction="ltr">
     ${r(30,67,22,57,'#bccbc4',5)}
     ${p('M23 89H59V122H83V145H30Q23 145 23 138Z','fill="#6b9f99"')}
     ${r(75,121,12,25,'#dae6dd',3)}
     ${p('M121 96Q166 95 220 107Q242 111 254 119V147Q231 159 203 162L121 170Z','fill="#deeee8"')}
     ${r(110,95,14,75,'#75a69d',5)}
     <ellipse cx="110" cy="133" rx="5" ry="14" fill="#465d54"/>
     ${r(249,117,12,32,'#7ba39b',3)}
     ${p('M261 122L289 126V141L261 145Z','fill="#c1dbd3"')}
     ${p('M70 176L81 148 M106 83L109 114 M278 100V122','fill="none" stroke="#526e60"')}
     ${c(67,188,12)}${c(105,70,12)}${c(278,87,12)}
     ${t(67,193,'1',15)}${t(105,75,'2',15)}${t(278,92,'3',15)}
   </g>`,
 'otoscope': `
   <g direction="ltr">
     ${r(165,100,34,115,'#91aea4',11)}
     ${p('M171 148h22 M171 155h22 M171 162h22 M171 169h22 M171 176h22','stroke="#678a7e"')}
     ${r(160,101,43,17,'#57756a',4)}
     ${p('M133 66Q152 48 183 45L206 45Q218 46 220 59L223 90Q224 102 211 106L179 110Q158 109 147 94L132 88Z','fill="#698779"')}
     ${p('M134 65L142 91L77 86L74 78Z','fill="#394e48"')}
     ${p('M74 78l3 8','stroke="#a8bdb2" stroke-width="3"')}
     <ellipse cx="218" cy="75" rx="10" ry="28" transform="rotate(-6 218 75)" fill="#bdd9db"/>
     ${p('M84 51L100 72 M250 51L228 66 M232 174L200 166','fill="none" stroke="#526e60"')}
     ${c(78,42,12)}${c(260,44,12)}${c(244,178,12)}
     ${t(78,47,'1',15)}${t(260,49,'2',15)}${t(244,183,'3',15)}
   </g>`,
 'jp-bulb-drain': `
   <g direction="ltr">
     ${p('M42 90C92 105 81 39 119 39C151 39 151 90 174 90H181V104','fill="none" stroke="#65958b" stroke-width="9"')}
     ${p('M42 90C92 105 81 39 119 39C151 39 151 90 174 90H181V104','fill="none" stroke="#d4eae1" stroke-width="4"')}
     ${p('M177 112C173 127 154 136 151 160C146 189 165 207 192 209C221 211 240 193 238 167C237 143 215 129 210 112Z','fill="#e5eee7"')}
     ${p('M155 174Q176 169 197 176T234 176C231 196 215 205 192 204C170 202 158 192 155 174Z','fill="#e4b8a5" stroke="none"')}
     ${r(172,103,46,12,'#9bb9ac',4)}${r(177,97,9,8,'#aac7bf',2)}
     ${r(199,94,12,10,'#a8bfb5',2)}${r(195,88,20,8,'#709080',3)}
     ${p('M66 57L75 78 M258 173H235 M242 71L214 89','fill="none" stroke="#526e60"')}
     ${c(60,48,11)}${c(271,173,11)}${c(252,63,11)}
     ${t(60,53,'1',14)}${t(271,178,'2',14)}${t(252,68,'3',14)}
   </g>`,
 'single-point-cane': `
   <g direction="ltr">
     ${r(79,41,12,163,'#becfc7',4)}
     ${p('M57 34Q52 31 54 26Q57 21 65 22L112 28Q121 29 121 36Q121 43 113 43L90 40L84 48L76 45L73 38Z','fill="#52685e"')}
     ${p('M76 194H94L97 211Q86 215 73 211Z','fill="#505d56"')}
     ${p('M98 207L129 180','fill="none" stroke-dasharray="4 4"')}
     ${c(172,153,31,'#65756c')}${c(253,153,31,'#65756c')}
     ${p('M153 142l19 -10 19 10 M149 152l23 -12 23 12 M149 162l23 -12 23 12 M156 169l16 -9 16 9','fill="none" stroke="#d1ded4" stroke-width="3"')}
     ${t(172,207,'A',20)}${t(253,207,'B',20)}
   </g>`,
 'graduated-medicine-cup': `
   <g direction="ltr">
     ${p('M89 37H231V207Q231 216 222 216H98Q89 216 89 207Z','fill="#f4f7ed"')}
     ${p('M92 118H228V206Q228 212 221 212H99Q92 212 92 206Z','fill="#afd9df" stroke="none"')}
     ${p('M92 118H228','stroke="#337687" stroke-width="2"')}
     ${[5,10,15,20].map((value,i)=>p('M136 '+(172-36*i)+'h34')+t(194,177-36*i,value,16)).join('')}
     ${p('M151 190h19 M151 154h19 M151 118h19 M151 82h19','fill="none" stroke="#24483c" stroke-width="3"')}
     ${t(195,53,'mL',14)}
     ${r(84,32,152,8,'#c8d9cb',3)}
     ${p('M61 218H259','stroke="#84998a"')}
   </g>`,
 'volume-incentive-spirometer': `
   <g direction="ltr">
     ${p('M196 180C237 224 275 206 265 154L251 101','fill="none" stroke="#749c93" stroke-width="10"')}
     ${p('M196 180C237 224 275 206 265 154L251 101','fill="none" stroke="#d3e7de" stroke-width="6"')}
     ${p('M245 103L238 80L254 73L260 99Z','fill="#a8ccd0"')}
     ${r(47,27,164,174,'#e3f0eb',13)}
     ${r(67,43,63,143,'#fafaf0',5)}
     ${r(68,120,61,13,'#649775',0)}
     ${r(178,61,20,98,'#f4f5eb',7)}
     ${c(188,108,6,'#7da8ae')}
     ${p('M173 95h7 M173 122h7','fill="none"')}
     ${[0,500,1000,1500,2000].map((value,i)=>p('M123 '+(180-30*i)+'h12')+t(155,184-30*i,value,12)).join('')}
     ${t(154,43,'mL',13)}
     ${p('M54 83L66 90L54 97Z','fill="#c36d32" stroke="#894820"')}
     ${r(40,196,181,15,'#8eb3a0',6)}
   </g>`,
 'peak-flow-meter': `
   <g direction="ltr">
     ${r(63,80,238,92,'#d4e7dc',26)}
     ${p('M26 103H49L68 94V156L49 148H26Z','fill="#a6c9ca"')}
     ${r(18,101,12,49,'#82aeb1',4)}
     ${r(82,93,207,64,'#faf9ee',8)}
     ${p('M94 125H277 M98 125v-8 M132 125v-8 M166 125v-8 M200 125v-8 M234 125v-8 M268 125v-8','fill="none"')}
     ${[100,200,300,400,500,600].map((v,i)=>t(98+34*i,111,v,12)).join('')}
     ${p('M200 125l-9 15h18Z','fill="#a44026" stroke="#81351e"')}
     ${t(130,149,'L/min',13)}
   </g>`,
 'cannula':`<g transform="rotate(-18 160 125)">${r(82,104,129,39,'#d7ebe5',5)}${r(131,76,42,97,'#88b4c9',5)}${r(138,107,87,32,'#eaf4ed',4)}${p('M224 119H284 M224 129H281','stroke="#a2b6b0" stroke-width="3"')}${r(63,109,20,29,'#f5f5eb',2)}</g>`,
 'tourniquet':`${p('M90 76C259 8 287 194 165 205C63 218 47 122 91 92','fill="none" stroke="#528685" stroke-width="22"')}${r(61,63,68,51,'#304f48',5)}${r(79,75,33,25,'#c8d6bd',3)}`,
 'giving-set':`${p('M162 20V51','stroke-width="5"')}${r(141,48,43,74,'#e4f1eb',10)}${p('M145 82H180V115H145Z','fill="#b5d8cf" stroke="none"')}${p('M162 122V145C161 218 256 225 247 148C241 103 201 185 231 220','fill="none" stroke="#91b5b0" stroke-width="5"')}${r(194,149,32,43,'#e8dcb8',4)}${r(223,213,17,21,'#75a3a1',2)}`,
 'stopcock':`${r(52,111,218,38,'#ddeee5',5)}${r(141,79,42,126,'#ddeee5',5)}${c(162,131,32,'#f1f8ed')}${p('M162 133V69 M161 111H208','stroke="#4c91ad" stroke-width="16"')}${r(48,102,29,56,'#edf3eb',3)}${r(248,105,30,48,'#edf3eb',3)}${r(132,184,58,26,'#edf3eb',3)}`,
 'kidney-dish':`${p('M73 71C109 43 137 70 160 91C182 113 216 62 250 81C305 117 249 219 160 219C81 220 23 120 73 71Z','fill="#b6cac2"')}${p('M79 89C116 67 133 91 158 111C189 129 219 83 245 99C278 129 232 193 163 193C98 193 51 126 79 89Z','fill="#e4ece7"')}`,
 'specimen-pot':`${r(109,60,105,153,'#e8f0e5',14)}${r(102,42,119,35,'#558b84',7)}${r(119,108,84,64,'#fffdef',3)}${p('M129 123H190 M129 140H190 M129 157H175','stroke="#9cae9d"')}`,
 'urine-bag':`${p('M165 13C244 6 278 55 223 77H171','fill="none" stroke="#a5bcae" stroke-width="5"')}${r(82,74,161,124,'#f3f2dc',6)}${p('M85 153H240V195H85Z','fill="#e2cd88" stroke="none"')}${p('M164 198V224H182','fill="none" stroke-width="5"')}${p('M116 77V192 M109 99H124 M109 122H124 M109 145H124 M109 169H124','stroke="#8f9e87"')}${p('M105 77V60H136 M189 60H220V77','fill="none" stroke-width="4"')}`,
 'catheter':`${p('M63 198C47 134 62 47 137 51C253 54 258 133 202 141C148 147 126 105 133 83','fill="none" stroke="#b89d70" stroke-width="10"')}${p('M62 198L42 229 M62 198L87 218','fill="none" stroke-width="8"')}${r(24,221,27,15,'#dcceb0',3)}${r(80,210,24,15,'#d1dfcd',3)}${c(133,93,16,'#d9c6a0')}`,
 'feeding-tube':`${p('M65 53C271 28 300 179 168 205C65 221 34 150 102 124C164 101 179 151 230 168','fill="none" stroke="#baae83" stroke-width="6"')}${r(45,38,44,31,'#8975a8',4)}${p('M109 126l-5 -10 M122 122l-4 -9 M137 121l-1 -9','stroke-width="3"')}`,
 'yankauer':`${p('M59 199L102 152L185 91Q220 69 251 77','fill="none" stroke="#b0ccc3" stroke-width="16"')}${p('M59 199L101 152L185 91Q220 69 251 77','fill="none" stroke="#edf7f1" stroke-width="7"')}${c(257,78,17,'#c7ded5')}${p('M75 174l14 10','stroke="#55857b" stroke-width="4"')}`,
 'clamp':`${c(91,194,21,'none')}${c(152,204,21,'none')}${p('M99 173L211 45L224 51L127 166 M146 181L194 87L221 61','fill="none" stroke="#7c9e90" stroke-width="8"')}${c(145,133,7,'#d1ded3')}`,
 'needle-holder':`${c(101,194,21,'none')}${c(158,199,21,'none')}${p('M113 175L197 73 M147 178L200 91','fill="none" stroke="#7c9e90" stroke-width="9"')}${r(188,59,18,44,'#a2b8ad',2)}${p('M166 53Q224 38 229 83','fill="none" stroke-width="2"')}`,
 'wheelchair':`${wheel(123,175,49)}${wheel(235,210,16)}${p('M87 170V61H70 M88 75H181V155H223L236 198H263','fill="none" stroke="#668574" stroke-width="9"')}${r(91,75,76,78,'#749b89',7)}${r(108,151,109,20,'#749b89',5)}${p('M148 114H203V153 M215 173L233 211','fill="none" stroke-width="7"')}`,
 'stretcher':`${r(40,101,235,47,'#c0d7c5',10)}${r(44,84,59,21,'#f9f6e8',7)}${p('M54 149H266 M86 153L236 212 M240 152L96 212','fill="none" stroke-width="8"')}${wheel(85,218,15)}${wheel(245,218,15)}${p('M83 101V72H248V101','fill="none" stroke-width="5"')}`,
 'slide-sheet':`${p('M38 81L213 47L282 163L93 211Z','fill="#73a3a6"')}${p('M57 71L222 59L269 154L97 188Z','fill="#a9cacc"')}${p('M89 97Q144 155 221 102','fill="none" stroke="#d9eeea" stroke-width="4"')}`,
 'transfer-board':`${p('M45 163L223 62Q238 54 249 70L272 113Q278 128 264 138L91 226Q77 235 65 219L41 181Q36 169 45 163Z','fill="#d4ba85"')}${p('M75 173l26 -14 M226 98l23 -13','stroke="#786d56" stroke-width="8"')}`,
 'hoist':`${p('M153 203V39L239 79V96 M72 210L153 198L252 217','fill="none" stroke="#749184" stroke-width="11"')}${p('M151 155L207 68','fill="none" stroke="#9caf9d" stroke-width="7"')}${p('M205 109H273 M236 96V110','fill="none" stroke-width="5"')}${p('M207 111L220 160Q236 176 253 161L270 111','fill="#a3c2bb"')}${wheel(70,222,11)}${wheel(253,230,11)}${r(118,126,24,39,'#436c5d',4)}`,
 'sling':`${p('M101 53Q156 24 215 53L234 126L210 203L170 166L156 200L133 167L98 204L79 126Z','fill="#8bb6b2"')}${p('M96 66L66 21 M216 65L248 21 M107 177L75 227 M204 177L239 227','stroke="#486e62" stroke-width="7"')}${p('M99 101Q158 122 215 101','fill="none" stroke="#d4e7da" stroke-width="3"')}`,
 'standing-aid':`${p('M75 218H251 M103 206V104 M225 211V98 M101 104L185 46H244V94','fill="none" stroke="#708c7f" stroke-width="9"')}${r(92,124,104,35,'#729a88',8)}${r(73,196,174,15,'#bed2bf',4)}${wheel(82,226,10)}${wheel(246,226,10)}`,
 'transfer-belt':`${p('M58 91Q162 49 259 91V143Q160 188 58 143Z','fill="#98b2b0"')}${r(134,88,50,65,'#486962',4)}${r(146,102,27,35,'#cbdace',2)}${p('M77 102V137 M218 105V139','stroke="#f2f1df" stroke-width="9"')}`,
 'walker':`${p('M65 222L89 53H190L227 222 M189 54L252 85L279 222 M82 99H203 M203 101H255','fill="none" stroke="#9cb2a3" stroke-width="9"')}${p('M90 53H134 M221 71L252 85','stroke="#486f59" stroke-width="14"')}${r(55,214,20,15,'#426253',3)}${r(217,214,20,15,'#426253',3)}${r(270,213,18,15,'#426253',3)}`,
 'adjustable-bed':`${p('M43 128L111 87L154 144L241 131L280 152','fill="none" stroke="#8fab95" stroke-width="22"')}${p('M46 156H278 M71 157V209 M253 157V209','fill="none" stroke-width="8"')}${wheel(72,218,13)}${wheel(253,218,13)}${p('M38 93V165 M285 111V169','stroke-width="7"')}`,
 'board':board,
 'handover':`${r(123,71,87,125,'#f8f5e9',5)}${r(143,62,46,18,'#a9bda8',4)}${c(71,72,24,'#c8b398')}${c(265,73,24,'#c8b398')}${p('M32 167V125Q70 91 108 125V167','fill="#75a197"')}${p('M226 167V125Q264 91 299 125V167','fill="#7d96a2"')}${p('M139 112H191 M139 136H191 M139 160H183','stroke="#93a893" stroke-width="4"')}`,
 'firstaid':caseKit,
 'aed':`${r(80,50,167,169,'#e0ebdc',20)}${r(103,75,120,57,'#3c7062',6)}${t(161,112,'AED',27)}${p('M162 145L141 173H162L151 201L183 166H165L178 145Z','fill="#d4b56c" stroke="none"')}${p('M247 165Q294 130 292 80','fill="none" stroke-width="4"')}${r(270,42,32,45,'#d0ded4',5)}`,
 'crash-cart':`${r(57,56,207,148,'#d2dfd0',5)}${r(49,40,223,20,'#839e8a',4)}${[76,115,154].map((y,i)=>r(69,y,180,32,['#76988b','#c4b48a','#aabac0'][i],3)+p(`M142 ${y+15}H180`,'stroke="#f8f9ed" stroke-width="4"')).join('')}${wheel(82,220,14)}${wheel(240,220,14)}`,
 'bvm':`${p('M57 113H85 M235 128H274','stroke-width="12"')}${p('M86 91Q161 39 231 95Q260 127 230 157Q160 207 89 157Q61 129 86 91Z','fill="#9bc2b9"')}${p('M103 93Q134 130 103 164 M130 80Q163 130 130 178 M166 74Q200 130 166 183 M200 82Q232 130 200 173','fill="none" stroke="#d1e5d9" stroke-width="3"')}${p('M274 115L301 101L312 152L281 144Z','fill="#cadfd5"')}`,
 'suction':`${r(60,104,144,103,'#bfd0c0',10)}${c(104,137,23,'#faf9ec')}${p('M104 137l11 -12','stroke-width="3"')}${r(211,90,64,114,'#edf2de',10)}${r(205,79,76,21,'#6b9587',3)}${p('M235 80V53H119V104 M256 81C300 24 313 73 302 154','fill="none" stroke="#a4bba9" stroke-width="5"')}${r(143,149,40,24,'#507b66',5)}`,
 'ventilator':`${r(63,39,184,125,'#d7e4d5',12)}${r(78,53,130,83,'#254d43',5)}${p('M85 105h14l10 -25 17 37 15 -29 13 13h38','fill="none" stroke="#a1d7be" stroke-width="3"')}${c(228,126,10,'#8ca798')}${p('M133 164V214 M94 219H196','stroke-width="9"')}${p('M247 92C303 50 301 185 253 186 M248 123C275 96 283 178 253 186','fill="none" stroke="#9ebdc0" stroke-width="8"')}${wheel(93,225,9)}${wheel(196,225,9)}`,
 'heart-monitor':`${r(49,42,224,167,'#d4e2d0',13)}${r(65,58,192,117,'#25493d',5)}${p('M75 130H112l9 -23 13 43 19 -66 17 48h24l8 -22 12 23h34','fill="none" stroke="#a6d9b7" stroke-width="4"')}${c(229,191,7,'#719888')}`,
 'home':`${p('M43 120L160 34L277 120','fill="none" stroke="#6b917c" stroke-width="15"')}${p('M67 111V220H253V111L160 52Z','fill="#dfe7d2"')}${r(137,143,46,76,'#8eaa94',3)}${r(89,125,29,36,'#f8f5e4',3)}${r(203,125,29,36,'#f8f5e4',3)}`,
 'comfort':`${p('M64 182Q103 143 150 175L167 183Q191 148 219 166L273 139Q290 136 282 151L225 205Q189 231 145 212L64 207Z','fill="#d2b994"')}${p('M162 132C98 99 127 45 162 72C195 44 228 93 162 132Z','fill="#91b0a0" stroke="none"')}${p('M91 36L106 57 M224 34L212 55 M159 22V47','stroke="#b5a478" stroke-width="3"')}`
};
window.atlasArt=id=>shapes[id]?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" role="img" aria-label="رسم توضيحي مبسط / Schematic illustration" focusable="false"><g stroke="#577563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[id]}</g></svg>`:old(id);
})();
