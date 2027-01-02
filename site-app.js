
/* PakGharTV — a family-friendly client for official YouTube uploads.
   No copyrighted video is hosted here. Favourites are stored only on this device. */
(() => {
'use strict';
const CHANNELS = [
 {id:'lollywoodcinema',name:'LollywoodCinema',handle:'LollywoodCinema',category:'movies',genre:'Classic Pakistani Movies',initials:'LC',colors:['#2d8b6b','#bf9b64'],description:'Publisher-managed Pakistani cinema: classics, Urdu and Punjabi films.'},
 {id:'lollywoodclassics',name:'Lollywood Classics',handle:'lollywoodclassics',category:'movies',genre:'Classic Pakistani Movies',initials:'LC',colors:['#306d6e','#b79d74'],description:'Classic Pakistani movie publishers; full-length uploads checked automatically.'},
 {id:'movieboxmovies',name:'MovieboxMovies',handle:'movieboxmovies',category:'movies',genre:'Classic Pakistani Movies',initials:'MB',colors:['#2d8b6b','#bf9b64'],description:'Pakistani full films and classic Lollywood from Moviebox.'},
 {id:'aryfilms',name:'ARY Films',handle:'ARYFilms',category:'movies',genre:'Pakistani films & TV movies',initials:'ARY',colors:['#e87166','#863444'],description:'Full-length films and movie-length editions uploaded by ARY Films.'},
 {id:'drmmovies',name:'Pakistani Movies by DRM',handle:'pakistani_movies',category:'movies',genre:'Pakistani films & TV movies',initials:'DRM',colors:['#c8a87b','#74536b'],description:'Pakistani feature films and full-length TV films from this movie publisher channel.'},
 {id:'hum',name:'HUM TV',handle:'HUMTV',category:'dramas',initials:'HUM',colors:['#ba779f','#6145ad'],description:'Full Pakistani dramas, classic serials and popular episodes.',featured:true},
 {id:'arydigital',name:'ARY Digital',handle:'ARYDigitalasia',category:'dramas',initials:'ARY',colors:['#dca369','#ae5d48'],description:'Drama serials, complete episodes and family entertainment.',featured:true},
 {id:'harpalgeo',name:'Har Pal Geo',handle:'HarPalGeoOfficial',category:'dramas',initials:'GEO',colors:['#6c7bda','#42529c'],description:'Geo Entertainment dramas and full episodes.',featured:true},
 {id:'expressent',name:'Express TV',handle:'expressentertainment',category:'dramas',initials:'EX',colors:['#ed6b67','#963849'],description:'Express Entertainment dramas, family serials and YouTube episodes.'},
 {id:'greentv',name:'Green Entertainment',handle:'GreenEntertainmentTV',category:'dramas',initials:'GRN',colors:['#72b9a1','#225f52'],description:'Original Pakistani drama serials, including Kabli Pulao, Gentleman and Jeevan Nagar.'},
 {id:'ptvhome',name:'PTV Home',handle:'PTVHomeEntertainment',category:'dramas',initials:'PTV',colors:['#8cbd78','#276c49'],description:'PTV drama classics and family programming from Pakistan Television.'},
 {id:'ptvnews',name:'PTV News',handle:'PTVNewsOfficial',category:'news',initials:'PTV',colors:['#5da5c0','#195475'],description:'Pakistan Television news, headlines and current affairs.'},
 {id:'aajnews',name:'Aaj TV Official',handle:'aajtvofficial',category:'news',initials:'AAJ',colors:['#d87468','#8a353b'],description:'Aaj News headlines, interviews and talk programmes.'},
 {id:'aajent',name:'Aaj Entertainment',handle:'aajentertainment',category:'dramas',initials:'AAJ',colors:['#c59a78','#805478'],description:'Pakistani entertainment and television programmes from Aaj.'},
 {id:'geonews',name:'Geo News',handle:'geonews',category:'news',initials:'GEO',colors:['#e48f4a','#af5241'],description:'News updates, current affairs and Capital Talk.'},
 {id:'arynews',name:'ARY News',handle:'ArynewsTvofficial',category:'news',initials:'ARY',colors:['#d86c63','#90294a'],description:'Headlines, breaking news and Off The Record.'},
 {id:'samaa',name:'SAMAA TV',handle:'SAMAATV',category:'news',initials:'S',colors:['#7cb3ce','#3f6799'],description:'Pakistan headlines, interviews and political reporting.'},
 {id:'dunya',name:'Dunya News',handle:'DunyanewsOfficial',category:'news',initials:'DN',colors:['#ae84d2','#5d55a0'],description:'Current affairs, news bulletins and analysis.'},
 {id:'expressnews',name:'Express News',handle:'expressnewspk',category:'news',initials:'EN',colors:['#c45e60','#6a344d'],description:'News bulletins, politics and national headlines.'},
 {id:'dawnnews',name:'Dawn News',handle:'dawnnewspakistan',category:'news',initials:'DN',colors:['#4b86ac','#344b7c'],description:'News reports and Pakistan current affairs.'},
 {id:'imranriaz',name:'Imran Riaz Khan',handle:'ImranRiazKhan',category:'vloggers',initials:'IR',colors:['#7e9ab9','#385d7e'],description:'Independent reporting and political commentary.'},
 {id:'sabir',name:'Sabir Shakir',handle:'sabirshakirpk',category:'vloggers',initials:'SS',colors:['#cb9265','#915d5c'],description:'Politics, analysis and commentary from Pakistan.'},
 {id:'matiullah',name:'Matiullah Jan MJtv',handle:'MatiullahJanMJtv',category:'vloggers',initials:'MJ',colors:['#5faaa1','#356f7a'],description:'Independent journalism and current affairs.'},
 {id:'asadtoor',name:'Asad Toor',handle:'AsadToorUncensored',category:'vloggers',initials:'AT',colors:['#8b82bb','#5f5088'],description:'Political reporting, interviews and analysis.'},
 {id:'siddique',name:'Siddique Jaan',handle:'SiddiqueJaan1',category:'vloggers',initials:'SJ',colors:['#8eab6b','#507d67'],description:'Politics, court reporting and public affairs.'},
 {id:'pakexperience',name:'The Pakistan Experience',handle:'ThePakistanExperience',category:'vloggers',initials:'TPE',colors:['#8a9dbb','#3e628e'],description:'Long-form discussions on society and politics.'},
 {id:'junaid',name:'Junaid Akram',handle:'JunaidAkram',category:'vloggers',initials:'JA',colors:['#7eae8b','#3b7167'],description:'Pakistani life, culture and conversations.'},
 {id:'mooroo',name:'Mooroo (Taimoor Salahuddin)',handle:'mooroosicity',category:'vloggers',genre:'Lifestyle & vlogs',initials:'MO',colors:['#9b88b6','#536488'],description:'Pakistani creator documentaries, comedy sketches and vlogs.'},
 {id:'ducky',name:'Ducky Bhai',handle:'duckybhai',category:'vloggers',genre:'Lifestyle & vlogs',initials:'DB',colors:['#ce9276','#82466c'],description:'Pakistani creator vlogs and entertainment.'},
 {id:'rhs',name:'Rana Hamza Saif (RHS)',handle:'ranahamzasaifrhs',category:'vloggers',genre:'Food & travel',initials:'RHS',colors:['#f4ac78','#9a6241'],description:'Food discoveries, travel and experiences.'},
 {id:'villagefood',name:'Village Food Secrets',handle:'villagefoodsecrets',category:'vloggers',genre:'Food & recipes',initials:'VFS',colors:['#91b77e','#557d4b'],description:'Village food and Pakistani cooking.'},
 {id:'streetfoodpk',name:'Street Food PK',handle:'streetfoodpk',category:'vloggers',genre:'Food & travel',initials:'SF',colors:['#bf8061','#975835'],description:'Pakistani street food and food travel.'},
 {id:'foodfusion',name:'Food Fusion',handle:'FoodfusionPk',category:'vloggers',genre:'Food & recipes',initials:'FF',colors:['#e6a14b','#9f6c38'],description:'Pakistani recipes and food ideas.'},
 {id:'maaz',name:'Maaz Safder',handle:'MaazSafderWorld',category:'vloggers',genre:'Lifestyle & vlogs',initials:'MS',colors:['#8ba3e1','#425f9a'],description:'Family, lifestyle and daily vlogs.'},
 {id:'irfanjunejo',name:'Irfan Junejo',handle:'irfanjunejo',category:'vloggers',genre:'Travel & lifestyle',initials:'IJ',colors:['#a1a9b6','#606779'],description:'Storytelling, travel and documentary-style videos.'},
 {id:'wildlens',name:'WildLens by Abrar',handle:'WildLensByAbrar',category:'vloggers',genre:'Travel & lifestyle',initials:'WL',colors:['#9abf87','#597b6c'],description:'Road trips and travel around Pakistan and beyond.'},
 {id:'kunfoods',name:'Kun Foods',handle:'KunFoods',category:'vloggers',genre:'Food & recipes',initials:'KF',colors:['#dfa46a','#92564c'],description:'Pakistani cooking and recipes.'},
 {id:'kitchenamna',name:'Kitchen with Amna',handle:'KitchenWithAmna',category:'vloggers',genre:'Food & recipes',initials:'KA',colors:['#cb8dba','#784a8d'],description:'Cooking and recipes.'},
 {id:'ruby',name:'Ruby Ka Kitchen',handle:'RubyKaKitchen',category:'vloggers',genre:'Food & recipes',initials:'RK',colors:['#bc8e68','#6f6956'],description:'Home cooking and recipes.'},
 {id:'ijazfood',name:'Ijaz Ansari Food Secrets',handle:'IjazAnsariFoodSecrets',category:'vloggers',genre:'Food & recipes',initials:'IA',colors:['#c7af78','#747d4e'],description:'Pakistani food and recipes.'},
 {id:'p4pakao',name:'P 4 Pakao',handle:'p4pakaoofficial',category:'comedy',genre:'Comedy & satire',initials:'P4',colors:['#c698a4','#744e73'],description:'Nadir Ali’s comedy and entertainment channel.'},
 {id:'hasbehaal',name:'Hasb-e-Haal Official',handle:'hasbehaalofficial',category:'comedy',genre:'Comedy & satire',initials:'HB',colors:['#d6a36b','#8b5f4f'],description:'Pakistani satirical comedy episodes.'},
 {id:'geohasna',name:'Hasna Mana Hai',handle:'GeoHasnaManaHai',category:'comedy',genre:'Comedy & satire',initials:'HM',colors:['#bd85bb','#6b508c'],description:'Comedy, interviews and entertainment.'},
 {id:'geoclassics',name:'Geo Classics',handle:'GeoNewsClassics',category:'comedy',genre:'Comedy & satire',initials:'GC',colors:['#5f93ac','#42567c'],description:'Archive and classic Pakistani comedy clips.'},
 {id:'humcomedy',name:'HUM TV Comedy',handle:'HUMTVComedy',category:'comedy',genre:'Comedy & satire',initials:'HC',colors:['#cd8aad','#755e9b'],description:'Pakistani TV comedy channel.'},
 {id:'mazaaqraat',name:'Mazaaq Raat',handle:'MazaaqRaatOfficial',category:'comedy',genre:'Comedy & satire',initials:'MR',colors:['#94a2d6','#4a578a'],description:'Comedy interviews and satire.'},
 {id:'pcb',name:'Pakistan Cricket Board',handle:'PakistanCricket',category:'sports',genre:'Cricket board & highlights',initials:'PCB',colors:['#2d9f72','#174a3d'],description:'Pakistan Cricket Board interviews, match clips and official team updates.'},
 {id:'psl',name:'Pakistan Super League',handle:'pakistansuperleagueofficial',category:'sports',genre:'Cricket league & highlights',initials:'PSL',colors:['#44b576','#246c52'],description:'Pakistan Super League match recaps and tournament coverage.'},
 {id:'asports',name:'A Sports',handle:'asportspk',category:'sports',genre:'Sports TV & news',initials:'AS',colors:['#38b5a5','#165c65'],description:'Pakistani sports broadcaster covering cricket, football and more.'},
 {id:'ptvsports',name:'PTV SPORTS OFFICIAL',handle:'ptvsportsofficialpk',category:'sports',genre:'Sports TV & news',initials:'PTV',colors:['#65af90','#265f53'],description:'PTV Sports reports, sports analysis and event coverage.'},
 {id:'cricketpk',name:'Cricket Pakistan',handle:'CricketPakistanPK',category:'sports',genre:'Sports analysis & creators',initials:'CP',colors:['#dfb36d','#97733e'],description:'Cricket news and interviews from Express Media Group.'},
 {id:'wasay',name:'Wasay Habib',handle:'wasayhabib',category:'sports',genre:'Sports analysis & creators',initials:'WH',colors:['#66b6a9','#3a7775'],description:'Pakistani cricket creator with tactical analysis and match discussions.'},
 {id:'kidsland',name:'Kids Land',handle:'kidslandofficial',category:'kids',genre:'Cartoons & stories',initials:'KL',colors:['#64c99a','#286f57'],description:'Pakistani Urdu cartoons, stories and animated adventures.'},
 {id:'kidsmadani',name:'Kids Madani Channel',handle:'kidsmadanichannel',category:'kids',genre:'Learning & values',initials:'KM',colors:['#64c99a','#286f57'],description:'Urdu animated learning, rhymes and stories.'},
 {id:'salamkids',name:'Salam Kids TV',handle:'salamkidstvofficial',category:'kids',genre:'Rhymes & poems',initials:'SK',colors:['#64c99a','#286f57'],description:'Urdu songs, rhymes and educational stories.'},
 {id:'urdukidsstudio',name:'Urdu Kids Studio',handle:'urdukidsstudio',category:'kids',genre:'Rhymes & poems',initials:'UK',colors:['#64c99a','#286f57'],description:'Urdu poems and learning videos for children.'},
 {id:'shirazi',name:'Shirazi Village Vlogs',handle:'shirazi786',category:'kids',genre:'Family vlogs',initials:'SV',colors:['#64c99a','#286f57'],description:'Village-life family adventures from Pakistan.'},
 {id:'haimparishay',name:'Haim & Parishay Khan',handle:'HaimParishayKhan',category:'kids',genre:'Kids creators',initials:'HP',colors:['#64c99a','#286f57'],description:'Parent-managed Pakistani kids and family creator channel.'},
];
const SHOWS = [
 {id:'capital',name:'Capital Talk',category:'talk',channel:'Geo News',channelId:'geonews',query:'Capital Talk Hamid Mir Geo News full show',description:'Political discussions and interviews.',icon:'🎙️'},
 {id:'offtherecord',name:'Off The Record',category:'talk',channel:'ARY News',channelId:'arynews',query:'Off The Record Kashif Abbasi ARY News full show',description:'Current affairs and political debate.',icon:'🎤'},
 {id:'shahzeb',name:'Aaj Shahzeb Khanzada Kay Sath',category:'talk',channel:'Geo News',channelId:'geonews',query:'Aaj Shahzeb Khanzada Kay Sath Geo News latest',description:'Evening news and political analysis.',icon:'📺'},
 {id:'hasna',name:'Hasna Mana Hai',category:'talk',channel:'Geo News',channelId:'geonews',query:'Hasna Mana Hai Tabish Hashmi official full episode',description:'Humour, guests and interviews.',icon:'😄'},
 {id:'kal',name:'Kal Tak',category:'talk',channel:'Express News',channelId:'expressnews',query:'Kal Tak Javed Chaudhry Express News latest full',description:'Political interviews and analysis.',icon:'🎙️'},
 {id:'dunya',name:'On The Front',category:'talk',channel:'Dunya News',channelId:'dunya',query:'On The Front Kamran Shahid Dunya News full episode',description:'News debate and political conversation.',icon:'🗣️'}
];
const SEED_VIDEOS = [
 {id:'rUKxY6_eujE',title:'Kabhi Main Kabhi Tum — Episode 1',channel:'ARY Digital',channelId:'arydigital',category:'dramas',date:'Full episode · 2024',source:'Curated from the broadcaster',description:'Fahad Mustafa and Hania Aamir. Start from episode one.'},
 {id:'8vmGceEQ5jE',title:'Meem Se Mohabbat — Episode 1',channel:'HUM TV',channelId:'hum',category:'dramas',date:'Full episode · 2024',source:'Official upload',description:'Ahad Raza Mir and Dananeer Mobeen.'},
 {id:'j1j91RAoM8Y',title:'Ishq Murshid — Episode 1',channel:'HUM TV',channelId:'hum',category:'dramas',date:'Full episode · 2023',source:'Official upload',description:'Bilal Abbas Khan and Durefishan Saleem.'},
 {id:'wykbxHM2Ch4',title:'Tere Bin — Episode 1',channel:'Har Pal Geo',channelId:'harpalgeo',category:'dramas',date:'Full episode · 2022',source:'Official upload',description:'Wahaj Ali and Yumna Zaidi.'},
 {id:'Mx0L1WsHrk0',title:'Suno Chanda — Episode 1',channel:'HUM Comedy',channelId:'hum',category:'dramas',date:'Full episode · Official HUM affiliate',source:'Official affiliate upload',description:'Comedy-drama with Iqra Aziz and Farhan Saeed.'},
 {id:'iG7w18qsahY',title:'Geo News — 24/7 News Stream',channel:'Geo News',channelId:'geonews',category:'news',date:'Official stream · availability can change',source:'Official stream',description:'Pakistan headlines, politics and current affairs, on the original Geo News channel.'},
 {id:'vYTfRrA0rBw',title:'ARY News — 24/7 News Stream',channel:'ARY News',channelId:'arynews',category:'news',date:'Official stream · availability can change',source:'Official stream',description:'Headlines, talk shows and breaking news from ARY News.'},
];
const LIBRARY = window.PAKTV_CATALOG || [];
const EXTRA_PROGRAMMES=[
 {id:'dunya-think-tank',name:'Think Tank',network:'dunya',type:'talk',status:'library'},
 {id:'dunya-nuqta-e-nazar',name:'Nuqta-e-Nazar',network:'dunya',type:'talk',status:'library'},
 {id:'dunya-kamran-khan',name:'Dunya Kamran Khan Kay Sath',network:'dunya',type:'talk',status:'library'},
 {id:'geonews-aapas-ki-baat',name:'Aapas Ki Baat',network:'geonews',type:'talk',status:'archive'},
 {id:'arynews-power-play',name:'Power Play',network:'arynews',type:'talk',status:'archive'},
 {id:'geonews-report-card',name:'Report Card',network:'geonews',type:'talk',status:'library'},
 {id:'geonews-jirga',name:'Jirga',network:'geonews',type:'talk',status:'library'},
 {id:'samaa-red-line',name:'Redline with Talat Hussain',network:'samaa',type:'talk',status:'library'},
 {id:'samaa-nadeem-malik-live',name:'Nadeem Malik Live',network:'samaa',type:'talk',status:'library'},
 {id:'aajnews-spotlight',name:'Spotlight with Munizae Jahangir',network:'aajnews',type:'talk',status:'library'},
 {id:'greentv-kabli-pulao',name:'Kabli Pulao',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-gentleman',name:'Gentleman',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-jeevan-nagar',name:'Jeevan Nagar',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-jindo',name:'Jindo',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-standup-girl',name:'Standup Girl',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-iqtidar',name:'Iqtidar',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-faraar',name:'Faraar',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-laaj',name:'Laaj',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-intekhab',name:'Intekhab',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-humnava',name:'Humnava',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-maa',name:'Maa',network:'greentv',type:'drama',status:'library'},
 {id:'greentv-nizaam',name:'Nizaam',network:'greentv',type:'drama',status:'library'},
 {id:'ptvhome-dhoop-kinare',name:'Dhoop Kinare',network:'ptvhome',type:'drama',status:'archive'},
 {id:'ptvhome-tanhaiyaan',name:'Tanhaiyaan',network:'ptvhome',type:'drama',status:'archive'},
 {id:'ptvhome-ankahi',name:'Ankahi',network:'ptvhome',type:'drama',status:'archive'},
 {id:'ptvhome-alpha-bravo-charlie',name:'Alpha Bravo Charlie',network:'ptvhome',type:'drama',status:'archive'},
 {id:'ptvhome-waris',name:'Waris',network:'ptvhome',type:'drama',status:'archive'},
 {id:'expressent-bhanwar',name:'Bhanwar',network:'expressent',type:'drama',status:'archive'},
 {id:'expressent-muthi-bhar-chahat',name:'Muthi Bhar Chahat',network:'expressent',type:'drama',status:'archive'},
 {id:'ptvnews-current-affairs',name:'PTV News Current Affairs',network:'ptvnews',type:'talk',status:'library'},
 {id:'samaa-naeem-bukhari',name:'Samaa News Analysis',network:'samaa',type:'talk',status:'library'},
 {id:'arynews-the-reporters',name:'The Reporters',network:'arynews',type:'talk',status:'library'},
 {id:'arynews-11th-hour',name:'11th Hour',network:'arynews',type:'talk',status:'library'},
 {id:'arynews-off-the-record',name:'Off The Record',network:'arynews',type:'talk',status:'library'},
 {id:'geonews-capital-talk',name:'Capital Talk',network:'geonews',type:'talk',status:'library'},
 {id:'geonews-aaj-shahzeb',name:'Aaj Shahzeb Khanzada Kay Sath',network:'geonews',type:'talk',status:'library'},
 {id:'dunya-on-the-front',name:'On The Front',network:'dunya',type:'talk',status:'library'},
 {id:'expressnews-kal-tak',name:'Kal Tak',network:'expressnews',type:'talk',status:'library'},
 {id:'dunya-hasb-e-haal',name:'Hasb-e-Haal',network:'dunya',type:'satire',status:'library'},
 {id:'geonews-khabarnaak',name:'Khabarnaak',network:'geonews',type:'satire',status:'library'},
 {id:'dunya-khabardar',name:'Khabardar',network:'dunya',type:'satire',status:'library'},
 {id:'geohasna-full-shows',name:'Hasna Mana Hai',network:'geohasna',type:'comedy',status:'library'},
 {id:'geoclassics-khabarnaak-classics',name:'Khabarnaak Classics',network:'geonews',type:'satire',status:'archive'},
 {id:'p4pakao-comedy',name:'P 4 Pakao',network:'p4pakao',type:'comedy',status:'library'},
 {id:'hasbehaal-special',name:'Hasb-e-Haal Specials',network:'hasbehaal',type:'satire',status:'library'},
 {id:'geohasna-interviews',name:'Hasna Mana Hai: Interviews',network:'geohasna',type:'comedy',status:'library'}
];
for(const programme of EXTRA_PROGRAMMES)if(!LIBRARY.some(s=>s.id===programme.id))LIBRARY.push(programme);
const NAV_GROUPS={dramas:'Explore',random:'You'};
const NAV = [
 {id:'home',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>',en:'Home',ur:'ہوم'},
 {id:'latest',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',en:'Latest',ur:'تازہ ترین'},
 {id:'shorts',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="m10.5 9 4 3-4 3z"/></svg>',en:'Ghar Shorts',ur:'شارٹس'},
 {id:'dramas',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12.5" rx="2"/><path d="m8.5 2.5 3.5 3.5 3.5-3.5M8 21.5h8"/></svg>',en:'TV Shows',ur:'ٹی وی'},
 {id:'movies',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',en:'Movies',ur:'فلمیں'},
 {id:'comedy',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.8h.01M15 9.8h.01" stroke-width="2.6"/></svg>',en:'Comedy',ur:'مزاح'},
 {id:'music',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',en:'Music',ur:'موسیقی',href:'./music.html'},
 {id:'radio',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="m6 8 10-4.5"/><circle cx="15.5" cy="14" r="2.5"/><path d="M6.5 12.5h3M6.5 15.5h3"/></svg>',en:'Radio',ur:'ریڈیو'},
 {id:'sports',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M5.5 6.5c3 2 3 9 0 11M18.5 6.5c-3 2-3 9 0 11"/></svg>',en:'Sports',ur:'کھیل'},
 {id:'news',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h13v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v10a2 2 0 0 1-2 2M7.5 9h6M7.5 13h6M7.5 17h4"/></svg>',en:'News',ur:'خبریں'},
 {id:'youtubers',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="m16 7.5 5-2.5v8l-5-2.5z"/></svg>',en:'Creators',ur:'یوٹیوبرز'},
 {id:'spotlight',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/></svg>',en:'Spotlight',ur:'اسپاٹ لائٹ'},
 {id:'gaming',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9h4M8 7v4"/><path d="M15 8.5h.01M17.5 11h.01" stroke-width="2.6"/><path d="M7 4h10a5 5 0 0 1 5 5v4.5a3.5 3.5 0 0 1-6.3 2.1L14 13h-4l-1.7 2.6A3.5 3.5 0 0 1 2 13.5V9a5 5 0 0 1 5-5z"/></svg>',en:'Gaming',ur:'گیمنگ'},
 {id:'cooking',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16v2a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M9 7.5c0-1.5 1.5-1.5 1.5-3M13.5 7.5c0-1.5 1.5-1.5 1.5-3"/></svg>',en:'Cooking',ur:'کھانا'},
 {id:'kids',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><circle cx="5.5" cy="6" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><path d="M9.5 15.5a3.5 3.5 0 0 0 5 0"/><path d="M9.6 11.6h.01M14.4 11.6h.01" stroke-width="2.6"/></svg>',en:'Kids',ur:'بچے'},
 {id:'rasala',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5c3-1.3 6-1.3 9 .8v13c-3-2.1-6-2.1-9-.8z"/><path d="M21 5.5c-3-1.3-6-1.3-9 .8v13c3-2.1 6-2.1 9-.8z"/></svg>',en:'Rasala Zone',ur:'رسالہ زون'},
 {id:'random',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3.5c4 0 6 10 10 10H21M3 17h3.5c1.6 0 2.8-1.6 3.8-3.5M14 9.5C15 8 16 7 17.5 7H21"/><path d="m18.5 4.5 2.5 2.5-2.5 2.5M18.5 14.5l2.5 2.5-2.5 2.5"/></svg>',en:'Random',ur:'رینڈم'},
 {id:'playlists',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h12M4 11h12M4 16h7"/><path d="m15 14 6 3.5-6 3.5z"/></svg>',en:'Playlists',ur:'پلے لسٹ'},
 {id:'games',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15.5 11.5h.01M18 13.5h.01" stroke-width="2.6"/></svg>',en:'Games',ur:'گیمز'},
 {id:'apps',icon:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><path d="M17 13.5v7M13.5 17h7"/></svg>',en:'Apps',ur:'ایپس'}
];
const CATEGORY_LABELS={kids:'Kids: Cartoons, Rhymes & Learning',gaming:'Pakistani Gamers & Live Streams',youtubers:'Pakistani YouTubers & Vloggers',cooking:'Pakistani Cooking & Recipes',latest:'Latest',music:'Pakistani Music',dramas:'Pakistani Dramas',movies:'Pakistani Movies',comedy:'Comedy & Political Satire',news:'News & Headlines',sports:'Pakistani Sports & Cricket',talk:'Political Talk Shows',vloggers:'Pakistani YouTubers'};
const el=id=>document.getElementById(id);
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeGet=(key,fallback)=>{try{const x=JSON.parse(localStorage.getItem(key));return x??fallback}catch{return fallback}};
const safeSet=(key,x)=>{try{localStorage.setItem(key,JSON.stringify(x))}catch{}};
const state={page:'home',homeChip:'all',channelFilter:'',query:'',language:safeGet('pgh_lang','en'),favoriteVideos:safeGet('pgh_video_favs',[]),savedVideoData:safeGet('pgh_video_data',{}),favoriteChannels:safeGet('pgh_channel_favs',[]),favoriteShows:safeGet('pgh_show_favs',[]),libraryFilter:'featured',networkFilter:'all',visibleShows:30,schedule:null,scheduleLoading:true,showMeta:{},showMetaLoaded:false,episodeList:[],episodeLoading:false,episodeLoadedFor:'',episodePage:0,history:safeGet('pgh_history',[]),historyData:safeGet('pgh_history_data',{}),watchProgress:safeGet('pgh_watch_progress',{}),dashboardPrefs:safeGet('pgh_dashboard_topics',[]),resumeVideoId:null,currentVideo:null,backend:false,apiMode:'',feed:[],archiveVideos:[],archiveLoaded:false,archiveError:false,archivePeriod:'all',archiveCategory:'all',archiveChannel:'all',archiveGenre:'all',creatorGenre:'all',movieSearch:'',archiveDate:'',archiveQuery:'',archiveLimit:30,visibleVideos:24,feedTried:false,feedLoading:false,searchResults:[],searchLoading:false,searchMode:'',searchMessage:'',searchRequest:0,ytPlayer:null,ytLoaded:false,searchTimer:null,toastTimer:null};
const videoURL=id=>`https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
const channelURL=c=>`https://www.youtube.com/@${encodeURIComponent(c.handle)}`;
const vurl=v=>v.source==='dailymotion'?`https://www.dailymotion.com/video/${encodeURIComponent(v.id)}`:videoURL(v.id);
const vthumb=v=>v.source==='dailymotion'?(v.thumb||''):thumb(v.id);
const thumb=id=>`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
const fromChannel=id=>CHANNELS.find(c=>c.id===id);
const isoDate=v=>{const d=v.published||v.date||'';return /^\d{4}-\d{2}-\d{2}/.test(d)?d:''};
const catVideos=cat=>{const real=uniqueVideos([...state.archiveVideos,...state.feed].filter(v=>!cat||v.category===cat));
  const pool=real.length>=8?real:uniqueVideos([...real,...SEED_VIDEOS.filter(v=>!cat||v.category===cat)]);
  return pool.sort((a,b)=>isoDate(b).localeCompare(isoDate(a)))};
function uniqueVideos(arr){const seen=new Set();return arr.filter(v=>{if(!(v.source==='dailymotion'?/^[A-Za-z0-9]{6,24}$/:/^[\w-]{11}$/).test(v.id||'')||seen.has(v.id))return false;seen.add(v.id);return true})}
const PAGE_FILES={spotlight:'./spotlight.html',rasala:'./rasala.html',shorts:'./shorts.html',kids:'./kids.html',blog:'./blog.html',apps:'./apps.html',gaming:'./gaming.html',games:'./games.html',home:'./index.html',radio:'./radio.html',cooking:'./cooking.html',youtubers:'./youtubers.html',random:'./random.html',playlists:'./playlists.html',sports:'./sports.html',latest:'./latest.html',music:'./music.html',today:'./today.html',dramas:'./dramas.html',
 movies:'./movies.html',comedy:'./comedy.html',news:'./news.html',
 favourites:'./favourites.html',search:'./search.html'};
function routeURL(page){return PAGE_FILES[page]||'./index.html'}
function locationPage(){
 if(new URLSearchParams(location.search).get('channel'))return 'channel';
 const filename=location.pathname.split('/').pop().toLowerCase();
 if(filename==='show.html')return 'show';
 for(const [name,file] of Object.entries(PAGE_FILES))
   if(file.slice(2)===filename&&name!=='home')return name;
 const hash=location.hash.slice(1);
 if(hash.startsWith('show-')&&LIBRARY.some(show=>show.id===hash.slice(5)))return 'show';
 return Object.hasOwn(PAGE_FILES,hash)?hash:'home';
}
function navTo(page){
 if(!Object.hasOwn(PAGE_FILES,page))return;
 if(state.page===page&&!location.hash){window.scrollTo({top:0,behavior:'smooth'});return;}
 window.location.assign(routeURL(page));
}
function navMarkup(item,mobile=false){const active=state.page===item.id;const label=state.language==='ur'?item.ur:item.en;if(item.href){const ext=item.external?' target="_blank" rel="noopener noreferrer"':'';return mobile?`<a href="${escapeHTML(item.href)}"${ext}><span class="nav-icon">${item.icon}</span><span>${escapeHTML(label)}</span></a>`:`<a class="nav-item community-nav-link" href="${escapeHTML(item.href)}"${ext}><span class="nav-icon">${item.icon}</span><span>${escapeHTML(label)}</span></a>`}return mobile?`<a href="${routeURL(item.id)}" class="${active?'active':''}" aria-current="${active?'page':'false'}"><span class="nav-icon">${item.icon}</span><span>${escapeHTML(label)}</span></a>`:`<button class="nav-item ${active?'active':''}" type="button" data-nav="${item.id}" aria-current="${active?'page':'false'}"><span class="nav-icon">${item.icon}</span><span>${escapeHTML(label)}</span>${item.id==='dashboard'&&state.favoriteChannels.length+state.favoriteVideos.length+state.favoriteShows.length?`<span class="count">${state.favoriteChannels.length+state.favoriteVideos.length+state.favoriteShows.length}</span>`:''}</button>`}
function renderNav(){el('sideNav').innerHTML=NAV.map(n=>(NAV_GROUPS[n.id]?'<div class="nav-sep"></div><div class="nav-head">'+NAV_GROUPS[n.id]+'</div>':'')+navMarkup(n)).join('')+'<div class="nav-sep"></div><div class="nav-foot"><a href="./privacy.html">Privacy</a><a href="./disclaimer.html">Copyright</a><a href="mailto:digitaleye2k@proton.me?subject=Advertising%20on%20PakGharTV">Advertise</a><span>© PakGharTV</span></div>';el('mobileNav').innerHTML=mobileTabsMarkup()}
const MOBILE_MAIN=['home','shorts','dramas','playlists'];
function mobileTabsMarkup(){
  const main=MOBILE_MAIN.map(id=>NAV.find(n=>n.id===id)).filter(Boolean);
  const rest=NAV.filter(n=>!MOBILE_MAIN.includes(n.id));
  const inRest=rest.some(n=>n.id===state.page);
  let sheet=document.getElementById('moreSheet');
  if(!sheet){sheet=document.createElement('div');sheet.id='moreSheet';sheet.className='more-sheet';sheet.hidden=true;document.body.appendChild(sheet);
    sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('a'))sheet.hidden=true})}
  sheet.innerHTML='<div class="more-panel" role="dialog" aria-label="More sections"><div class="more-grip"></div>'+rest.map(n=>navMarkup(n,true)).join('')+
    '<div class="more-links"><a href="./blog.html">Blog</a><a href="mailto:digitaleye2k@proton.me?subject=Advertising%20on%20PakGharTV">Advertise</a><a href="./privacy.html">Privacy</a><a href="./disclaimer.html">Copyright</a></div></div>';
  return main.map(n=>navMarkup(n,true)).join('')+'<button type="button" class="more-tab'+(inRest?' active':'')+'" onclick="document.getElementById(\'moreSheet\').hidden=false" aria-haspopup="dialog"><span class="nav-icon">⋯</span><span>More</span></button>';
}
function sectionHead(title,sub='',all='',label='See all →'){return `<div class="section-head"><div><h2>${escapeHTML(title)}</h2>${sub?`<p class="subtitle">${escapeHTML(sub)}</p>`:''}</div>${all?`<button class="text-link" type="button" data-nav="${all}">${escapeHTML(label)}</button>`:''}</div>`}
function rateAnchor(kind,item){return '<div class="pgh-rating" data-rating-kind="'+escapeHTML(kind)+'" data-rating-item="'+escapeHTML(item)+'" aria-label="Community five-star rating"><span class="pgh-rating-wait">☆ Rate this title</span></div>'}
function autoStoryNotes(video){
  const v=video||{};
  const movie=v.category==='movies';
  const title=String(v.title||'Untitled video').replace(/\s+/g,' ').trim().slice(0,240);
  const channel=String(v.channel||'the official publisher').trim().slice(0,90);
  const raw=String(v.description||'').trim();
  const fallback=/^(?:video from the publisher|official upload from|verified broadcaster-channel upload|found on the official channel|watching from the original youtube channel)/i;
  const original=(!fallback.test(raw)&&raw.length>=45)?raw:'';
  const related=!original&&typeof pickVideo==='function'?pickVideo(v.id):null;
  const alt=String(related?.description||'').trim();
  const candidate=original||(!fallback.test(alt)&&alt.length>=45?alt:'');
  // Older saved publisher descriptions can contain ad copy. Never present
  // subscription, app-download or social prompts as the story synopsis.
  const publisherPromo=/subscribe|thanks for watching|love pakistani dramas|please click|hit the bell|notification bell|ary plus|download (?:the|our|ary|app)|watch the latest|watch more|follow (?:us|our)|facebook|instagram|tiktok|join our|like and share/i;
  let description=candidate.split(/(?<=[.!?؟])\s+|[\r\n]+/).map(part=>
    part.replace(/https?:\/\/\S+|www\.\S+/gi,'').replace(/#[\p{L}\p{N}_-]+/gu,'').replace(/\s+/g,' ').trim()
  ).filter(part=>part.length>=36&&!publisherPromo.test(part)).slice(0,3).join(' ').trim();
  if(description.length>340)description=description.slice(0,340).replace(/\s+\S*$/,'').trim()+'…';
  const numMatch=title.match(/\b(?:ep(?:isode)?\.?)\s*(?:no\.?\s*)?[#:-]?\s*0*(\d{1,4})\b/i);
  const episode=numMatch?Number(numMatch[1]):null;
  const mins=Number(v.durationSeconds)>0?Math.max(1,Math.round(v.durationSeconds/60)):null;
  const time=mins?`${Math.floor(mins/60)?`${Math.floor(mins/60)}h `:''}${mins%60}m`:'unconfirmed runtime';
  const isClip=/\b(?:highlights?|best scenes?|teaser|promo|shorts?|clips?)\b/i.test(title)||(mins!==null&&mins<15);
  const label=title.replace(/\s*#[\p{L}\p{N}_-]+/gu,'').replace(/\s*(?:\||｜)\s*(?:HUM TV|ARY DIGITAL|HAR PAL GEO).*$/i,'').trim().slice(0,148);
  const kind=movie?'movie':episode?`episode ${episode}`:isClip?'drama clip':'drama upload';
  let summary;
  if(description){
    summary=`Based on the official publisher's description: ${description}`;
  }else{
    summary=`${channel} lists “${label}” as a ${kind}. The indexed upload does not currently include a verified story synopsis, so specific plot events and the ending cannot be responsibly summarised.`;
  }
  let review;
  if(movie){
    review=mins&&mins>=60?`This is a movie-length upload (${time}) suitable for a full film session. The title and publisher information help you decide what to open, but they do not establish whether the acting, direction or ending are good.`:`This is listed as a film by ${channel}. Check its official running time and description before choosing it for movie night; the indexed metadata cannot support a critical rating.`;
  }else if(isClip){
    review=`This appears to be a shorter scene or highlight${mins?' ('+time+')':''}. It can give a quick taste of the programme, but it should not be mistaken for a complete episode or a full story review.`;
  }else if(episode){
    review=`This looks like episode ${episode}${mins?' ('+time+')':''} from the original broadcaster. Watching episodes in order is the best way to follow the developing story; performances and plot quality cannot be judged reliably from a listing alone.`;
  }else{
    review=`An official drama upload${mins?' ('+time+')':''} from ${channel}. Use the video title and description to decide whether this is a full episode, scene or compilation; this watch guide is not an independent critical review.`;
  }
  return {summary,review,origin:description?'Official YouTube description, title and runtime':'Official YouTube title, channel and available runtime'};
}
function storyInsightMarkup(v,player=false){
  const kind=v.category==='movies'?'Film':'Episode';
  const notes=autoStoryNotes(v);
  return `<details class="pgh-story-insight${player?' pgh-story-insight-player':''}"${player?' open':''}><summary><span>✨</span> ${kind} summary &amp; review <span class="pgh-story-auto">AUTO</span></summary><div class="pgh-story-content"><div><strong>📖 Story summary</strong><p>${escapeHTML(notes.summary)}</p></div><div><strong>⭐ What to expect · watch review</strong><p>${escapeHTML(notes.review)}</p></div><div class="pgh-story-source">Automatically generated from ${escapeHTML(notes.origin.toLowerCase())}. Not a transcript-based recap, independently watched review or viewer rating. <a href="${videoURL(v.id)}" target="_blank" rel="noopener noreferrer">Check the original listing ↗</a></div></div></details>`;
}
function ytAgo(v){const d=v.published||v.date||'';if(!/^\d{4}-\d{2}-\d{2}/.test(d))return v.date||'';const t=Date.parse(d.length<=10?d+'T12:00:00Z':d);if(isNaN(t))return d;let s=Math.max(0,(Date.now()-t)/1000);const u=[[31536000,'year'],[2592000,'month'],[604800,'week'],[86400,'day'],[3600,'hour'],[60,'minute']];for(const [n,w] of u){if(s>=n){const k=Math.floor(s/n);return k+' '+w+(k>1?'s':'')+' ago'}}return 'Just now'}
function ytDur(v){const s=Number(v.durationSeconds)||0;if(!s)return '';const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=Math.floor(s%60);return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
function ytAvatar(name){const n=String(name||'?').trim();let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return '<span class="yt-avatar" style="background:hsl('+h+' 55% 42%)" aria-hidden="true">'+escapeHTML(n.charAt(0).toUpperCase())+'</span>'}
function ytLive(v){return /24\/7|official stream/i.test((v.title||'')+' '+(v.description||''))||/^live\b|\blive\s*[|:]/i.test(v.title||'')}
function renderChannel(){
  const id=new URLSearchParams(location.search).get('channel')||'';
  const vids=uniqueVideos([...state.archiveVideos,...state.feed,...(state.dmVideos||[]),...SEED_VIDEOS].filter(v=>v.channelId===id&&v.embeddable!==false)).sort((a,b)=>isoDate(b).localeCompare(isoDate(a)));
  const ch=typeof fromChannel==='function'?fromChannel(id):null;
  const name=(ch&&(ch.name||ch.title))||(vids[0]&&vids[0].channel)||id;
  document.title=name+' | PakGharTV';
  const yt=ch?channelURL(ch):'';
  return '<section class="chan-head">'+ytAvatar(name).replace('yt-avatar','yt-avatar chan-avatar')+'<div><h1>'+escapeHTML(name)+'</h1><p>'+(vids.length?vids.length+' videos on PakGharTV':'Loading videos…')+'</p>'+
    (yt?'<a class="chan-yt" href="'+yt+'" target="_blank" rel="noopener noreferrer">Visit channel ↗</a>':'')+'</div></section>'+
    (vids.length?'<div class="media-grid yt-grid">'+vids.map(videoCard).join('')+'</div>':'<div class="notice-box">No videos from this channel yet. New uploads arrive with each scheduled update.</div>');
}
function tidyWatchLayout(){
  const det=document.querySelector('.player-details');if(!det||det.dataset.tidy)return;det.dataset.tidy='1';
  const title=el('playerTitle'),src=el('playerSource'),sub=el('playerSubtitle'),pa=det.querySelector('.player-actions'),wa=document.querySelector('.watch-actions');
  if(!title||!src)return;
  const row=document.createElement('div');row.className='watch-row';
  const chan=document.createElement('div');chan.className='watch-chan';
  const av=document.createElement('span');av.className='yt-avatar';av.id='watchAvatar';av.setAttribute('aria-hidden','true');
  chan.append(av,src);
  const btns=document.createElement('div');btns.className='watch-btns';
  if(wa)[...wa.children].forEach(c=>btns.appendChild(c));
  if(pa)[...pa.children].forEach(c=>btns.appendChild(c));
  row.append(chan,btns);
  const info=document.createElement('div');info.className='watch-info';
  info.append(title,row);if(sub)info.append(sub);
  det.innerHTML='';det.append(info);
  if(wa)wa.remove();
  const paint=()=>{const n=(src.textContent||'?').trim();let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;av.textContent=n.charAt(0).toUpperCase();av.style.background='hsl('+h+' 55% 42%)'};
  paint();new MutationObserver(paint).observe(src,{childList:true,characterData:true,subtree:true});
}
function videoCard(v){const saved=state.favoriteVideos.includes(v.id);const id=escapeHTML(v.id);const dur=ytDur(v);const live=ytLive(v);
return `<article class="video-card yt-card"><div class="video-thumb"><a href="${vurl(v)}" data-video="${id}" aria-label="Watch ${escapeHTML(v.title)}"><img src="${vthumb(v)}" alt="" loading="lazy" onerror="this.style.opacity='.15'">${live?'<span class="yt-badge live">LIVE</span>':dur?'<span class="yt-badge">'+dur+'</span>':''}</a><div class="yt-acts thumb-acts"><button type="button" data-video-fav="${id}" class="${saved?'saved':''}" title="${saved?'Remove favourite':'Add favourite'}" aria-label="${saved?'Remove from':'Add to'} favourites">${saved?'♥':'♡'}</button><button type="button" data-pl-add="${id}" title="Save to playlist" aria-label="Save to playlist">☰+</button></div></div><div class="video-body">${ytAvatar(v.channel)}<div class="yt-text"><h3><a href="${vurl(v)}" data-video="${id}">${escapeHTML(v.title)}</a></h3>${v.channelId?`<a class="yt-chan" href="./search.html?channel=${encodeURIComponent(v.channelId)}">${escapeHTML(v.channel||'')}</a>`:`<div class="yt-chan">${escapeHTML(v.channel||'')}</div>`}<div class="yt-sub">${live?'<span class="yt-livetxt">Live now</span>':escapeHTML(ytAgo(v)||'Watch now')}</div></div></div>${v.category==='movies'?rateAnchor('movie',v.id):''}</article>`}
function channelCard(c){const fav=state.favoriteChannels.includes(c.id);return `<article class="channel-card"><div class="channel-top"><div class="channel-avatar" style="--avatar-bg:linear-gradient(135deg,${c.colors[0]},${c.colors[1]})">${escapeHTML(c.initials)}</div><div><h3>${escapeHTML(c.name)}</h3><span>Official YouTube source</span></div></div><p class="channel-desc">${escapeHTML(c.description)}</p><div class="channel-actions"><button class="small-button accent" type="button" data-channel="${c.id}">▶ Videos</button><a class="small-button" href="${channelURL(c)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(c.name)} on YouTube">↗ YouTube</a><button type="button" class="small-button pin ${fav?'saved':''}" data-channel-fav="${c.id}" title="${fav?'Unpin channel':'Pin favourite channel'}" aria-label="${fav?'Unpin':'Pin'} ${escapeHTML(c.name)}">${fav?'♥':'♡'}</button></div></article>`}
function showCard(show){const channel=fromChannel(show.channelId);return `<article class="channel-card"><div class="channel-top"><div class="channel-avatar" style="--avatar-bg:linear-gradient(135deg,#ae7a67,#595491)">${show.icon}</div><div><h3>${escapeHTML(show.name)}</h3><span>${escapeHTML(show.channel)}</span></div></div><p class="channel-desc">${escapeHTML(show.description)}</p><div class="channel-actions"><button class="small-button accent" data-show="${show.id}" type="button">⌕ Find episodes</button>${channel?`<a class="small-button" href="${channelURL(channel)}" target="_blank" rel="noopener noreferrer">↗ Channel</a>`:''}</div></article>`}
// Featured drama carousel uses artwork already indexed from official TV sources.
// The current slide is changed without repainting the rest of the site.
function cinemaHeading(title,subtitle,link,label){
  return '<div class="cinema-heading"><div><h2>'+escapeHTML(title)+'</h2>'+
    (subtitle?'<p>'+escapeHTML(subtitle)+'</p>':'')+'</div>'+
    '<div class="cinema-rail-actions"><button type="button" class="cinema-arrow" data-rail-scroll="-1" aria-label="Scroll '+escapeHTML(title)+' left">‹</button>'+
    '<button type="button" class="cinema-arrow" data-rail-scroll="1" aria-label="Scroll '+escapeHTML(title)+' right">›</button>'+
    (link?'<a href="'+escapeHTML(routeURL(link))+'">'+escapeHTML(label||'See all →')+'</a>':'')+'</div></div>';
}
function cinemaVideoRail(title,subtitle,videos,link){
  if(!videos.length)return '';
  return '<section class="cinema-row">'+cinemaHeading(title,subtitle,link)+
    '<div class="cinema-video-rail" aria-label="'+escapeHTML(title)+'">'+
    videos.map(videoCard).join('')+'</div></section>';
}
function cinemaPosterRail(title,subtitle,shows,link){
  if(!shows.length)return '';
  return '<section class="cinema-row">'+cinemaHeading(title,subtitle,link)+
    '<div class="cinema-poster-rail" aria-label="'+escapeHTML(title)+'">'+
    shows.map(seriesCard).join('')+'</div></section>';
}
function cinemaChannelRail(title,subtitle,channels,link){
  if(!channels.length)return '';
  return '<section class="cinema-row">'+cinemaHeading(title,subtitle,link)+
    '<div class="cinema-channel-rail" aria-label="'+escapeHTML(title)+'">'+
    channels.map(channelCard).join('')+'</div></section>';
}
function balancedRecent(items,limit=8){
  const all=uniqueVideos(items).sort((a,b)=>(b.published||b.date||'').localeCompare(a.published||a.date||''));
  const used={};const chosen=[];
  for(const v of all){
    const ch=v.channelId||v.channel||'other';
    if((used[ch]||0)>=2)continue;
    chosen.push(v);used[ch]=(used[ch]||0)+1;
    if(chosen.length>=limit)return chosen;
  }
  for(const v of all){
    if(!chosen.includes(v))chosen.push(v);
    if(chosen.length>=limit)break;
  }
  return chosen;
}
const HOME_CHIPS=[['all','All'],['dramas','TV Shows'],['movies','Movies'],['comedy','Comedy'],['music','Music'],['sports','Sports'],['news','News']];
function homeFeed(chip){
  const lists=chip==='all'?['dramas','movies','comedy','music','sports']:[chip];
  const per=lists.map(cat=>cat==='movies'?movieVideos():catVideos(cat).filter(v=>v.embeddable!==false));
  const out=[],seen=new Set();
  for(let i=0;out.length<60;i++){
    let any=false;
    for(const list of per){const v=list[i];if(v){any=true;if(!seen.has(v.id)){seen.add(v.id);out.push(v)}}}
    if(!any)break;
  }
  return out;
}
function homeIsShort(v){return /#shorts?\b/i.test(v.title||'')||(Number(v.durationSeconds)>0&&Number(v.durationSeconds)<90)}
function homeDate(v){return v.published||v.date||''}
function homeRows(){
  const clean=l=>uniqueVideos(l.filter(v=>v&&v.embeddable!==false&&v.availableGB!==false&&!homeIsShort(v)));
  const byDate=l=>[...l].sort((a,b)=>homeDate(b).localeCompare(homeDate(a)));
  const streams=uniqueVideos([...catVideos('news'),...catVideos('sports'),...catVideos('dramas')].filter(v=>/24\/7|official stream|\blive\b/i.test((v.title||'')+' '+(v.description||''))&&!homeIsShort(v)));
  const cont=(state.history||[]).map(id=>(state.historyData||{})[id]).filter(Boolean).slice(0,12);
  return [
    ['cont','Continue watching',null,cont],
    ['dramas','New drama episodes','dramas',byDate(clean(catVideos('dramas')).filter(v=>/^\d{4}-/.test(homeDate(v))))],
    ['movies','Movies','movies',clean(movieVideos())],
    ['comedy','Comedy & talk shows','comedy',byDate(clean(catVideos('comedy')))],
    ['live','Live TV','news',streams],
    ['music','Music','music',byDate(clean(catVideos('music')))],
    ['creators','Creators & vlogs','youtubers',clean(creatorVideos())],
    ['gaming','Gaming','gaming',clean(gamingVideos())],
    ['kids','Kids','kids',clean(kidsVideos())],
    ['sports','Sports','sports',byDate(clean(catVideos('sports')))],
    ['cooking','Cooking','cooking',clean(cookingVideos())],
    ['news','News','news',byDate(clean(catVideos('news')))]
  ].filter(r=>r[3].length);
}
function heroImg(v){return v.source==='dailymotion'?vthumb(v):'https://i.ytimg.com/vi/'+encodeURIComponent(v.id)+'/maxresdefault.jpg'}
function renderHero(items){
  if(!items.length)return '';
  return '<section class="home-hero" aria-label="Featured">'+items.map((v,i)=>
    '<div class="hero-slide'+(i?'':' on')+'" data-hero="'+i+'"><img src="'+heroImg(v)+'" alt="" onerror="this.onerror=null;this.src=\''+vthumb(v)+'\'"><div class="hero-shade"></div>'+
    '<div class="hero-copy"><span class="hero-tag">'+escapeHTML(v.channel||'')+'</span><h2>'+escapeHTML((v.title||'').split(' | ')[0].replace(/\s*#\S+/g,'').trim())+'</h2>'+
    '<div class="hero-btns"><a class="hero-play" href="'+vurl(v)+'" data-video="'+escapeHTML(v.id)+'">▶ Watch now</a>'+
    '<button type="button" class="hero-add" data-pl-add="'+escapeHTML(v.id)+'">+ Playlist</button></div></div></div>').join('')+
    '<div class="hero-dots">'+items.map((_,i)=>'<button type="button" aria-label="Featured '+(i+1)+'" data-hero-dot="'+i+'"'+(i?'':' class="on"')+'></button>').join('')+'</div></section>';
}
const RW='https://retroworld.eu.cc/';
/* Fixed ad beside the game player. Paste a Display ad unit's slot number from AdSense here. Empty = no ad column. */
const GAME_AD_SLOT='';
function adsAllowed(){try{const c=JSON.parse(localStorage.getItem('pgh_consent_v1')||'null');return !!(c&&c.version===3&&c.googleAds===true)}catch{return false}}
function gameAdMarkup(){if(!GAME_AD_SLOT||!adsAllowed())return '';
  return '<aside class="game-ad" aria-label="Advertisement"><span class="game-ad-label">Advertisement</span><ins class="adsbygoogle" style="display:block;width:300px;height:600px" data-ad-client="ca-pub-7935805760564580" data-ad-slot="'+GAME_AD_SLOT+'"></ins></aside>'}
state.games=state.games||[];
function loadGames(){if(state.gamesLoading||state.games.length)return;state.gamesLoading=true;
  fetch('./data/playables.json?v=2').then(r=>r.json()).then(list=>{state.games=Array.isArray(list)?list:[];if(['home','games'].includes(state.page))paint()}).catch(()=>{}).finally(()=>{state.gamesLoading=false})}
function gameTile(x){return '<button type="button" class="play-tile" data-game="'+escapeHTML(x.slug)+'"><span class="play-art">'+(x.thumb?'<img src="'+RW+escapeHTML(x.thumb)+'" alt="" loading="lazy">':'')+'</span><span class="play-name">'+escapeHTML(x.t)+'</span><span class="play-genre">'+escapeHTML(x.g)+'</span></button>'}
function monthlyGames(n){const L=state.games;if(!L.length)return [];const d=new Date(),m=d.getUTCFullYear()*12+d.getUTCMonth();
  let seed=m*2654435761>>>0;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const order=L.map((g,i)=>[i,(i*7919)%L.length]).sort((a,b)=>a[1]-b[1]).map(x=>L[x[0]]);
  const start=(m*n)%order.length;const out=[];for(let i=0;i<Math.min(n,order.length);i++)out.push(order[(start+i)%order.length]);
  return out.sort(()=>rnd()-.5)}
/* ---------- Shorts: vertical swipe feed ---------- */
const SHORT_CHIPS=[['all','For you'],['dramas','Dramas'],['comedy','Comedy'],['music','Music'],['sports','Sports'],['creators','Creators'],['kids','Kids']];
state.shortsCat=state.shortsCat||'all';
function isShort(v){return /#shorts?\b/i.test(v.title||'')||(Number(v.durationSeconds)>0&&Number(v.durationSeconds)<=60)}
function shortsPool(){
  const cat=state.shortsCat;let base=uniqueVideos([...state.archiveVideos,...state.feed]).filter(v=>v.source!=='dailymotion'&&v.embeddable!==false&&v.availableGB!==false&&isShort(v));
  if(cat==='creators')base=base.filter(v=>v.category==='creators'||v.category==='vloggers'||(typeof CREATOR_CHANNELS!=='undefined'&&CREATOR_CHANNELS.has(v.channelId)));
  else if(cat==='kids')base=base.filter(v=>isKidsVideo(v));
  else if(cat!=='all')base=base.filter(v=>v.category===cat);
  else base=base.filter(v=>v.category!=='news');
  base.sort((a,b)=>isoDate(b).localeCompare(isoDate(a)));
  const fresh=base.slice(0,60),rest=base.slice(60);let seed=new Date().toISOString().slice(0,10).split('-').join('')|0;
  const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  return [...fresh.sort(()=>rnd()-.5),...rest].slice(0,150);
}
let shortsObs=null,shortsSound=false;
function renderShorts(){document.title='Ghar Shorts | PakGharTV';
  const list=shortsPool();
  setTimeout(initShorts,0);
  const chips='<div class="shorts-chips">'+SHORT_CHIPS.map(([id,l])=>'<button type="button" class="yt-chip'+(id===state.shortsCat?' active':'')+'" data-shorts-cat="'+id+'">'+l+'</button>').join('')+'</div>';
  if(!list.length)return chips+'<div class="notice-box">Loading Shorts…</div>';
  return chips+'<div class="shorts-wrap"><div class="shorts-feed" id="shortsFeed">'+list.map((v,i)=>{const id=escapeHTML(v.id);const fav=state.favoriteVideos.includes(v.id);
    return '<section class="short" data-short="'+id+'" data-i="'+i+'"><div class="short-frame"><img class="short-poster" src="https://i.ytimg.com/vi/'+encodeURIComponent(v.id)+'/hqdefault.jpg" alt="" loading="lazy"><div class="short-player"></div>'+
      '<div class="short-info">'+(v.channelId?'<a class="short-chan" href="./search.html?channel='+encodeURIComponent(v.channelId)+'">'+ytAvatar(v.channel)+'<b>'+escapeHTML(v.channel||'')+'</b></a>':'<b>'+escapeHTML(v.channel||'')+'</b>')+'<p>'+escapeHTML((v.title||'').replace(/\s*#\S+/g,'').trim()||v.title||'')+'</p></div></div>'+
      '<div class="short-acts"><button type="button" data-video-fav="'+id+'" class="'+(fav?'saved':'')+'" aria-label="Favourite"><span>'+(fav?'♥':'♡')+'</span><small>Save</small></button>'+
      '<button type="button" data-pl-add="'+id+'" aria-label="Add to playlist"><span>☰+</span><small>Playlist</small></button>'+
      '<button type="button" data-short-share="'+id+'" aria-label="Share"><span>↗</span><small>Share</small></button>'+
      '<button type="button" data-short-sound aria-label="Sound"><span>'+(shortsSound?'🔊':'🔇')+'</span><small>Sound</small></button>'+
      '<a href="https://www.youtube.com/shorts/'+id+'" target="_blank" rel="noopener noreferrer" aria-label="Open on YouTube"><span>▶</span><small>YouTube</small></a></div></section>'}).join('')+'</div>'+
    '<div class="shorts-nav"><button type="button" data-short-step="-1" aria-label="Previous">▲</button><button type="button" data-short-step="1" aria-label="Next">▼</button></div>'+
    (shortsSound?'':'<button type="button" class="shorts-unmute" data-short-unmute>🔇 Tap for sound</button>')+'</div>';
}
function shortEmbed(id){return 'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&playsinline=1&loop=1&playlist='+encodeURIComponent(id)+'&rel=0&modestbranding=1&enablejsapi=1'+(shortsSound?'':'&mute=1')}
function shortCmd(func,args){const f=document.querySelector('.short.playing iframe');if(f)try{f.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[]}),'*')}catch(e){}}
function enableShortSound(){if(shortsSound)return;shortsSound=true;shortCmd('unMute');shortCmd('setVolume',[100]);
  document.querySelectorAll('[data-short-sound] span').forEach(s=>s.textContent='🔊');document.querySelector('.shorts-unmute')?.remove()}
function stepShort(d){const cur=document.querySelector('.short.playing')||document.querySelector('.short');const nx=d>0?cur?.nextElementSibling:cur?.previousElementSibling;if(nx)nx.scrollIntoView({behavior:'smooth',block:'start'})}
function playShort(sec){
  document.querySelectorAll('.short.playing').forEach(o=>{if(o!==sec){o.classList.remove('playing');o.querySelector('.short-player').innerHTML=''}});
  if(!sec||sec.classList.contains('playing'))return;
  sec.classList.add('playing');sec.querySelector('.short-player').innerHTML='<iframe src="'+shortEmbed(sec.dataset.short)+'" title="Short" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  const f=sec.querySelector('iframe');f.addEventListener('load',()=>{setTimeout(()=>{if(shortsSound){shortCmd('unMute');shortCmd('setVolume',[100])}},400)});
  const nx=sec.nextElementSibling;if(nx){const im=nx.querySelector('.short-poster');if(im)im.loading='eager'}
}
function sizeShorts(){const feed=el('shortsFeed');if(!feed)return;const tabs=document.querySelector('.mobile-tabs');
  const tb=tabs&&getComputedStyle(tabs).display!=='none'?tabs.getBoundingClientRect().height:0;
  const h=Math.max(320,Math.round((window.visualViewport?window.visualViewport.height:window.innerHeight)-feed.getBoundingClientRect().top-tb-(tb?0:16)));
  feed.parentElement.style.setProperty('--short-h',h+'px')}
function initShorts(){
  const feed=el('shortsFeed');if(!feed||feed.dataset.ready)return;feed.dataset.ready='1';sizeShorts();
  if(!window.__shortsResize){window.__shortsResize=1;window.addEventListener('resize',sizeShorts);window.visualViewport&&window.visualViewport.addEventListener('resize',sizeShorts)}
  if(shortsObs)shortsObs.disconnect();
  shortsObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>0.6)playShort(e.target)})},{root:feed,threshold:[0.6]});
  feed.addEventListener('pointerdown',enableShortSound,{once:true});
  feed.querySelectorAll('.short').forEach(s=>shortsObs.observe(s));
}
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-shorts-cat]');if(c){state.shortsCat=c.dataset.shortsCat;paint();window.scrollTo(0,0);return}
  if(e.target.closest('[data-short-unmute]')){enableShortSound();return}
  const st=e.target.closest('[data-short-step]');if(st){enableShortSound();stepShort(+st.dataset.shortStep);return}
  if(e.target.closest('[data-short-sound]')){if(!shortsSound){enableShortSound();return}shortsSound=false;shortCmd('mute');document.querySelectorAll('[data-short-sound] span').forEach(s=>s.textContent='🔇');return}
  const sh=e.target.closest('[data-short-share]');if(sh){const url='https://www.youtube.com/shorts/'+sh.dataset.shortShare;
    if(navigator.share)navigator.share({title:'Ghar Shorts on PakGharTV',url}).catch(()=>{});else{try{navigator.clipboard.writeText(url);sh.querySelector('small').textContent='Copied'}catch{}}}
});
document.addEventListener('keydown',e=>{if(state.page!=='shorts'||!el('shortsFeed')||/input|textarea/i.test(document.activeElement?.tagName||''))return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();enableShortSound();stepShort(e.key==='ArrowDown'?1:-1)}
  else if(e.key==='m'||e.key==='M'){document.querySelector('[data-short-sound]')?.click()}});
/* ---------- Rasala Zone ---------- */
state.rasala=state.rasala||null;state.rasalaTab=state.rasalaTab||'originals';
function rasalaCover(x,big){const [a,b]=x.cover||['#333','#999'];const ur=x.lang==='ur'?x.title:(x.titleUr||'');const en=x.lang==='ur'?(x.titleEn||''):x.title;
  return '<div class="ras-cover'+(big?' big':'')+'" style="--a:'+a+';--b:'+b+'"><span class="ras-mast">گھر رسالہ</span>'+(ur?'<span class="ras-ur">'+escapeHTML(ur)+'</span>':'')+'<span class="ras-en">'+escapeHTML(en)+'</span><span class="ras-era"><bdi>'+escapeHTML(x.era||x.year||'')+'</bdi></span></div>'}
function rasalaEps(){const out=[];((state.rasala&&state.rasala.serials)||[]).forEach(se=>se.episodes.forEach(ep=>out.push({id:se.id+'-'+ep.n,lang:'ur',title:ep.title,titleEn:se.titleEn+' · Episode '+ep.n,series:se.title,author:'گھر رسالہ',era:se.era,genre:se.genre,mins:ep.mins,cover:se.cover,body:ep.body,serial:se.id})));return out}
function renderRasala(){document.title='Rasala Zone | PakGharTV';
  if(!state.rasala&&!state.rasalaLoading){state.rasalaLoading=true;fetch('./data/rasala.json?v=2').then(r=>r.json()).then(d=>{state.rasala=d;if(state.page==='rasala')paint()}).catch(()=>{}).finally(()=>{state.rasalaLoading=false})}
  const head='<div class="ras-head"><div><span class="ras-kicker">رسالہ زون</span><h1>Rasala Zone</h1><p>Classic Pakistani romance, the way it used to be read: on a rainy afternoon, with a cup of chai.</p></div></div>';
  const tabs='<div class="shorts-chips ras-tabs">'+[['originals','Ghar Originals'],['serials','Qist-war Serial'],['classics','Urdu Classics']].map(([id,l])=>'<button type="button" class="yt-chip'+(state.rasalaTab===id?' active':'')+'" data-ras-tab="'+id+'">'+l+'</button>').join('')+'</div>';
  if(!state.rasala)return head+tabs+'<div class="notice-box">Loading…</div>';
  let read={};try{read=JSON.parse(localStorage.getItem('pgh_rasala_read')||'{}')}catch{}
  if(state.rasalaTab==='serials'){
    return head+tabs+'<p class="ras-note">Read one episode at a time, the way digests used to publish them: \u201cjari hai\u201d (to be continued).</p>'+(state.rasala.serials||[]).map(se=>'<section class="ras-serial">'+rasalaCover({...se,lang:'ur'},true)+'<div class="ras-serial-meta"><span class="ras-kicker">قسط وار</span><h2 class="ur">'+escapeHTML(se.title)+'</h2><div class="ras-by">'+escapeHTML(se.titleEn)+' · <bdi>'+escapeHTML(se.era)+'</bdi> · '+se.episodes.length+' episodes</div><p>'+escapeHTML(se.blurb)+'</p><div class="ras-eps">'+se.episodes.map(ep=>{const id=se.id+'-'+ep.n;const p=read[id];return '<button type="button" class="ras-ep" data-ras-open="'+id+'"><span class="ras-ep-n">'+ep.n+'</span><span class="ras-ep-t">'+escapeHTML(ep.title)+'</span><span class="ras-ep-s">'+(p>=100?'✓':p?p+'%':ep.mins+' min')+'</span></button>'}).join('')+'</div></div></section>').join('');
  }
  if(state.rasalaTab==='classics'){
    return head+tabs+'<p class="ras-note">Out-of-copyright classics of Urdu fiction. Free scans and texts are linked for each title.</p><div class="ras-grid">'+state.rasala.classics.map(x=>'<article class="ras-card classic">'+rasalaCover({...x,lang:'en',era:x.year})+'<div class="ras-meta"><h3>'+escapeHTML(x.title)+' <bdi class="ras-ur-sm">'+escapeHTML(x.titleUr||'')+'</bdi></h3><div class="ras-by">'+escapeHTML(x.author)+(x.authorUr?' · <bdi>'+escapeHTML(x.authorUr)+'</bdi>':'')+' · <bdi>'+escapeHTML(x.year)+'</bdi></div><p>'+escapeHTML(x.summary)+'</p><a class="app-btn primary" href="'+escapeHTML(x.read)+'" target="_blank" rel="noopener noreferrer"><b>'+escapeHTML(x.readLabel)+' ↗</b></a></div></article>').join('')+'</div>';
  }
  return head+tabs+'<p class="ras-note">Original short stories written for PakGharTV in the spirit of the old digests. All characters are fictional.</p><div class="ras-grid">'+state.rasala.originals.map(x=>'<button type="button" class="ras-card" data-ras-open="'+escapeHTML(x.id)+'">'+rasalaCover(x)+'<div class="ras-meta"><h3'+(x.lang==='ur'?' class="ur"':'')+'>'+escapeHTML(x.title)+'</h3><div class="ras-by">'+(x.lang==='ur'?'Urdu':'English')+' · <bdi>'+escapeHTML(x.era)+'</bdi> · '+x.mins+' min read'+(read[x.id]?' · <span class="ras-done">'+(read[x.id]>=100?'✓ Read':read[x.id]+'%')+'</span>':'')+'</div></div></button>').join('')+'</div>';
}
function openRasala(id){if(!state.rasala)return;const E=rasalaEps();const L=E.some(x=>x.id===id)?E:state.rasala.originals;const i=L.findIndex(x=>x.id===id);const x=L[i];if(!x)return;
  let ov=el('rasReader');if(!ov){ov=document.createElement('div');ov.id='rasReader';ov.className='ras-reader';document.body.appendChild(ov);
    ov.addEventListener('scroll',()=>{const p=Math.min(100,Math.round(ov.scrollTop/(ov.scrollHeight-ov.clientHeight)*100));const bar=ov.querySelector('.ras-progress i');if(bar)bar.style.width=p+'%';
      try{const r=JSON.parse(localStorage.getItem('pgh_rasala_read')||'{}');if(!r[ov.dataset.id]||p>r[ov.dataset.id]){r[ov.dataset.id]=p;localStorage.setItem('pgh_rasala_read',JSON.stringify(r))}}catch{}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)closeRasala()})}
  let fs=18;try{fs=+localStorage.getItem('pgh_rasala_fs')||18}catch{}
  const nx=x.serial?(L[i+1]&&L[i+1].serial===x.serial?L[i+1]:null):L[(i+1)%L.length];
  ov.dataset.id=x.id;ov.style.setProperty('--fs',fs+'px');
  ov.innerHTML='<div class="ras-progress"><i></i></div><div class="ras-bar"><button type="button" class="game-btn" data-ras-close>✕ Close</button><div class="ras-size"><button type="button" class="game-btn ras-listen" data-ras-listen>▶ '+(x.lang==='ur'?'سنیں · Listen':'Listen')+'</button><button type="button" class="game-btn" data-ras-rate title="Reading speed">1×</button><button type="button" class="game-btn" data-ras-fs="-1" aria-label="Smaller text">A−</button><button type="button" class="game-btn" data-ras-fs="1" aria-label="Bigger text">A+</button></div></div>'+
    '<article class="ras-page'+(x.lang==='ur'?' ur':'')+'" dir="'+(x.lang==='ur'?'rtl':'ltr')+'" lang="'+x.lang+'">'+rasalaCover(x,true)+(x.series?'<div class="ras-series">'+escapeHTML(x.series)+'</div>':'')+'<h1>'+escapeHTML(x.title)+'</h1><div class="ras-by">'+escapeHTML(x.author)+' · '+escapeHTML(x.era)+' · '+escapeHTML(x.genre)+'</div>'+
    x.body.map((p,k)=>'<p data-k="'+k+'">'+escapeHTML(p)+'</p>').join('')+'<div class="ras-end">✦ ✦ ✦</div><p class="ras-fic">'+(x.lang==='ur'?'یہ کہانی فرضی ہے۔ پاک گھر ٹی وی کے لیے لکھی گئی۔':'This story is fiction, written for PakGharTV.')+'</p>'+
    (nx?'<button type="button" class="ras-next" data-ras-open="'+escapeHTML(nx.id)+'"><small>'+(x.serial?'اگلی قسط · Next episode':'Next story')+'</small><b>'+escapeHTML(nx.title)+'</b></button>':'<button type="button" class="ras-next" data-ras-close><small>Serial complete</small><b>Back to Rasala Zone</b></button>')+'</article>';
  ov.hidden=false;ov.scrollTop=0;document.body.classList.add('game-open');rasStop();ov.dataset.lang=x.lang;rasCur=x;
}
/* Rasala narration: recorded MP3 if a story has one, otherwise the device's own voices */
let rasCur=null,rasQueue=[],rasPlaying=false,rasRate=1,rasAudio=null;
function rasVoice(lang){const vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
  const pref=lang==='ur'?['ur-PK','ur-IN','ur']:['en-GB','en-IN','en-PK','en-AU','en-US','en'];
  for(const p of pref){const v=vs.filter(v=>v.lang&&v.lang.replace('_','-').toLowerCase().startsWith(p.toLowerCase()));if(v.length)return v.find(x=>/natural|neural|google|online/i.test(x.name))||v[0]}return null}
function rasChunks(text){const out=[];let buf='';text.split(/(?<=[.!?۔؟])\s+/).forEach(s=>{if((buf+' '+s).length>220&&buf){out.push(buf);buf=s}else buf=buf?buf+' '+s:s});if(buf)out.push(buf);return out}
function rasSetBtn(){const b=document.querySelector('[data-ras-listen]');if(b)b.textContent=(rasPlaying?'⏸ ':'▶ ')+(rasCur&&rasCur.lang==='ur'?'سنیں · Listen':'Listen')}
function rasMark(k){document.querySelectorAll('.ras-page p.reading').forEach(p=>p.classList.remove('reading'));const p=document.querySelector('.ras-page p[data-k="'+k+'"]');if(p){p.classList.add('reading');p.scrollIntoView({behavior:'smooth',block:'center'})}}
function rasStop(){rasPlaying=false;rasQueue=[];try{speechSynthesis.cancel()}catch(e){}if(rasAudio){rasAudio.pause();rasAudio=null}document.querySelectorAll('.ras-page p.reading').forEach(p=>p.classList.remove('reading'));rasSetBtn()}
function rasNext(){if(!rasPlaying)return;const it=rasQueue.shift();if(!it){rasStop();return}
  rasMark(it.k);const u=new SpeechSynthesisUtterance(it.t);const v=rasVoice(rasCur.lang);if(v)u.voice=v;u.lang=v?v.lang:(rasCur.lang==='ur'?'ur-PK':'en-GB');u.rate=rasRate*(rasCur.lang==='ur'?0.95:1);
  u.onend=()=>rasNext();u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')rasNext()};speechSynthesis.speak(u)}
function rasStart(){if(!rasCur)return;
  if(rasCur.audio){rasAudio=new Audio(rasCur.audio);rasAudio.playbackRate=rasRate;rasAudio.onended=rasStop;rasAudio.play().catch(()=>{});rasPlaying=true;rasSetBtn();return}
  if(!('speechSynthesis' in window)){alert('Your browser cannot read aloud. Try Chrome or Edge.');return}
  const v=rasVoice(rasCur.lang);
  if(!v&&rasCur.lang==='ur'){alert('This device has no Urdu voice yet.\\n\\nAndroid: Settings → Accessibility (or General management) → Text-to-speech → Google → Install voice data → اردو.\\nWindows: Settings → Time & language → Speech → Add voices → Urdu.\\n\\nThe English stories will read aloud on any device.');return}
  const paras=[...document.querySelectorAll('.ras-page p[data-k]')];const start=Math.max(0,paras.findIndex(p=>p.getBoundingClientRect().bottom>120));
  rasQueue=[];paras.slice(start).forEach(p=>rasChunks(p.textContent).forEach(t=>rasQueue.push({k:p.dataset.k,t})));
  try{speechSynthesis.cancel()}catch(e){}rasPlaying=true;rasSetBtn();rasNext()}
if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-ras-listen]')){if(rasPlaying){rasStop()}else rasStart();return}
  const r=e.target.closest('[data-ras-rate]');if(r){rasRate=rasRate===1?1.2:rasRate===1.2?0.85:1;r.textContent=rasRate+'×';if(rasAudio)rasAudio.playbackRate=rasRate;else if(rasPlaying){rasStop();rasStart()}}
});
function closeRasala(){rasStop();const ov=el('rasReader');if(ov){ov.hidden=true;document.body.classList.remove('game-open');if(state.page==='rasala')paint()}}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-ras-tab]');if(t){state.rasalaTab=t.dataset.rasTab;paint();return}
  const o=e.target.closest('[data-ras-open]');if(o){openRasala(o.dataset.rasOpen);return}
  if(e.target.closest('[data-ras-close]')){closeRasala();return}
  const f=e.target.closest('[data-ras-fs]');if(f){const ov=el('rasReader');let fs=parseInt(getComputedStyle(ov).getPropertyValue('--fs'))||18;fs=Math.max(14,Math.min(28,fs+2*(+f.dataset.rasFs)));ov.style.setProperty('--fs',fs+'px');try{localStorage.setItem('pgh_rasala_fs',fs)}catch{}}
});
state.blog=state.blog||[];
function renderBlog(){document.title='Blog | PakGharTV';
  if(!state.blog.length&&!state.blogLoading){state.blogLoading=true;fetch('./data/blog.json?v=2').then(r=>r.json()).then(l=>{state.blog=Array.isArray(l)?l:[];if(state.page==='blog')paint()}).catch(()=>{}).finally(()=>{state.blogLoading=false})}
  if(!state.blog.length)return '<div class="notice-box">Loading…</div>';
  const fmt=d=>{try{return new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch{return d}};
  const block=([t,c])=>t==='h2'?'<h2>'+c+'</h2>':t==='ul'?'<ul>'+c.map(x=>'<li>'+x+'</li>').join('')+'</ul>':t==='callout'?'<div class="blog-callout">'+c+'</div>':t==='img'?'<figure class="blog-fig"><img src="'+escapeHTML(c.src)+'" alt="'+escapeHTML(c.alt||'')+'" loading="lazy">'+(c.cap?'<figcaption>'+c.cap+'</figcaption>':'')+'</figure>':t==='cta'?'<p class="blog-cta"><a href="'+escapeHTML(c.href)+'">'+c.text+'</a></p>':t==='sign'?'<p class="blog-sign">— '+c+'</p>':'<p>'+c+'</p>';
  return '<div class="blog-wrap">'+state.blog.map(p=>'<article class="blog-post" id="'+escapeHTML(p.id)+'"><div class="blog-hero"><span class="blog-tag">'+escapeHTML(p.tag)+'</span><h1>'+escapeHTML(p.title)+'</h1><p class="blog-sub">'+escapeHTML(p.sub)+'</p><div class="blog-meta"><span class="blog-logo">g</span><span>PakGharTV team · '+fmt(p.date)+' · '+escapeHTML(p.read)+'</span></div></div><div class="blog-body">'+p.body.map(block).join('')+'</div></article>').join('')+'</div>';
}
state.apps=state.apps||[];
let pwaPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pwaPrompt=e;document.querySelectorAll('[data-pwa-install]').forEach(b=>b.hidden=false)});
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('./sw.js').catch(()=>{})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pwa-install]');if(!b)return;
  if(pwaPrompt){pwaPrompt.prompt();pwaPrompt.userChoice.finally(()=>{pwaPrompt=null})}
  else alert(/iphone|ipad/i.test(navigator.userAgent)?'On iPhone: tap the Share button in Safari, then "Add to Home Screen".':'Use your browser menu and choose "Install app" or "Add to Home screen".')});
function renderApps(){document.title='Apps | PakGharTV';loadGames();
  if(!state.apps.length&&!state.appsLoading){state.appsLoading=true;fetch('./data/apps.json?v=1').then(r=>r.json()).then(l=>{state.apps=Array.isArray(l)?l:[];if(state.page==='apps')paint()}).catch(()=>{}).finally(()=>{state.appsLoading=false})}
  const head='<div class="games-head"><h1><span class="pl-logo">▦</span> Apps</h1><p>Free Android apps and games from Digital Eye, the team behind Retro World. No accounts, no sign-ups.</p><a class="chan-yt" href="'+RW+'apps.html" target="_blank" rel="noopener noreferrer">Open on Retro World ↗</a></div>';
  if(!state.apps.length)return head+'<div class="notice-box">Loading apps…</div>';
  return head+'<div class="apps-list">'+state.apps.map(a=>{
    const chips=(a.chips||[]).slice(0,5).map(c=>'<span class="app-chip'+(/^free$/i.test(c)?' free':'')+'">'+escapeHTML(c)+'</span>').join('');
    const btns=(a.actions||[]).map((x,i)=>'<a class="app-btn'+(i===0?' primary':'')+'" href="'+escapeHTML(x.href)+'" target="_blank" rel="noopener noreferrer"><b>'+escapeHTML(x.label)+'</b><small>'+escapeHTML(x.note)+'</small></a>').join('')+
      (a.install?'<button type="button" class="app-btn" data-pwa-install><b>⊕ Install on this device</b><small>PC, iPhone or Android, from your browser</small></button>':'')+(a.play?'<button type="button" class="app-btn play-tile app-play" data-game="'+escapeHTML(a.play)+'"><b>▶ Play here</b><small>No download needed</small></button>':(/^retro world/i.test(a.name)?'<a class="app-btn" href="./games.html"><b>▶ Play here</b><small>Browse the games</small></a>':''));
    const shots=(a.shots||[]).map(u=>'<img src="'+escapeHTML(u)+'" alt="" loading="lazy">').join('');
    const feats=(a.features||[]).slice(0,4).map(f=>'<li>'+escapeHTML(f)+'</li>').join('');
    return '<article class="app-card"><div class="app-top"><img class="app-icon" src="'+escapeHTML(a.icon)+'" alt="" loading="lazy"><div class="app-meta"><h2>'+escapeHTML(a.name)+'</h2><div class="app-by">'+escapeHTML(a.by)+'</div><p>'+escapeHTML(a.tag)+'</p><div class="app-chips">'+chips+'</div></div></div>'+
      '<div class="app-btns">'+btns+'</div>'+(shots?'<div class="app-shots">'+shots+'</div>':'')+(feats?'<ul class="app-feats">'+feats+'</ul>':'')+'</article>'}).join('')+'</div>';
}
function playablesShelf(){loadGames();if(!state.games.length)return '';
  return '<section class="shelf playables" data-shelf="games"><div class="shelf-head"><h2><span class="pl-logo">▶</span> Playables <small>This month&#39;s picks from Retro World</small></h2><a class="shelf-all" href="./games.html">See all '+state.games.length+' games</a></div><div class="shelf-row play-row">'+monthlyGames(18).map(gameTile).join('')+'</div></section>'}
function renderGames(){loadGames();document.title='Games | PakGharTV';
  return '<div class="games-head"><h1><span class="pl-logo">▶</span> Playables</h1><p>Free games from Retro World. Play right here, no download.</p><a class="chan-yt" href="'+RW+'" target="_blank" rel="noopener noreferrer">Visit Retro World ↗</a></div>'+
    (state.games.length?'<div class="shelf-head"><h2>This month\'s picks</h2></div><div class="games-grid">'+monthlyGames(12).map(gameTile).join('')+'</div><div class="shelf-head"><h2>All games</h2></div><div class="games-grid">'+state.games.map(gameTile).join('')+'</div>':'<div class="notice-box">Loading games…</div>')}
function openGame(slug){const x=state.games.find(g=>g.slug===slug);if(!x)return;
  let ov=el('gameOverlay');
  if(!ov){ov=document.createElement('div');ov.id='gameOverlay';ov.className='game-overlay';document.body.appendChild(ov);
    ov.addEventListener('click',e=>{if(e.target.closest('[data-game-close]'))closeGame();else if(e.target.closest('[data-game-fs]')){const f=ov.querySelector('iframe');(f.requestFullscreen||f.webkitRequestFullscreen||function(){}).call(f)}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden&&!document.fullscreenElement)closeGame()})}
  const more=state.games.filter(g=>g.slug!==slug).sort(()=>Math.random()-.5).slice(0,12);
  ov.innerHTML='<div class="game-shell" role="dialog" aria-label="'+escapeHTML(x.t)+'"><div class="game-bar"><button type="button" class="game-btn" data-game-close>✕ Close</button><div class="game-title"><b>'+escapeHTML(x.t)+'</b><span>'+escapeHTML(x.g)+' · Retro World</span></div><div class="game-acts"><button type="button" class="game-btn" data-game-fs>⛶ Fullscreen</button><a class="game-btn primary" href="'+RW+'" target="_blank" rel="noopener noreferrer">More games on Retro World ↗</a></div></div>'+
    '<div class="game-main'+(gameAdMarkup()?' has-ad':'')+'"><div class="game-stage"><iframe src="'+RW+escapeHTML(x.src)+'" title="'+escapeHTML(x.t)+'" allow="fullscreen; autoplay; gamepad; accelerometer; gyroscope" allowfullscreen></iframe></div>'+gameAdMarkup()+'</div>'+
    '<div class="game-more"><div class="shelf-head"><h2>More games</h2><a class="shelf-all" href="./games.html">See all</a></div><div class="shelf-row play-row">'+more.map(gameTile).join('')+'</div></div></div>';
  ov.hidden=false;document.body.classList.add('game-open');ov.scrollTop=0;if(ov.querySelector('ins.adsbygoogle')){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}}}
function closeGame(){const ov=el('gameOverlay');if(!ov)return;ov.hidden=true;ov.innerHTML='';document.body.classList.remove('game-open')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-game]');if(t&&t.classList.contains('play-tile')){e.preventDefault();e.stopPropagation();if(!state.games.length)return;openGame(t.dataset.game)}},true);
function renderShelf([id,title,page,list]){
  return '<section class="shelf" data-shelf="'+id+'"><div class="shelf-head"><h2>'+escapeHTML(title)+'</h2>'+
    (page?'<a class="shelf-all" href="'+routeURL(page)+'">See all</a>':'')+'</div>'+
    '<div class="shelf-row">'+list.slice(0,16).map(videoCard).join('')+'</div></section>';
}
function renderHome(){
  const chip=HOME_CHIPS.some(c=>c[0]===state.homeChip)?state.homeChip:'all';
  const chips=HOME_CHIPS.map(([id,label])=>'<button type="button" class="yt-chip'+(id===chip?' active':'')+'" data-home-chip="'+id+'">'+escapeHTML(label)+'</button>').join('')+
    '<a class="yt-chip" href="./games.html">Games</a>';
  const bar='<div class="yt-chips" role="group" aria-label="Browse by category">'+chips+'</div>';
  if(chip!=='all'){const videos=homeFeed(chip);
    return bar+(videos.length?'<div class="media-grid yt-grid">'+videos.map(videoCard).join('')+'</div>':'<div class="notice-box">Loading the latest videos…</div>')}
  const rows=homeRows(),get=k=>(rows.find(r=>r[0]===k)||[])[3]||[];
  const feed=homeFeed('all').filter(v=>!homeIsShort(v)&&!ytLive(v));
  if(!feed.length)return bar+'<div class="notice-box">Loading the latest videos…</div>';
  const grid=l=>'<div class="media-grid yt-grid">'+l.map(videoCard).join('')+'</div>';
  const shelf=(id,t,p,l)=>l.length?renderShelf([id,t,p,l]):'';
  const cont=get('cont');
  return bar+(cont.length?shelf('cont','Continue watching',null,cont):'')+grid(feed.slice(0,12))+playablesShelf()+spotlightShelf()+shelf('live','Live TV','news',get('live'))+grid(feed.slice(12,24))+shelf('movies','Movies','movies',get('movies'))+grid(feed.slice(24));
}
let heroTimer=null;
function startHero(){
  clearInterval(heroTimer);const box=document.querySelector('.home-hero');if(!box)return;
  const slides=[...box.querySelectorAll('.hero-slide')],dots=[...box.querySelectorAll('[data-hero-dot]')];let cur=0;
  const go=n=>{cur=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('on',i===cur));dots.forEach((d,i)=>d.classList.toggle('on',i===cur))};
  dots.forEach(d=>d.onclick=()=>{go(+d.dataset.heroDot);clearInterval(heroTimer)});
  if(slides.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)heroTimer=setInterval(()=>{if(document.body.contains(box))go(cur+1);else clearInterval(heroTimer)},7000);
}
function feedSection(vids){if(vids.length)return `<div class="media-grid">${vids.slice(0,8).map(videoCard).join('')}</div>`;return `<div class="notice-box" id="latestNotice"><span class="status-pill ${state.backend?'live':''}"><span class="mini-dot"></span>${state.feedLoading?'Fetching recent uploads…':state.backend?'Recent official uploads indexed':'Starter library available'}</span> &nbsp; ${state.feedLoading?'Loading videos from official channels.':state.backend?'Recent uploads are temporarily unavailable. You can still browse the channels below.':'New uploads appear after scheduled updates. Browse the official channels if listings are currently unavailable.'}</div>`}
function renderInfo(){return `<div class="notice-box">💡 <b>Watching from outside Pakistan?</b> YouTube decides which videos play in each country, and individual publishers can disable embeds. If an embedded player is unavailable, use <b>Open on YouTube</b>. For some region-restricted shows, you may consider using a VPN at your own discretion, but access is not guaranteed and local laws and platform terms still apply. <b>VPN use is entirely your responsibility:</b> PakGharTV does not provide or configure VPNs, control third-party restrictions, or take responsibility for how you use a VPN.</div>`}

const FEATURED_MOVIES=[
 {id:'htZXQ5wIxAg',title:'Sharpasand — Full Movie | Naumaan Ijaz · Hareem Farooq · Hira Mani | ARY Films',date:'2026-08-13'},
 {id:'qHaUmAGJl0s',title:'Neeli Zinda Hai — Full Movie | Urwa Hocane · Mohib Mirza | ARY Films',date:'2026-08-23'},
 {id:'rQlXffmfNVA',title:'Main Manto Nahi Hoon — Full Movie | Humayun Saeed · Sajal Aly | ARY Films',date:'2026-07-05'},
 {id:'XOTBrzyhZyo',title:'Kabhi Main Kabhi Tum — Full Movie Edition | Hania Aamir · Fahad Mustafa | ARY Films',date:'2026-06-07'}
].map(v=>({...v,channel:'ARY Films',channelId:'aryfilms',category:'movies',
  published:v.date+'T00:00:00Z',
  description:'Full-length edition shared on the verified ARY Films YouTube channel. May be an edited drama serial rather than a theatrical film.'}));
const FEATURED_MOVIE=FEATURED_MOVIES[0];
function movieVideos(){
  // Include only full-length titles from the checked publishers; never mix
  // in trailers, music tracks, short clips or arbitrary reuploads.
  const verified=uniqueVideos([...state.archiveVideos,...state.feed].filter(v=>
    v.category==='movies'&&Number(v.durationSeconds)>=3600&&
    v.embeddable!==false&&v.availableGB!==false));
  return uniqueVideos([...verified,...FEATURED_MOVIES]).sort((a,b)=>
    (b.published||b.date||'').localeCompare(a.published||a.date||''));
}
function latestVideos(){const d=v=>v.published||v.date||'';return uniqueVideos([...catVideos('dramas'),...movieVideos(),...catVideos('comedy')].filter(v=>v.embeddable!==false&&/^\d{4}-/.test(d(v)))).sort((a,b)=>d(b).localeCompare(d(a)))}
const FOOD_CHANNELS=new Set(['foodfusion','kunfoods','kitchenamna','ruby','ijazfood','villagefood','streetfoodpk']);
function cookingVideos(){return uniqueVideos([...state.archiveVideos,...state.feed].filter(v=>(FOOD_CHANNELS.has(v.channelId)||v.category==='cooking')&&v.embeddable!==false&&v.availableGB!==false)).sort((a,b)=>(b.published||b.date||'').localeCompare(a.published||a.date||''))}
const CREATOR_CHANNELS=new Set(['ducky','rhs','maaz','irfanjunejo','wildlens','junaid','mooroo']);
const KIDS_CHANNELS=new Set(['kidsland','kidsmadani','salamkids','urdukidsstudio']);
function isKidsVideo(v){return !!v&&KIDS_CHANNELS.has(v.channelId)}
function kidsVideos(){const all=uniqueVideos([...state.archiveVideos,...state.feed].filter(v=>KIDS_CHANNELS.has(v.channelId)&&v.embeddable!==false&&v.availableGB!==false)).sort((a,b)=>isoDate(b).localeCompare(isoDate(a)));
  const by={};all.forEach(v=>(by[v.channelId]=by[v.channelId]||[]).push(v));const qs=Object.values(by),out=[];
  for(let i=0;out.length<all.length;i++)qs.forEach(q=>{if(q[i])out.push(q[i])});return out}
const GAMING_CHANNELS=new Set(['duckyextra','staranonymous','mrjayplays','legendsam']);
function gamingVideos(){return uniqueVideos([...state.archiveVideos,...state.feed].filter(v=>(GAMING_CHANNELS.has(v.channelId)||v.category==='gaming')&&v.embeddable!==false&&v.availableGB!==false)).sort((a,b)=>isoDate(b).localeCompare(isoDate(a)))}
function creatorVideos(){return uniqueVideos([...state.archiveVideos,...state.feed].filter(v=>(CREATOR_CHANNELS.has(v.channelId)||v.category==='creators')&&v.embeddable!==false&&v.availableGB!==false)).sort((a,b)=>(b.published||b.date||'').localeCompare(a.published||a.date||''))}
function categoryList(cat){return cat==='kids'?kidsVideos():cat==='gaming'?gamingVideos():cat==='youtubers'?creatorVideos():cat==='cooking'?cookingVideos():cat==='latest'?latestVideos():cat==='movies'?movieVideos():catVideos(cat).filter(v=>v.embeddable!==false)}
function renderCategory(cat){
  const list=categoryList(cat);
  const chans=[...new Set(list.map(v=>v.channel).filter(Boolean))].slice(0,14);
  const f=cat!=='dramas'&&chans.includes(state.channelFilter)?state.channelFilter:'';
  const shown=f?list.filter(v=>v.channel===f):list;
  const chips='<button type="button" class="yt-chip'+(f?'':' active')+'" data-chan-chip="">All</button>'+
    chans.map(c=>'<button type="button" class="yt-chip'+(c===f?' active':'')+'" data-chan-chip="'+escapeHTML(c)+'">'+escapeHTML(c)+'</button>').join('');
  return (cat==='dramas'?'':'<div class="yt-chips" role="group" aria-label="Filter by channel">'+chips+'</div>')+
    (shown.length?'<div class="media-grid yt-grid">'+shown.slice(0,state.visibleVideos).map(videoCard).join('')+'</div>'+
      (shown.length>state.visibleVideos?'<div class="load-more"><button type="button" class="btn-secondary" data-video-more>Show more</button></div>':'')
      :'<div class="notice-box">Loading the latest videos…</div>');
}
function renderFavourites(){const ch=CHANNELS.filter(c=>state.favoriteChannels.includes(c.id));const starred=LIBRARY.filter(s=>state.favoriteShows.includes(s.id));const videos=uniqueVideos([...state.archiveVideos,...SEED_VIDEOS,...state.feed,...state.searchResults,...Object.values(state.savedVideoData)]).filter(v=>state.favoriteVideos.includes(v.id));return `<div class="page-title"><span class="eyebrow">JUST FOR YOU</span><h1>♡ My Favourites</h1><p>Saved on this device. Your favourite channels are always just one tap away.</p></div>${!ch.length&&!state.favoriteVideos.length&&!starred.length?`<div class="empty-state" style="margin-top:24px"><div class="empty-emoji">💛</div><h3>No favourites yet</h3><p>Tap the heart on any video or channel to make it easy to find next time.</p><button class="btn-primary" data-nav="home" type="button">Discover videos</button></div>`:''}${starred.length?`${sectionHead('Saved programmes','Pick a series and choose an episode.')}<div class="series-grid">${starred.map(seriesCard).join('')}</div>`:''}${ch.length?`${sectionHead('Saved channels','Your easy-access channel list.')}<div class="channel-grid">${ch.map(channelCard).join('')}</div>`:''}${state.favoriteVideos.length?`${sectionHead('Saved videos','Videos you wanted to watch again.')} ${videos.length?`<div class="media-grid">${videos.map(videoCard).join('')}</div>`:`<div class="notice-box">Some saved videos are from a past search. Search for them again to reload their details.</div>`}`:''}`}
function searchYouTube(q){return `https://www.youtube.com/results?search_query=${encodeURIComponent(q+' Pakistani official')}`}
function renderSearch(){const q=state.query.trim();const lower=q.toLocaleLowerCase();const videos=uniqueVideos([...state.searchResults,...state.archiveVideos,...state.feed,...SEED_VIDEOS]).filter(v=>!lower||`${v.title} ${v.channel} ${v.description||''}`.toLocaleLowerCase().includes(lower));const channels=CHANNELS.filter(c=>!lower||`${c.name} ${c.description}`.toLocaleLowerCase().includes(lower));const catalogue=LIBRARY.filter(s=>!lower||`${s.name} ${s.network} ${(s.aliases||[]).join(' ')}`.toLocaleLowerCase().includes(lower));const shows=SHOWS.filter(s=>!lower||`${s.name} ${s.channel} ${s.description}`.toLocaleLowerCase().includes(lower));const any=videos.length+channels.length+shows.length+catalogue.length;return `<div class="page-title"><span class="eyebrow">FIND WHAT YOU LOVE</span><h1>Search ${q?`for “<span class="search-term">${escapeHTML(q)}</span>”`:'Pakistani TV'}</h1><p>Look for full drama episodes, talk shows, news, and Pakistani creators — English or Urdu.</p></div>
<div class="search-options"><span class="status-pill ${state.backend?'live':''}"><span class="mini-dot"></span>${state.searchLoading?'Searching…':state.backend?(state.apiMode==='youtube'?'YouTube search enabled':'Official channel feed search'):'Starter catalogue search'}</span>${state.searchLoading?'<span class="spinner"></span>':''}${q?`<a class="btn-secondary" href="${escapeHTML(searchYouTube(q))}" target="_blank" rel="noopener noreferrer">↗ Search all YouTube</a>`:''}</div>
${q?`<div class="result-banner">🔎 ${state.searchLoading?'Looking for videos...':`Showing matches from the catalogue${state.searchMode==='youtube'?' and YouTube':''}.`} ${state.searchMessage?`<span>${escapeHTML(state.searchMessage)}</span>`:''}</div>`:''}
${videos.length?`${sectionHead('Videos',`${videos.length} available result${videos.length===1?'':'s'}`)}<div class="media-grid">${videos.slice(0,40).map(videoCard).join('')}</div>`:''}
${q&&!any&&!state.searchLoading?`<div class="empty-state"><div class="empty-emoji">🔎</div><h3>No matching videos in this catalogue</h3><p>For a full YouTube search, use the button below. Or try a shorter search, like “Humsafar”, “Capital Talk” or “Geo”.</p><a class="btn-primary" href="${escapeHTML(searchYouTube(q))}" target="_blank" rel="noopener noreferrer">Search YouTube ↗</a></div>`:''}`}

/* Optional owner-supplied movie banner pictures. Until uploaded, show genuine
   publisher movie thumbnails as fallback rather than broken images. */
let movieHeadlineTimer=null;
function paint(){renderNav();if(state.page==='radio'){document.documentElement.lang=state.language==='ur'?'ur':'en';return}if(state.page==='random'){renderRandom();return}el('mainContent').innerHTML=state.page==='home'?renderHome():state.page==='today'?renderToday():state.page==='show'?renderShowPage():state.page==='favourites'?renderFavourites():state.page==='playlists'?renderPlaylists():state.page==='channel'?renderChannel():state.page==='games'?renderGames():state.page==='apps'?renderApps():state.page==='blog'?renderBlog():state.page==='shorts'?renderShorts():state.page==='rasala'?renderRasala():state.page==='spotlight'?renderSpotlight():state.page==='search'?renderSearch():renderCategory(state.page);document.dispatchEvent(new Event('paktv:paint'));if(state.page==='search'){el('searchInput').value=state.query}document.documentElement.lang=state.language==='ur'?'ur':'en';const s=el('searchInput');s.placeholder=state.language==='ur'?'ڈرامے، خبریں، ٹاک شوز، یوٹیوبرز تلاش کریں...':'Search dramas, movies, videos & more...'}
function toast(message){el('toast').textContent=message;el('toast').classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el('toast').classList.remove('show'),2200)}
function favVideo(id){const set=new Set(state.favoriteVideos);const v=pickVideo(id);if(set.has(id)){set.delete(id);delete state.savedVideoData[id]}else{set.add(id);if(v)state.savedVideoData[id]=v}state.favoriteVideos=[...set];safeSet('pgh_video_favs',state.favoriteVideos);safeSet('pgh_video_data',state.savedVideoData);toast(set.has(id)?'Video saved to favourites ♥':'Video removed from favourites');if(state.currentVideo?.id===id)el('playerFav').textContent=set.has(id)?'♥ Saved':'♡ Save';paint()}
function favChannel(id){const set=new Set(state.favoriteChannels);set.has(id)?set.delete(id):set.add(id);state.favoriteChannels=[...set];safeSet('pgh_channel_favs',state.favoriteChannels);toast(set.has(id)?'Channel added to favourites ♥':'Channel unpinned');paint()}
function pickVideo(id){return uniqueVideos([...state.searchResults,...state.archiveVideos,...state.feed,...FEATURED_MOVIES,...SEED_VIDEOS,...Object.values(state.savedVideoData)]).find(v=>v.id===id)}

function saveWatchPosition(finished=false){
 const v=state.currentVideo;if(!v)return;
 const id=v.id,player=state.ytPlayer,all=state.watchProgress&&typeof state.watchProgress==='object'?state.watchProgress:{};
 if(finished){delete all[id];state.watchProgress=all;safeSet('pgh_watch_progress',all);return}
 if(!player||typeof player.getCurrentTime!=='function'||typeof player.getDuration!=='function')return;
 try{
   const seconds=Math.floor(Number(player.getCurrentTime())),duration=Math.floor(Number(player.getDuration()));
   if(!Number.isFinite(seconds)||!Number.isFinite(duration)||duration<60)return;
   if(seconds>15&&seconds<duration-20){
     all[id]={seconds,duration,updated:Date.now()};
     state.watchProgress=all;
     const keep=Object.entries(all).sort((a,b)=>(b[1]?.updated||0)-(a[1]?.updated||0)).slice(0,40);
     safeSet('pgh_watch_progress',Object.fromEntries(keep));
   }else if(seconds>=duration-20){delete all[id];state.watchProgress=all;safeSet('pgh_watch_progress',all)}
 }catch{}
}

let youtubeAPILoading=false;
function loadPlayerApi(){if(youtubeAPILoading||window.YT?.Player)return;youtubeAPILoading=true;const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;document.head.appendChild(script)}
window.onYouTubeIframeAPIReady=()=>{state.ytLoaded=true;if(state.currentVideo)installIframePlayer(state.currentVideo.id)};
function installIframePlayer(videoId){if(!window.YT?.Player||!state.currentVideo||state.currentVideo.id!==videoId)return;try{state.ytPlayer=new YT.Player('youtubeFrame',{events:{onReady:(ev)=>{if(state.resumeVideoId===videoId){const previous=state.watchProgress?.[videoId];if(previous&&Number.isFinite(previous.seconds)&&previous.seconds>15){try{ev.target.seekTo(previous.seconds,true)}catch{}}}state.resumeVideoId=null;},onError:(ev)=>{const box=el('playbackNotice');if(!state.currentVideo||state.currentVideo.id!==videoId)return;const error=Number(ev.data);let msg=error===101||error===150?'This publisher does not allow this video in embedded players.':error===153?'YouTube needs a normal website address to play this embed. Start PakGharTV through its included server, or open this video on YouTube.':error===100?'This video was removed or is private.':'YouTube could not play this video here. It might be restricted in your country, unavailable, or blocked from embedding.';box.textContent=msg+' Try “Open on YouTube” to view the original upload.';box.hidden=false},onStateChange:(ev)=>{if(ev.data===1&&state.currentVideo){state.history=[state.currentVideo.id,...state.history.filter(x=>x!==state.currentVideo.id)].slice(0,25);safeSet('pgh_history',state.history)}if(ev.data===2)saveWatchPosition();if(ev.data===0)saveWatchPosition(true)}}})}catch(e){console.warn('YouTube player setup:',e)}}
async function checkVideoAvailability(id){try{const resp=await fetch(`/api/check?video=${encodeURIComponent(id)}`,{signal:AbortSignal.timeout(5500)});if(!resp.ok)return;const d=await resp.json();if(!state.currentVideo||state.currentVideo.id!==id)return;if(d.restrictionMessage){el('playbackNotice').textContent=d.restrictionMessage;el('playbackNotice').hidden=false}}catch{}}
function setDramaPlayerAmbience(v){document.querySelectorAll('.drama-ambience').forEach(n=>n.remove());return;
 const overlay=el('playerOverlay'),panel=overlay?.querySelector('.player-panel');
 if(!panel)return;
 let band=panel.querySelector('.drama-ambience');
 const isDrama=state.page==='dramas'||(state.page==='show'&&LIBRARY.some(x=>x.id===showId()&&x.type==='drama'))||v.category==='dramas';
 if(!isDrama){if(band)band.hidden=true;return;}
 if(!band){
  band=document.createElement('div');band.className='drama-ambience';
  band.setAttribute('aria-hidden','true');
  const left=document.createElement('div'),right=document.createElement('div');
  left.className=right.className='drama-ambience-track';
  const title=document.createElement('span'),channel=document.createElement('span');
  title.className='drama-ambience-title';channel.className='drama-ambience-channel';
  left.append(title);right.append(channel);band.append(left,right);
  const box=panel.querySelector('.video-box');panel.insertBefore(band,box);
 }
 band.hidden=false;
 band.querySelector('.drama-ambience-title').textContent=v.title||'Pakistani drama';
 band.querySelector('.drama-ambience-channel').textContent=v.channel||'PakGharTV';
 if(!document.getElementById('dramaAmbienceSharedStyle')){
  const css=document.createElement('style');css.id='dramaAmbienceSharedStyle';
  css.textContent=`
  .player-panel .drama-ambience:not([hidden]){display:flex!important;position:relative!important;inset:auto!important;opacity:1!important;visibility:visible!important;align-items:center;justify-content:space-between;gap:20px;min-height:100px;padding:20px 28px;overflow:hidden;background:radial-gradient(ellipse at 12% 55%,#237967aa,transparent 60%),radial-gradient(ellipse at 88% 40%,#62488baa,transparent 60%),#101d2b!important;border-top:1px solid #8edcc45b;border-bottom:1px solid #aa92f171;color:#f2fff9;z-index:3}
  .player-panel .drama-ambience-track{width:49%;max-width:none;min-width:0;animation:dramaSharedFloat 16s ease-in-out infinite alternate}
  .player-panel .drama-ambience-track:last-child{text-align:right;animation-direction:alternate-reverse}
  .player-panel .drama-ambience-title,.player-panel .drama-ambience-channel{display:block;overflow-wrap:anywhere;font-size:clamp(14px,2.4vw,29px);font-weight:900;line-height:1.2;text-transform:uppercase;letter-spacing:.035em;text-shadow:0 0 12px #75e9b8,0 0 32px #5fd3b388}
  .player-panel .drama-ambience-channel{color:#f0d6ff;text-shadow:0 0 12px #dcbbff,0 0 28px #9876de}
  @keyframes dramaSharedFloat{from{transform:translateY(-5px);opacity:.78}to{transform:translateY(5px);opacity:1}}
  @media(max-width:600px){.player-panel .drama-ambience:not([hidden]){padding:13px;min-height:76px;gap:12px}}
  @media(prefers-reduced-motion:reduce){.player-panel .drama-ambience-track{animation:none!important}}
  `;
  document.head.append(css);
 }
}
function watchVideo(v,resume=false){setDramaPlayerAmbience(v);state.currentVideo=v;state.resumeVideoId=resume?v.id:null;state.history=[v.id,...state.history.filter(x=>x!==v.id)].slice(0,25);safeSet('pgh_history',state.history);state.historyData={...(state.historyData||{}),[v.id]:{id:v.id,title:v.title,channel:v.channel,channelId:v.channelId,category:v.category,date:v.date,description:v.description}};state.historyData=Object.fromEntries(state.history.map(id=>[id,state.historyData[id]]).filter(pair=>pair[1]));safeSet('pgh_history_data',state.historyData);el('playerTitle').textContent=v.title;el('playerSource').textContent=v.channel;el('playerSubtitle').textContent=v.description||'Watching from the original YouTube channel';el('openYouTube').href=vurl(v);el('openYouTube').textContent=v.source==='dailymotion'?'↗ Open on Dailymotion':'↗ Open on YouTube';el('playerFav').textContent=state.favoriteVideos.includes(v.id)?'♥ Saved':'♡ Save';el('playbackNotice').hidden=true;el('playerOverlay').hidden=false;document.body.style.overflow='hidden';const box=el('videoBox');box.innerHTML='';const frame=document.createElement('iframe');frame.id='youtubeFrame';frame.src=v.source==='dailymotion'?`https://www.dailymotion.com/embed/video/${encodeURIComponent(v.id)}?autoplay=1`:`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin||'')}`;frame.title=v.title;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';box.appendChild(frame);if(v.source!=='dailymotion'){loadPlayerApi();if(window.YT?.Player)installIframePlayer(v.id);}const previousInsight=el('playerOverlay').querySelector('.pgh-story-insight-player');if(previousInsight)previousInsight.remove();if(v.category==='dramas'||v.category==='movies'){const temp=document.createElement('div');temp.innerHTML=storyInsightMarkup(v,true);const details=el('playerOverlay').querySelector('.player-details');if(details&&temp.firstElementChild)details.insertAdjacentElement('afterend',temp.firstElementChild)}el('closePlayer').focus()}
function closeVideo(){saveWatchPosition();state.resumeVideoId=null;if(state.ytPlayer){try{state.ytPlayer.destroy()}catch{}state.ytPlayer=null}el('videoBox').innerHTML='';el('playerOverlay').hidden=true;document.body.style.overflow='';state.currentVideo=null}
function openChannelVideos(c){window.open('https://www.youtube.com/@'+encodeURIComponent(c.handle)+'/videos','_blank','noopener')}
function searchShow(show){state.query=show.name;el('searchInput').value=show.name;navTo('search');doSearch(show.query,show.channelId,true)}

async function loadArchive(){
  try{
    const resp=await fetch('./data/archive.json?t='+Date.now(),{signal:AbortSignal.timeout(24000)});
    if(!resp.ok)throw Error('Archive unavailable');
    const result=await resp.json();
    if(!Array.isArray(result?.videos))throw Error('Archive not valid');
    let dm=[];try{const r2=await fetch('./data/dailymotion.json?t='+Date.now(),{signal:AbortSignal.timeout(24000)});if(r2.ok){const j=await r2.json();if(Array.isArray(j?.videos))dm=j.videos.filter(v=>v&&v.source==='dailymotion'&&/^[A-Za-z0-9]{6,24}$/.test(v.id)&&String(v.thumb||'').startsWith('https://'))}}catch{}
    state.archiveVideos=uniqueVideos([...result.videos,...dm]);
    state.archiveError=false;
    state.archiveLoaded=true;
    if(state.page==='show'&&LIBRARY.find(s=>s.id===showId())?.type!=='drama')loadEpisodes(0);
    else if(['archive','home','youtubers','gaming','kids','shorts','rasala','spotlight','games','apps','blog','channel','playlists','cooking','random','dramas','latest','music','movies','news','sports','talk','comedy','vloggers','favourites','dashboard','search','show'].includes(state.page))paint();
  }catch{
    state.archiveLoaded=true;
    state.archiveError=true;
    if(state.page==='archive')paint();
  }
}

async function refreshFeeds(){if(state.feedLoading)return;state.feedLoading=true;try{const resp=await fetch('./data/videos.json?t='+Date.now(),{signal:AbortSignal.timeout(24000)});if(!resp.ok)throw Error('Offline');const data=await resp.json();state.feed=uniqueVideos(data.videos||[]);state.backend=true;state.apiMode=data.mode||'feeds';state.feedTried=true}catch{state.backend=false;state.feedTried=true}finally{state.feedLoading=false;paint()}}
async function doSearch(q,channelId='',isShow=false){
 q=String(q||'').trim();state.searchRequest++;state.searchLoading=false;
 const terms=q.toLocaleLowerCase().split(/\s+/).filter(Boolean);
 state.searchResults=uniqueVideos([...state.feed,...SEED_VIDEOS]).filter(v=>{
  const haystack=`${v.title} ${v.channel}`.toLocaleLowerCase();
  return terms.every(t=>haystack.includes(t))&&(!channelId||v.channelId===channelId);
 }).slice(0,60);
 state.searchMode='feeds';state.searchMessage='Matches in recently indexed uploads. For full archives, use Search all YouTube.';paint();
}
function changeSearch(input){state.query=input;clearTimeout(state.searchTimer);if(input.trim()){if(state.page!=='search')navTo('search');state.searchTimer=setTimeout(()=>doSearch(input),380)}else{state.searchResults=[];state.searchLoading=false;state.searchRequest++;if(state.page==='search')paint()}}
function bindEvents(){el('searchInput').addEventListener('input',e=>changeSearch(e.target.value));el('searchInput').addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.value){e.target.value='';changeSearch('')}});el('languageButton').addEventListener('click',()=>{state.language=state.language==='en'?'ur':'en';safeSet('pgh_lang',state.language);paint();toast(state.language==='ur'?'زبان تبدیل ہو گئی':'Language changed')});el('closePlayer').addEventListener('click',closeVideo);el('playerOverlay').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeVideo()});el('playerFav').addEventListener('click',()=>{if(state.currentVideo)favVideo(state.currentVideo.id)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el('playerOverlay').hidden)closeVideo();if(e.key==='/'&&document.activeElement?.tagName!=='INPUT'){e.preventDefault();el('searchInput').focus()}});document.addEventListener('click',e=>{const chipBtn=e.target.closest('[data-home-chip]');if(chipBtn){state.homeChip=chipBtn.dataset.homeChip;paint();return}const nav=e.target.closest('[data-nav]');if(nav){navTo(nav.dataset.nav);return}const vid=e.target.closest('[data-video]');if(vid){e.preventDefault();const v=pickVideo(vid.dataset.video);if(v)watchVideo(v);return}const vf=e.target.closest('[data-video-fav]');if(vf){favVideo(vf.dataset.videoFav);return}const cf=e.target.closest('[data-channel-fav]');if(cf){favChannel(cf.dataset.channelFav);return}const ch=e.target.closest('[data-channel]');if(ch){const c=fromChannel(ch.dataset.channel);if(c)openChannelVideos(c);return}const sh=e.target.closest('[data-show]');if(sh){const show=SHOWS.find(s=>s.id===sh.dataset.show);if(show)searchShow(show)}});window.addEventListener('hashchange',()=>{const hash=location.hash.slice(1);if(state.page==='dashboard'&&hash==='myFavourites'){el('myFavourites')?.scrollIntoView({block:'start',behavior:'smooth'});return;}if(Object.hasOwn(PAGE_FILES,hash)){navTo(hash);return;}if(hash.startsWith('show-')){window.location.assign('./show.html?id='+encodeURIComponent(hash.slice(5)));return;}state.page=locationPage();paint();window.scrollTo(0,0)})}

// ── Expanded catalogue, verified episode picker, and Pakistan-time programme guide ──
const networkName={hum:'HUM TV',arydigital:'ARY Digital',harpalgeo:'Har Pal Geo',greentv:'Green Entertainment',ptvhome:'PTV Home',expressent:'Express TV',aajent:'Aaj Entertainment',ptvnews:'PTV News',aajnews:'Aaj TV',samaa:'SAMAA TV',dunya:'Dunya News',geonews:'Geo News',arynews:'ARY News',expressnews:'Express News',pakexperience:'The Pakistan Experience'};
const networkShort={hum:'HUM',arydigital:'ARY',harpalgeo:'GEO',greentv:'GREEN',ptvhome:'PTV',expressent:'EXPRESS',aajent:'AAJ',ptvnews:'PTV NEWS',aajnews:'AAJ',samaa:'SAMAA',dunya:'DUNYA',geonews:'GEO',arynews:'ARY',expressnews:'EXPRESS'};
const publisherSearch=(show,number)=>`https://www.youtube.com/results?search_query=${encodeURIComponent(show.name+' Episode '+(number||'')+' '+(networkName[show.network]||show.network)+' official full')}`;
const broadcasterLink=(show)=>show.officialUrl||(show.network==='hum'?'https://hum.tv/dramas/':show.network==='arydigital'?'https://arydigital.tv/drama/':show.network==='harpalgeo'?'https://harpalgeo.tv/videos':show.network==='greentv'?'https://greenentertainment.tv/drama':show.network==='ptvhome'?'https://www.youtube.com/@PTVHomeEntertainment':show.network==='expressent'?'https://www.youtube.com/@expressentertainment':'https://www.youtube.com/');
const showId=()=>new URLSearchParams(location.search).get('id')||decodeURIComponent(location.hash.slice(6));

function showDetails(s){
  const meta=state.showMeta[s.id]||{};
  const tv=meta.tvToday && meta.tvToday.date===pakistanDate() ? meta.tvToday : null;
  const fromSchedule=(state.schedule?.date===pakistanDate()?state.schedule.items||[]:[])
    .filter(x=>x.showId===s.id && Number.isInteger(x.episode) && x.episode>0)
    .reduce((best,x)=>!best||x.episode>best.number?{number:x.episode,time:x.time,source:x.sourceUrl}:best,null);
  return {meta, tv:tv||fromSchedule, upload:meta.latestUpload||null,
    listed:Number.isInteger(meta.latestPublisherEpisode)?meta.latestPublisherEpisode:null};
}
function showArtwork(s){
  const meta=showDetails(s).meta;
  const src=typeof meta.poster==='string'&&/^https:\/\//.test(meta.poster)?meta.poster:'';
  return src?'<img class="series-cover-image" src="'+escapeHTML(src)+'" alt="'+escapeHTML(s.name)+' official programme artwork" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'';
}
function showLatestLabel(s){
  const info=showDetails(s);
  if(info.upload?.number)return 'Latest indexed YouTube: Ep '+info.upload.number;
  if(info.tv?.number)return 'On TV today: Ep '+info.tv.number;
  if(info.listed)return 'Broadcaster lists: Ep '+info.listed;
  return 'Latest episode not confirmed';
}
function seriesCard(s){
  const fav=state.favoriteShows.includes(s.id);
  const icon=s.type==='satire'?'🎭':s.type==='comedy'?'😄':s.type==='talk'?'🎙️':s.type==='reality'?'✨':'🎬';
  const status=s.status==='upcoming'?'Coming soon':s.status==='airing'?'Featured':s.status==='recent'?'Recent':s.status==='library'?'Programme':'Archive';
  return '<article class="series-card">'+
    '<button class="series-main" type="button" data-series="'+escapeHTML(s.id)+'">'+
    '<div class="series-poster poster-'+escapeHTML(s.network)+'">'+
    '<span class="poster-identity" aria-hidden="true">'+escapeHTML(s.name)+'</span>'+
    '<span class="poster-icon" aria-hidden="true">'+icon+'</span>'+showArtwork(s)+
    '<span class="poster-network">'+escapeHTML(networkShort[s.network]||s.network.toUpperCase())+'</span></div>'+
    '<div class="series-desc"><span class="series-tag">'+escapeHTML(status)+' · '+escapeHTML(networkName[s.network]||s.network)+'</span>'+
    '<h3>'+escapeHTML(s.name)+'</h3>'+
    '<span class="series-latest">'+escapeHTML(showLatestLabel(s))+'</span>'+
    '<span class="series-action">Browse episodes →</span></div></button>'+
    rateAnchor('show',s.id)+
    '<button class="series-fav '+(fav?'saved':'')+'" type="button" data-series-fav="'+escapeHTML(s.id)+'" aria-label="'+(fav?'Remove':'Add')+' '+escapeHTML(s.name)+' favourite">'+(fav?'♥':'♡')+'</button></article>';
}

function nowInPakistan(){return new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}
function pakistanMinutes(){let p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());return p}
function pakistanDate(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Karachi',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\//g,'-')}
function scheduleCards(limit=0){
  const latest=state.schedule;
  const isToday=latest?.date===pakistanDate();
  if(!isToday||!Array.isArray(latest?.items)||!latest.items.length){
    const reason=state.scheduleLoading?'Loading today’s programme listings…':!latest?'The schedule file is not available yet.':!isToday?'The latest saved TV guide is for '+escapeHTML(latest.date||'an unknown date')+'; today’s update is pending.':'No verified TV slots were returned by the broadcaster websites.';
    return `<div class="notice-box">📺 ${reason} <a href="https://hum.tv/" target="_blank" rel="noopener">HUM TV</a> · <a href="https://arydigital.tv/schedule" target="_blank" rel="noopener">ARY schedule</a> · <a href="https://harpalgeo.tv/schedule" target="_blank" rel="noopener">Geo schedule</a></div>`;
  }
  let items=latest.items.filter(x=>/^\d{2}:\d{2}$/.test(x.time||''));
  const now=pakistanMinutes();
  if(limit){const next=items.filter(x=>x.time>=now);items=(next.length?next:items.slice(-limit)).slice(0,limit)}
  const header=limit?'':`<p class="schedule-note">All ${latest.items.length} saved broadcast slots for ${escapeHTML(latest.weekday||'today')} · Pakistan time (PKT). Programme schedules are not confirmed YouTube uploads.</p>`;
  return header+`<div class="schedule-grid">${items.map(x=>{
    const upcoming=x.time>=now;
    const show=LIBRARY.find(s=>s.id===x.showId);
    const info=show?showDetails(show):{meta:state.showMeta?.[x.showId]||{},upload:state.showMeta?.[x.showId]?.latestUpload||null};
    const sourcePoster=typeof info.meta.poster==='string'&&info.meta.poster.startsWith('https://')?info.meta.poster:'';
    const officialVideos=[...state.archiveVideos,...state.feed].filter(v=>{
      if(v.channelId!==x.channelId&&v.channel!==x.channel&&show&&v.channelId!==show.network)return false;
      const title=(v.title||'').toLocaleLowerCase().replace(/[^a-z0-9 ]/g,'');
      const showName=(x.name||'').toLocaleLowerCase().replace(/[^a-z0-9 ]/g,'');
      return showName.length>5&&title.includes(showName)&&/^[A-Za-z0-9_-]{11}$/.test(v.id||'');
    });
    const nearestOfficial=officialVideos.sort((a,b)=>(b.published||b.date||'').localeCompare(a.published||a.date||''))[0];
    const youtubeArtwork=/^[a-zA-Z0-9_-]{11}$/.test(info.upload?.id||'')?thumb(info.upload.id):
      nearestOfficial?thumb(nearestOfficial.id):'';
    const poster=sourcePoster||youtubeArtwork;
    const imageMarkup=poster?'<div class="schedule-artwork"><img src="'+escapeHTML(poster)+'" alt="'+escapeHTML(x.name)+' programme poster from official broadcaster or official YouTube upload" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;'+(youtubeArtwork&&youtubeArtwork!==poster?'this.src=\''+youtubeArtwork+'\';':'this.style.display=\'none\';')+'"></div>':
      '<div class="schedule-artwork schedule-artwork-fallback" aria-hidden="true"><span>📺</span><small>'+escapeHTML(x.channel)+'</small></div>';
    const stateLabel=x.repeat===true?'Repeat broadcast':x.repeat===false?'New scheduled broadcast':upcoming?'Later today':'Broadcast slot';
    const search='https://www.youtube.com/results?search_query='+encodeURIComponent(x.name+' '+x.channel+' official full episode');
    const source=x.sourceLabel||'Broadcaster schedule';
    return `<article class="schedule-card">${imageMarkup}<span class="schedule-time">${escapeHTML(x.time)} <small>PKT</small></span><span class="schedule-channel">${escapeHTML(x.channel)}</span><h3>${escapeHTML(x.name)}</h3><p>${x.episode?'Episode '+escapeHTML(String(x.episode))+' · ':''}${escapeHTML(stateLabel)}</p><small class="schedule-source">${escapeHTML(source)}</small><div class="schedule-buttons">${show?`<button type="button" class="small-button accent" data-series="${escapeHTML(show.id)}">Choose episode</button>`:`<a class="small-button accent" target="_blank" rel="noopener noreferrer" href="${escapeHTML(search)}">Find episode ↗</a>`}<a class="small-button" href="${escapeHTML(x.sourceUrl||'https://hum.tv/') }" target="_blank" rel="noopener noreferrer">Check listing ↗</a></div></article>`;
  }).join('')}</div>`;
}
function scheduleLinks(){return `<div class="source-links"><a href="https://hum.tv/" target="_blank" rel="noopener noreferrer">HUM TV ↗</a><a href="https://arydigital.tv/schedule" target="_blank" rel="noopener noreferrer">ARY Digital ↗</a><a href="https://harpalgeo.tv/schedule" target="_blank" rel="noopener noreferrer">Har Pal Geo ↗</a></div>`}
function renderTodayMini(){return `${sectionHead('📅 Airing in Pakistan today',nowInPakistan()+' · programme schedule, not uploaded episodes','today','Full TV guide →')}${scheduleCards(6)}`}
function renderToday(){return `<div class="page-title"><span class="eyebrow">PAKISTAN STANDARD TIME · PKT</span><h1>📅 Today on Pakistani TV</h1><p>${escapeHTML(nowInPakistan())}. Latest broadcaster listings are checked automatically; backups are labelled when used.</p></div><div class="notice-box">📺 <b>Scheduled on TV ≠ uploaded to YouTube.</b> An episode only becomes playable once its publisher makes it available. All times below are Pakistan time, not UK time.</div>${scheduleCards()}${scheduleLinks()}${state.schedule?.errors?.length?`<div class="notice-box">Some source listings could not be loaded: ${escapeHTML(state.schedule.errors.join('; '))}. Check their official schedules directly.</div>`:''}`}

function showEpisodeFact(label,number,note,link){
  const value=number?'Episode '+number:'Not confirmed';
  return '<div class="latest-fact"><span>'+escapeHTML(label)+'</span><strong>'+escapeHTML(value)+'</strong><small>'+escapeHTML(note)+'</small>'+
    (link?'<small><a href="'+escapeHTML(link)+'" target="_blank" rel="noopener noreferrer">View original source ↗</a></small>':'')+'</div>';
}
function renderShowPage(){
  const show=LIBRARY.find(s=>s.id===showId());
  if(!show)return renderHome();
  const details=showDetails(show);
  const episodes=state.episodeLoadedFor===show.id?state.episodeList:[];
  const available=episodes.filter(e=>e.id||e.url);
  const maxIndexed=available.filter(e=>Number.isInteger(e.episode)).reduce((n,e)=>Math.max(n,e.episode),0);
  const lastUpload=details.upload?.number || maxIndexed || null;
  const currentHint=lastUpload||details.tv?.number||details.listed||'';
  // For a sourced number, offer an episode chooser up to that number.
  // These are search options only, never represented as verified video links.
  const episodeSearchControl=Number.isInteger(Number(currentHint)) && Number(currentHint)>0 && Number(currentHint)<=400?
    '<select id="episodeNumber" aria-label="Episode number to search on YouTube">'+
    Array.from({length:Number(currentHint)},(_,i)=>'<option value="'+(i+1)+'"'+
      (i+1===Number(currentHint)?' selected':'')+'>Episode '+(i+1)+' (search)</option>').join('')+
    '</select>':
    '<input id="episodeNumber" type="number" min="1" max="1200" step="1" inputmode="numeric" placeholder="e.g. 18"'+
    (currentHint?' value="'+escapeHTML(String(currentHint))+'"':'')+'>';
  const status=state.episodeLoading?'Looking up indexed publisher videos…':
    available.length?available.length+' directly indexed official items found':
    'No directly indexed full episodes found for this show yet';
  const network=networkName[show.network]||show.network;
  const latestWatch=details.upload?.id?'<a class="btn-primary" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(videoURL(details.upload.id))+'">'+(details.upload.availableGB===false?'↗ Open on YouTube (UK restricted)': '▶ Latest indexed YouTube upload')+'</a>':'';
  const regionNote=details.upload?.availableGB===false?'YouTube metadata lists this video as unavailable in the UK.':details.upload?.embeddable===false?'The publisher has disabled embedding; use YouTube directly.':'This is from our limited official-channel video index; playback still depends on the publisher.';
  const header='<div class="show-cover"><div class="series-poster poster-'+escapeHTML(show.network)+'">'+
    '<span class="poster-identity">'+escapeHTML(show.name)+'</span>'+showArtwork(show)+
    '<span class="poster-network">'+escapeHTML(networkShort[show.network]||show.network.toUpperCase())+'</span></div>'+
    '<div class="page-title show-heading"><button class="back-link" type="button" data-nav="'+(show.type==='drama'?'dramas':'comedy')+'">← Browse programmes</button>'+
    '<span class="eyebrow">'+escapeHTML(network)+' · '+escapeHTML(show.type)+'</span><h1>'+escapeHTML(show.name)+'</h1>'+
    '<p>See the latest episode information we can verify, then choose a video or search for another episode.</p></div></div>';
  const statusCards='<div class="latest-facts" aria-label="Latest episode information">'+
    showEpisodeFact('Latest indexed official YouTube upload',lastUpload,
      regionNote,details.upload?.id?videoURL(details.upload.id):null)+
    showEpisodeFact('Listed on Pakistani TV today',details.tv?.number,
      details.tv?.number?'A TV slot for '+(details.tv.time||'today')+' PKT; not proof the episode is online.':'Not published in the TV listings we currently have.',details.tv?.source)+
    showEpisodeFact('Highest episode in broadcaster guide',details.listed,
      details.listed?'Based on the broadcaster programme page; not proof of an upload today.':'The broadcaster did not publish a machine-readable episode count.',details.meta.latestPublisherSource)+
    '</div>';
  const dropdown=available.length?
    '<label for="episodeSelect" class="episode-label">Available episodes in the indexed publisher feed</label>'+
    '<div class="episode-picker"><select id="episodeSelect" aria-label="Select an indexed episode">'+
    available.map((v,i)=>'<option value="'+i+'">'+escapeHTML((v.episode?'Episode '+v.episode:'Video')+(v.availableGB===false?' · UK restricted':v.embeddable===false?' · no embed':'')+' — '+v.title.slice(0,75))+'</option>').join('')+
    '</select><button type="button" class="btn-primary" data-play-selected>▶ Play selected</button></div>'+
    '<div class="episode-results">'+available.slice(0,36).map((e,i)=>'<div class="episode-row">'+
      '<strong>'+escapeHTML(e.episode?'EP '+e.episode:'VIDEO')+'</strong>'+
      '<span>'+escapeHTML(e.title)+'</span>'+
      (e.id?'<button class="small-button accent" type="button" data-episode="'+i+'">▶ Play</button>':
        '<a class="small-button accent" href="'+escapeHTML(e.url||'#')+'" target="_blank" rel="noopener noreferrer">↗ Official site</a>')+
    '</div>'+((show.type==='drama'&&e.id)?storyInsightMarkup({...(pickVideo(e.id)||{}),id:e.id,title:e.title,channel:e.source||network,category:'dramas',date:e.date}):'')).join('')+'</div>':'';
  return header+
    '<section class="pgh-featured-rating" aria-label="Rate this programme"><h2>⭐ Viewer ratings</h2>'+
    rateAnchor('show',show.id)+'</section>'+
    '<div class="show-actions"><button class="btn-secondary" type="button" data-series-fav="'+escapeHTML(show.id)+'">'+
    (state.favoriteShows.includes(show.id)?'♥ Saved to favourites':'♡ Save programme')+'</button>'+
    '<a class="btn-secondary" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(broadcasterLink(show))+'">Official broadcaster page ↗</a>'+
    '<a class="btn-secondary" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(publisherSearch(show,''))+'">Search episodes on YouTube ↗</a>'+
    latestWatch+'</div>'+
    statusCards+
    '<section class="episode-panel"><h2>▶ Episodes &amp; availability</h2>'+
    '<p class="subtitle">'+escapeHTML(status)+'. Episode information updates automatically when official sources are reachable.</p>'+
    dropdown+
    '<div class="episode-finder"><h3>Find an episode by number</h3>'+
    '<p>There is <b>no assumed 300-episode limit</b>. Enter a number you want and search YouTube. Only the results above have confirmed indexed links.</p>'+
    '<div class="episode-picker"><label class="visually-hidden" for="episodeNumber">Episode number to search</label>'+
    episodeSearchControl+
    '<button class="btn-secondary" type="button" data-find-episode>🔎 Search that episode</button></div></div>'+
    '<div class="load-more"><button type="button" class="small-button" data-reload-episodes>↻ Refresh indexed episodes</button></div>'+
    '</section>'+renderInfo();
}

function favoriteShow(id){let s=LIBRARY.find(x=>x.id===id);if(!s)return;let set=new Set(state.favoriteShows);set.has(id)?set.delete(id):set.add(id);state.favoriteShows=[...set];safeSet('pgh_show_favs',state.favoriteShows);toast(set.has(id)?'Programme added to favourites ♥':'Programme removed');paint()}
function openSeries(id){if(!LIBRARY.some(s=>s.id===id))return;window.location.assign('./show.html?id='+encodeURIComponent(id));}
async function loadDiscovery(){try{const resp=await fetch('./data/discover.json?t='+Date.now(),{signal:AbortSignal.timeout(26000)});if(!resp.ok)return;const data=await resp.json();const known=new Set(LIBRARY.map(x=>x.id));let added=0;for(const show of data.shows||[]){if(typeof show.id!=='string'||typeof show.name!=='string'||known.has(show.id)||!['hum','arydigital','harpalgeo'].includes(show.network))continue;known.add(show.id);LIBRARY.push(show);added++}if(added&&(state.page==='home'||state.page==='channel'||state.page==='dramas'||state.page==='search'||state.page==='comedy'))paint()}catch{}}

async function loadShowMetadata(){
 try{
  const resp=await fetch('./data/show-meta.json?t='+Date.now(),{signal:AbortSignal.timeout(20000)});
  if(!resp.ok)return;
  const data=await resp.json();
  if(!data||typeof data.shows!=='object'||Array.isArray(data.shows))return;
  state.showMeta=data.shows;
  state.showMetaLoaded=true;
  if(['home','dramas','comedy','show','favourites','dashboard','search'].includes(state.page))paint();
 }catch{/* The programme directory still works without metadata. */}
}

async function loadSchedule(){state.scheduleLoading=true;try{const r=await fetch('./data/schedule.json?t='+Date.now(),{signal:AbortSignal.timeout(16000)});if(!r.ok)throw Error('Offline');const data=await r.json();state.schedule=data;state.backend=true}catch{state.schedule=null}finally{state.scheduleLoading=false;if(state.page==='home'||state.page==='channel'||state.page==='today')paint()}}
async function loadEpisodes(page=0){
  const id=showId();const show=LIBRARY.find(s=>s.id===id);if(!show)return;
  state.episodeLoadedFor=id;state.episodeList=[];state.episodeLoading=true;state.episodePage=page;paint();
  let listing=[];
  try{
    const resp=await fetch('./data/episodes.json?t='+Date.now(),{signal:AbortSignal.timeout(18000)});
    if(resp.ok){const data=await resp.json();listing=Array.isArray(data[id]?.episodes)?data[id].episodes:[];}
  }catch{}
  if(show.type!=='drama'){
    // Political and comedy programme pages can use the same publisher archive
    // even if a drama-style episode number is not part of the title.
    const name=show.name.toLowerCase().replace(/[^a-z0-9]+/g,'');
    const fromArchive=state.archiveVideos.filter(v=>{
      const title=(v.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
      const samePublisher=v.channelId===show.network||
        (show.network==='dunya'&&v.channelId==='hasbehaal'&&show.id.includes('hasb'))||
        (show.network==='geonews'&&v.channelId==='geohasna'&&show.name.toLowerCase().includes('hasna'));
      return samePublisher&&title.includes(name)&&name.length>4;
    }).slice(0,100).map(v=>({
      id:v.id,title:v.title,date:v.date,source:v.channel,
      embeddable:v.embeddable,availableGB:v.availableGB,episode:null
    }));
    const seen=new Set(listing.map(v=>v.id));
    for(const video of fromArchive)if(!seen.has(video.id)){seen.add(video.id);listing.push(video);}
  }
  if(showId()!==id)return;
  state.episodeList=listing;state.episodeLoading=false;paint();
}
function playIndexed(index){const item=state.episodeList[index];if(!item)return;if(item.id){if(item.availableGB===false||item.embeddable===false){window.open(videoURL(item.id),'_blank','noopener,noreferrer');toast(item.availableGB===false?'YouTube reports this upload may be blocked in the UK.':'Embedding disabled by publisher; opened YouTube.');return}const s=LIBRARY.find(x=>x.id===state.episodeLoadedFor);watchVideo({id:item.id,title:item.title,channel:item.source||networkName[s?.network]||'Official YouTube',channelId:s?.network,category:s?.type==='drama'?'dramas':'talk',date:item.date||'',description:'Found on the official channel or broadcaster website.'})}else if(item.url)window.open(item.url,'_blank','noopener,noreferrer')}
// Cinema rail arrows are accessible controls for desktop and keyboard users.
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-rail-scroll]');
  if(!button)return;
  const track=button.closest('.cinema-row')?.querySelector('.cinema-video-rail,.cinema-poster-rail,.cinema-channel-rail');
  if(!track)return;
  const direction=Number(button.dataset.railScroll)>=0?1:-1;
  track.scrollBy({left:direction*Math.max(270,track.clientWidth*.8),
    behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
// Event delegation intentionally works after page re-renders.
document.addEventListener('click',e=>{
  const period=e.target.closest('[data-archive-period]');
  if(period){
    state.archivePeriod=period.dataset.archivePeriod;
    if(state.archivePeriod==='date'&&!state.archiveDate)state.archiveDate=archiveDateUTC(-1);
    state.archiveLimit=30;paint();return;
  }
  if(e.target.closest('[data-archive-more]')){
    state.archiveLimit+=30;paint();return;
  }
  const chan=e.target.closest('[data-chan-chip]');
  if(chan){state.channelFilter=chan.dataset.chanChip;state.visibleVideos=24;paint();return;}
  if(e.target.closest('[data-video-more]')){state.visibleVideos+=24;paint();}
});
document.addEventListener('change',e=>{
  if(e.target.id==='archiveTopic'){state.archiveCategory=e.target.value;state.archiveLimit=30;paint();}
  if(e.target.id==='archiveChannel'){state.archiveChannel=e.target.value;state.archiveLimit=30;paint();}
  if(e.target.id==='archiveGenre'){state.archiveGenre=e.target.value;state.archiveLimit=30;paint();}
  if(e.target.id==='archiveDay'){state.archiveDate=e.target.value;state.archiveLimit=30;paint();}
  if(e.target.id==='archiveSearch'){state.archiveQuery=e.target.value.trim();state.archiveLimit=30;paint();}
});
document.addEventListener('click',e=>{const link=e.target.closest('[data-series]');if(link){openSeries(link.dataset.series);return}const fav=e.target.closest('[data-series-fav]');if(fav){favoriteShow(fav.dataset.seriesFav);return}const era=e.target.closest('[data-era]');if(era){state.libraryFilter=era.dataset.era;state.visibleShows=30;paint();return}const net=e.target.closest('[data-net]');if(net){state.networkFilter=net.dataset.net;state.visibleShows=30;paint();return}if(e.target.closest('[data-more]')){state.visibleShows+=30;paint();return}const play=e.target.closest('[data-episode]');if(play){playIndexed(Number(play.dataset.episode));return}if(e.target.closest('[data-play-selected]')){playIndexed(Number(el('episodeSelect')?.value||0));return}if(e.target.closest('[data-reload-episodes]')){loadEpisodes(0);return}if(e.target.closest('[data-find-episode]')){const show=LIBRARY.find(x=>x.id===showId());const input=el('episodeNumber');const number=Number(input?.value);if(show&&Number.isInteger(number)&&number>=1&&number<=1200)window.open(publisherSearch(show,number),'_blank','noopener,noreferrer');else toast('Enter a valid episode number from 1 to 1200.')}});
document.addEventListener('input',e=>{
  if(e.target.id!=='movieSearch')return;
  state.movieSearch=e.target.value;
  const movieList=document.querySelector('.movie-grid');
  const all=movieVideos().filter(v=>(v.title+' '+v.channel).toLocaleLowerCase().includes(state.movieSearch.toLocaleLowerCase()));
  if(movieList)movieList.innerHTML=all.slice(0,state.visibleVideos).map(videoCard).join('');
  const count=document.querySelector('.movie-count');
  if(count)count.textContent=all.length+' matching full-length '+(all.length===1?'video':'videos')+'.';
});

document.addEventListener('click',e=>{
 const t=e.target.closest('[data-dash-topic]');
 if(t){const id=t.dataset.dashTopic;if(!DASH_TOPICS.some(x=>x.id===id))return;const selected=new Set(Array.isArray(state.dashboardPrefs)?state.dashboardPrefs:[]);selected.has(id)?selected.delete(id):selected.add(id);state.dashboardPrefs=[...selected];safeSet('pgh_dashboard_topics',state.dashboardPrefs);paint();return}
 if(e.target.closest('[data-dash-reset]')){state.dashboardPrefs=[];safeSet('pgh_dashboard_topics',[]);paint();return}
 if(e.target.closest('[data-dash-clear]')){
  if(!window.confirm('Clear recently opened videos and saved playback positions on this device?'))return;
  state.history=[];state.historyData={};state.watchProgress={};safeSet('pgh_history',[]);safeSet('pgh_history_data',{});safeSet('pgh_watch_progress',{});paint();return;
 }
 const r=e.target.closest('[data-dash-resume]');
 if(r){const video=dashboardVideo(r.dataset.dashResume);if(video)watchVideo(video,true)}
});

/* YouTube-style watch page extras: shared likes/dislikes and comments via Supabase, plus up next */
(function(){
  let dbPromise=null,social=null;
  function getDb(){
    if(dbPromise)return dbPromise;
    dbPromise=(async()=>{
      const cfg=window.PAKTV_COMMUNITY_CONFIG||{};
      if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(cfg.supabaseUrl||'')||!cfg.publishableKey)throw Error('not configured');
      if(!window.supabase?.createClient){
        await new Promise((ok,bad)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';sc.async=true;sc.onload=ok;sc.onerror=()=>bad(Error('sdk'));document.head.append(sc)});
      }
      return window.supabase.createClient(cfg.supabaseUrl,cfg.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
    })();
    dbPromise.catch(()=>{dbPromise=null});
    return dbPromise;
  }
  async function guestDb(){
    const db=await getDb();
    const {data}=await db.auth.getSession();
    if(!data?.session?.access_token){const r=await db.auth.signInAnonymously();if(r.error)throw r.error}
    return db;
  }
  const note=(t,bad)=>{const n=el('commentNote');if(n){n.textContent=t;n.classList.toggle('bad',!!bad)}};
  const ago=iso=>{const m=Math.max(0,(Date.now()-new Date(iso))/60000);if(m<1)return 'just now';if(m<60)return Math.floor(m)+' min ago';if(m<1440)return Math.floor(m/60)+' h ago';return Math.floor(m/1440)+' d ago'};
  function render(){
    if(!social)return;
    const y=social.yours,l=el('likeBtn'),d=el('dislikeBtn');
    l.classList.toggle('on',y===1);d.classList.toggle('on',y===-1);
    l.setAttribute('aria-pressed',y===1);d.setAttribute('aria-pressed',y===-1);
    l.querySelector('span').textContent=String(social.likes||0);d.querySelector('span').textContent=String(social.dislikes||0);
    const list=social.comments||[];
    el('commentsHead').textContent=list.length+(list.length===1?' Comment':' Comments');
    el('commentList').innerHTML=list.map(c=>'<div class="comment"><div class="comment-avatar">'+escapeHTML((c.name||'A')[0].toUpperCase())+'</div><div><b>'+escapeHTML(c.name||'Anonymous')+'</b> <span>'+escapeHTML(ago(c.at))+'</span><p>'+escapeHTML(c.body)+'</p>'+(c.mine?'<button type="button" class="comment-del" data-del-comment="'+c.id+'">Delete</button>':'')+'</div></div>').join('');
  }
  async function call(fn,args,quiet){
    const v=state.currentVideo;if(!v)return;
    try{
      const db=fn==='pgh_video_social'?await getDb():await guestDb();
      const {data,error}=await db.rpc(fn,{p_video:v.id,...args});
      if(error)throw error;
      if(state.currentVideo?.id===v.id){social=data;render();if(!quiet)note('')}
    }catch(e){
      const msg=String(e?.message||'');
      if(!quiet)note(/wait|limit|not allowed|Links|Too many/i.test(msg)?msg:'Could not reach comments right now. Please try again.',true);
    }
  }
  function renderUpNext(v){
    const kid=isKidsVideo(v);el('playerOverlay')&&el('playerOverlay').classList.toggle('kids-mode',kid);
    const pool=(kid?kidsVideos():uniqueVideos([...catVideos(v.category||'dramas'),...homeFeed('all')])).filter(x=>x.id!==v.id&&x.embeddable!==false).slice(0,14);
    el('upNext').innerHTML='<h3>Up next</h3>'+pool.map(videoCard).join('');
  }
  function extras(v){
    social={likes:0,dislikes:0,yours:null,comments:[]};render();note('');
    el('commentsHead').textContent='Comments';
    renderUpNext(v);el('commentText').value='';
    const p=document.querySelector('#playerOverlay .player-panel');if(p)p.scrollTop=0;el('playerOverlay').scrollTop=0;
    call('pgh_video_social',{},true);
  }
  const orig=watchVideo;
  watchVideo=function(v,resume){orig(v,resume);extras(v)};
  document.addEventListener('click',e=>{
    const v=state.currentVideo;if(!v)return;
    const b=e.target.closest('#likeBtn,#dislikeBtn');
    if(b){const want=b.id==='likeBtn'?1:-1;call('pgh_video_vote',{p_vote:social?.yours===want?0:want});return}
    const del=e.target.closest('[data-del-comment]');
    if(del){call('pgh_video_comment_delete',{p_id:Number(del.dataset.delComment)});return}
    if(e.target.closest('#shareBtn')){const url=vurl(v);(navigator.clipboard?.writeText(url)||Promise.reject()).then(()=>toast('Link copied')).catch(()=>window.open(url,'_blank','noopener'));}
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='commentForm')return;e.preventDefault();
    const t=el('commentText').value.trim();if(!state.currentVideo||!t)return;
    const n=el('commentName').value.trim().slice(0,30);safeSet('pgh_commentName',n);
    call('pgh_video_comment',{p_name:n,p_body:t}).then(()=>{if(!el('commentNote').classList.contains('bad'))el('commentText').value=''});
  });
  document.addEventListener('DOMContentLoaded',()=>{const n=el('commentName');if(n)n.value=safeGet('pgh_commentName','')||''});
})();

/* ---------- Random video tab ---------- */
const RAND_CHIPS=[['all','🎲 Anything'],['dramas','TV Shows'],['movies','Movies'],['comedy','Comedy'],['music','Music'],['sports','Sports'],['news','News'],['cooking','Cooking'],['youtubers','Creators'],['gaming','Gaming'],['kids','Kids']];
state.randCat='all';state.randVideo=null;state.randFirst=true;
function randPool(){
  const lists=state.randCat==='all'?[catVideos('dramas'),movieVideos(),catVideos('comedy'),catVideos('music'),catVideos('sports'),catVideos('news'),cookingVideos(),creatorVideos(),gamingVideos()].flat()
    :state.randCat==='movies'?movieVideos():state.randCat==='cooking'?cookingVideos():state.randCat==='youtubers'?creatorVideos():state.randCat==='gaming'?gamingVideos():state.randCat==='kids'?kidsVideos():catVideos(state.randCat);
  return uniqueVideos(lists).filter(v=>v.embeddable!==false&&v.availableGB!==false&&(v.durationSeconds||600)>=60);
}
function randEmbed(v,muted){
  return v.source==='dailymotion'?`https://www.dailymotion.com/embed/video/${encodeURIComponent(v.id)}?autoplay=1`
   :`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0&enablejsapi=1${muted?'&mute=1':''}&origin=${encodeURIComponent(location.origin||'')}`;
}
function randPick(){
  const pool=randPool();if(!pool.length)return null;
  let v,tries=0;do{v=pool[Math.floor(Math.random()*pool.length)];tries++}while(pool.length>1&&state.randVideo&&v.id===state.randVideo.id&&tries<8);
  return v;
}
function randPlay(){
  const v=randPick();if(!v)return;
  state.randVideo=v;const muted=state.randFirst;state.randFirst=false;
  const box=el('randBox');if(!box)return;
  box.innerHTML='';const f=document.createElement('iframe');f.id='randFrame';f.title=v.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  f.src=randEmbed(v,muted);
  f.addEventListener('load',()=>{try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1}),'*')}catch{}});
  box.appendChild(f);
  el('randTitle').textContent=v.title;el('randMeta').textContent=(v.channel||'')+(v.date?' · '+v.date:'')+(v.source==='dailymotion'?' · Dailymotion':'');
  const o=el('randOpen');o.href=vurl(v);o.textContent=v.source==='dailymotion'?'↗ Open on Dailymotion':'↗ Open on YouTube';
  if(muted)toast('Started muted — tap the player to unmute. Press 🎲 for another.');
}
function renderRandom(){
  const main=el('mainContent');
  if(!el('randFrame')){
    if(!randPool().length){main.innerHTML='<div class="notice-box">Loading videos…</div>';return}
    main.innerHTML='<div class="yt-chips" id="randChips" role="group" aria-label="Pick a category">'+RAND_CHIPS.map(([k,l])=>'<button type="button" class="yt-chip'+(k===state.randCat?' active':'')+'" data-rand-cat="'+k+'">'+l+'</button>').join('')+'</div>'+
     '<section class="rand-stage"><div class="rand-box" id="randBox"></div><div class="rand-info"><div><h2 id="randTitle"></h2><p id="randMeta" class="subtitle"></p></div>'+
     '<div class="rand-actions"><button type="button" class="action-button primary-action" id="randNext">🎲 Another random video</button><button type="button" class="action-button" id="randWatch">💬 Comments &amp; likes</button><a class="action-button" id="randOpen" target="_blank" rel="noopener noreferrer"></a></div>'+
     '<label class="rand-auto"><input type="checkbox" id="randAuto" checked> Auto-play another when this one ends</label></div></section>';
    randPlay();
  }
}
document.addEventListener('click',e=>{
  if(state.page!=='random')return;
  const chip=e.target.closest('[data-rand-cat]');
  if(chip){state.randCat=chip.dataset.randCat;document.querySelectorAll('[data-rand-cat]').forEach(b=>b.classList.toggle('active',b===chip));randPlay();return}
  if(e.target.closest('#randNext')){randPlay();return}
  if(e.target.closest('#randWatch')&&state.randVideo){const f=el('randFrame');if(f)f.remove();watchVideo(state.randVideo)}
});
window.addEventListener('message',e=>{
  if(state.page!=='random'||!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname))return;
  let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch{return}}
  const s=d&&(d.event==='onStateChange'?d.info:d.event==='infoDelivery'?d.info?.playerState:undefined);
  if(s===0&&el('randAuto')?.checked)randPlay();
});

/* ---------- Playlists + episode lists ---------- */
const PL_KEY='pgh_playlists_v1';
state.plView=null;state.plActive=null;state.epData=null;
const plLoad=()=>{const a=safeGet(PL_KEY,[]);return Array.isArray(a)?a:[]};
const plSave=a=>safeSet(PL_KEY,a);
const plSnap=v=>({id:v.id,title:String(v.title||'').slice(0,200),channel:v.channel||'',channelId:v.channelId,category:v.category,date:v.date,source:v.source,thumb:v.thumb,description:v.description,embeddable:v.embeddable});
const FAV_ID='fav';
function plSyncFromFavs(){
  const favs=Array.isArray(state.favoriteVideos)?state.favoriteVideos:[];
  const all=plLoad();let p=all.find(x=>x.id===FAV_ID);
  if(!p){if(!favs.length)return;p={id:FAV_ID,name:'❤️ Favourites',items:[],created:0,locked:true};all.unshift(p)}
  p.name='❤️ Favourites';p.locked=true;
  const keep=p.items.filter(i=>favs.includes(i.id));
  for(const id of favs){if(!keep.some(i=>i.id===id)){const v=state.savedVideoData?.[id]||pickVideo(id);if(v)keep.push(plSnap(v))}}
  p.items=keep;plSave(all);
}
function plPushFavs(){
  const p=plLoad().find(x=>x.id===FAV_ID);if(!p)return;
  state.favoriteVideos=p.items.map(i=>i.id);safeSet('pgh_video_favs',state.favoriteVideos);
  for(const i of p.items)if(!state.savedVideoData[i.id])state.savedVideoData[i.id]=i;
  for(const id of Object.keys(state.savedVideoData))if(!state.favoriteVideos.includes(id))delete state.savedVideoData[id];
  safeSet('pgh_video_data',state.savedVideoData);
}
const plId=()=>'pl'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function plCreate(name,videos=[]){
  const all=plLoad();if(all.length>=30){toast('Playlist limit reached (30).');return null}
  const p={id:plId(),name:(name||'My playlist').trim().slice(0,60)||'My playlist',items:[],created:Date.now()};
  all.push(p);plSave(all);if(videos.length)plAdd(p.id,videos);return p;
}
function plAdd(listId,videos){
  const all=plLoad(),p=all.find(x=>x.id===listId);if(!p)return 0;let n=0;
  for(const v of videos){if(p.items.length>=200)break;if(v&&v.id&&!p.items.some(i=>i.id===v.id)){p.items.push(plSnap(v));n++}}
  plSave(all);if(listId===FAV_ID)plPushFavs();return n;
}
function plRemoveVideo(listId,id){const all=plLoad(),p=all.find(x=>x.id===listId);if(!p)return;p.items=p.items.filter(i=>i.id!==id);plSave(all);if(listId===FAV_ID)plPushFavs()}
/* picker popup */
let pickerVideos=[];
function openPicker(videos,label){
  pickerVideos=videos.filter(Boolean);if(!pickerVideos.length)return;
  closePicker();
  const o=document.createElement('div');o.className='vpn-overlay pl-overlay';o.id='plPicker';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML='<div class="vpn-card pl-card"><h2>☰+ Add to playlist</h2><p class="pl-sub">'+escapeHTML(label||pickerVideos[0].title)+'</p><div id="plPickList"></div>'+
   '<form id="plNewForm" class="pl-new"><input id="plNewName" maxlength="60" placeholder="New playlist name" aria-label="New playlist name"><button type="submit" class="action-button primary-action">Create &amp; add</button></form>'+
   '<div class="vpn-actions"><button type="button" class="action-button" data-pl-close>Done</button></div></div>';
  document.body.appendChild(o);drawPicker();
}
function closePicker(){el('plPicker')?.remove()}
function drawPicker(){
  const box=el('plPickList');if(!box)return;const all=plLoad();
  box.innerHTML=all.length?all.map(p=>{const has=pickerVideos.every(v=>p.items.some(i=>i.id===v.id));return '<button type="button" class="pl-row'+(has?' on':'')+'" data-pl-toggle="'+p.id+'"><span>'+(has?'✓':'＋')+'</span><strong>'+escapeHTML(p.name)+'</strong><em>'+p.items.length+' video'+(p.items.length===1?'':'s')+'</em></button>'}).join(''):'<p class="pl-empty">No playlists yet — create your first one below.</p>';
}
/* playback */
function plPlay(listId,index,shuffle){
  const p=plLoad().find(x=>x.id===listId);if(!p||!p.items.length)return;
  if(shuffle){p.items=[...p.items].sort(()=>Math.random()-.5);const all=plLoad();all.find(x=>x.id===listId).items=p.items;plSave(all);index=0}
  state.plActive={id:listId,index};watchVideo(p.items[index]);
}
function plStep(d){
  const a=state.plActive;if(!a)return;const p=plLoad().find(x=>x.id===a.id);if(!p)return;
  const i=a.index+d;if(i<0||i>=p.items.length){if(d>0){toast('Playlist finished 🎉');state.plActive=null;updateBar()}return}
  plPlay(a.id,i);
}
function updateBar(){
  const bar=el('plBar');if(!bar)return;const a=state.plActive,v=state.currentVideo;
  if(a&&v){const p=plLoad().find(x=>x.id===a.id);const idx=p?p.items.findIndex(i=>i.id===v.id):-1;
    if(idx<0){state.plActive=null}else{a.index=idx;bar.hidden=false;bar.innerHTML='<span>📜 <strong>'+escapeHTML(p.name)+'</strong> · '+(idx+1)+' of '+p.items.length+'</span><span class="pl-bar-btns"><button type="button" data-pl-step="-1" aria-label="Previous in playlist">⏮ Prev</button><button type="button" data-pl-step="1" aria-label="Next in playlist">Next ⏭</button><button type="button" data-pl-stop>✕ Leave playlist</button></span>';return}}
  bar.hidden=true;bar.innerHTML='';
}
/* episodes */
async function loadEpData(){if(state.epData)return state.epData;try{const r=await fetch('./data/episodes.json',{signal:AbortSignal.timeout(18000)});state.epData=r.ok?await r.json():{}}catch{state.epData={}}return state.epData}
const showRe=/^(.*?)\s*[-–—|:,]?\s*(?:episode|epi|ep)\.?\s*#?\s*(\d{1,4})\b/i;
async function episodesFor(v){
  const data=await loadEpData();
  for(const [key,val] of Object.entries(data)){
    const eps=val&&val.episodes;if(Array.isArray(eps)&&eps.some(e=>e.id===v.id)){
      const name=LIBRARY.find(s=>s.id===key)?.name||key.replace(/^[a-z]+-/,'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
      return {name,list:eps.filter(e=>e.id).map(e=>({...e,channel:e.source||v.channel,category:'dramas'}))};
    }
  }
  const m=showRe.exec(v.title||'');if(!m)return null;
  const norm=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'');const base=norm(m[1]);if(base.length<4)return null;
  const list=[];
  for(const x of uniqueVideos([...state.archiveVideos,...state.feed])){
    if(x.channelId!==v.channelId)continue;const mm=showRe.exec(x.title||'');
    if(mm&&norm(mm[1])===base)list.push({id:x.id,title:x.title,episode:Number(mm[2]),date:x.date,channel:x.channel,category:x.category,embeddable:x.embeddable,availableGB:x.availableGB,source:x.source,thumb:x.thumb});
  }
  return list.length>1?{name:m[1].trim(),list}:null;
}
function epVideo(e){return pickVideo(e.id)||{id:e.id,title:e.title,channel:e.channel,date:e.date,category:e.category||'dramas',embeddable:e.embeddable}}
async function renderEpisodes(v){
  let box=el('episodeList');
  if(!box){const d=document.querySelector('#playerOverlay .player-details');if(!d)return;
    d.insertAdjacentHTML('afterend','<div id="plBar" class="pl-bar" hidden></div><section id="episodeList" class="watch-episodes" hidden aria-label="All episodes"></section>');box=el('episodeList')}
  box.hidden=true;box.innerHTML='';updateBar();
  const res=await episodesFor(v);if(!res||state.currentVideo?.id!==v.id)return;
  const seen=new Set();
  const list=res.list.filter(e=>!seen.has(e.id)&&seen.add(e.id)).sort((a,b)=>(a.episode==null)-(b.episode==null)||(a.episode-b.episode)||String(a.date||'').localeCompare(String(b.date||'')));
  if(list.length<2)return;
  state.epListing=list;
  box.innerHTML='<div class="ep-head"><h3>All episodes · '+escapeHTML(res.name)+' <span>('+list.length+' available)</span></h3><button type="button" class="action-button" data-ep-playlist>☰+ Add all to a playlist</button></div><div class="ep-scroll">'+
    list.map(e=>{const cur=e.id===v.id,out=e.availableGB===false||e.embeddable===false;
      return '<button type="button" class="ep-row'+(cur?' current':'')+'" data-ep="'+escapeHTML(e.id)+'"><b>'+(e.episode!=null?'Ep '+e.episode:'—')+'</b><span>'+escapeHTML(String(e.title||'').replace(/\s*[|\[(].*$/,'').slice(0,90))+'</span><em>'+escapeHTML(e.date||'')+(out?' ↗':'')+'</em></button>'}).join('')+'</div>';
  box.hidden=false;
  box.querySelector('.ep-row.current')?.scrollIntoView({block:'nearest'});
}
{const pf=favVideo;favVideo=function(id){pf(id);plSyncFromFavs()}}
{const prev=watchVideo;watchVideo=function(v,resume){prev(v,resume);const row=document.querySelector('#playerOverlay .watch-btns,#playerOverlay .watch-actions');
  if(row&&!el('plBtn'))row.insertAdjacentHTML('beforeend','<button type="button" id="plBtn">☰+ Playlist</button>');
  renderEpisodes(v)}}
/* playlist page */
function renderPlaylists(){
  plSyncFromFavs();const all=plLoad(),cur=state.plView&&all.find(p=>p.id===state.plView);
  const form='<form class="pl-new pl-top" id="plPageForm"><input id="plPageName" maxlength="60" placeholder="Name a new playlist…" aria-label="Playlist name"><button type="submit" class="action-button primary-action">＋ Create playlist</button></form>';
  if(cur){
    return '<div class="pl-detail"><div class="pl-detail-head"><button type="button" class="action-button" data-pl-back>← All playlists</button><h2>'+escapeHTML(cur.name)+'</h2><span class="subtitle">'+cur.items.length+' video'+(cur.items.length===1?'':'s')+'</span></div>'+
     '<div class="pl-detail-actions"><button type="button" class="action-button primary-action" data-pl-playall="'+cur.id+'"'+(cur.items.length?'':' disabled')+'>▶ Play all</button><button type="button" class="action-button" data-pl-shuffle="'+cur.id+'"'+(cur.items.length?'':' disabled')+'>🔀 Shuffle play</button>'+(cur.locked?'':'<button type="button" class="action-button" data-pl-rename="'+cur.id+'">✎ Rename</button><button type="button" class="action-button" data-pl-delete="'+cur.id+'">🗑 Delete</button>')+'</div>'+
     (cur.items.length?'<ol class="pl-items">'+cur.items.map((v,i)=>'<li class="pl-item"><button type="button" class="pl-item-main" data-pl-playat="'+cur.id+':'+i+'"><span class="pl-n">'+(i+1)+'</span><img src="'+escapeHTML(vthumb(v))+'" alt="" loading="lazy" onerror="this.style.opacity=\'.15\'"><span class="pl-t"><strong>'+escapeHTML(v.title)+'</strong><em>'+escapeHTML(v.channel||'')+'</em></span></button><span class="pl-ctl"><button type="button" data-pl-move="'+cur.id+':'+i+':-1" aria-label="Move up">↑</button><button type="button" data-pl-move="'+cur.id+':'+i+':1" aria-label="Move down">↓</button><button type="button" data-pl-rm="'+cur.id+':'+v.id+'" aria-label="Remove">✕</button></span></li>').join('')+'</ol>'
      :'<div class="notice-box">This playlist is empty. Use the <b>☰+</b> button on any video to add it.</div>')+'</div>';
  }
  return '<div class="pl-page"><div class="section-head"><div><h2>Your playlists</h2><p class="subtitle">Line up what you want to watch and play it in a row. Saved in this browser.</p></div></div>'+form+
   (all.length?'<div class="media-grid yt-grid">'+all.map(p=>'<article class="video-card pl-card-tile"><button type="button" class="pl-tile-art" data-pl-open="'+p.id+'">'+(p.items[0]?'<img src="'+escapeHTML(vthumb(p.items[0]))+'" alt="" loading="lazy" onerror="this.style.opacity=\'.15\'">':'<span>📜</span>')+'<b>'+p.items.length+' ▸</b></button><div class="video-body"><h3>'+escapeHTML(p.name)+'</h3><div class="pl-tile-actions"><button type="button" class="action-button primary-action" data-pl-playall="'+p.id+'"'+(p.items.length?'':' disabled')+'>▶ Play all</button><button type="button" class="action-button" data-pl-open="'+p.id+'">Open</button></div></div></article>').join('')+'</div>'
    :'<div class="notice-box">No playlists yet. Name one above, then add videos with the <b>☰+</b> button on any video card or in the player.</div>')+'</div>';
}
document.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-pl-add]'))){e.preventDefault();const v=pickVideo(b.dataset.plAdd);if(v)openPicker([v]);return}
  if(t.closest('#plBtn')&&state.currentVideo){openPicker([state.currentVideo]);return}
  if(t.closest('[data-ep-playlist]')&&state.epListing){openPicker(state.epListing.map(epVideo),'All '+state.epListing.length+' episodes');return}
  if((b=t.closest('[data-ep]'))){const ep=(state.epListing||[]).find(x=>x.id===b.dataset.ep);if(!ep)return;
    if(ep.availableGB===false||ep.embeddable===false){window.open(videoURL(ep.id),'_blank','noopener,noreferrer');return}
    state.plActive=null;watchVideo(epVideo(ep));return}
  if(t.closest('[data-pl-close]')||t.id==='plPicker'){closePicker();if(state.page==='playlists')paint();return}
  if((b=t.closest('[data-pl-toggle]'))){const all=plLoad(),p=all.find(x=>x.id===b.dataset.plToggle);if(!p)return;
    const has=pickerVideos.every(v=>p.items.some(i=>i.id===v.id));
    if(has){p.items=p.items.filter(i=>!pickerVideos.some(v=>v.id===i.id));plSave(all);if(p.id===FAV_ID)plPushFavs();toast('Removed from “'+p.name+'”')}
    else{const n=plAdd(p.id,pickerVideos);toast(n?'Added to “'+p.name+'”':'Already in “'+p.name+'” (or list is full)')}
    drawPicker();return}
  if(t.closest('[data-pl-step]')){plStep(Number(t.closest('[data-pl-step]').dataset.plStep));return}
  if(t.closest('[data-pl-stop]')){state.plActive=null;updateBar();toast('Left playlist mode');return}
  if(state.page!=='playlists')return;
  if((b=t.closest('[data-pl-open]'))){state.plView=b.dataset.plOpen;paint();window.scrollTo({top:0});return}
  if(t.closest('[data-pl-back]')){state.plView=null;paint();return}
  if((b=t.closest('[data-pl-playall]'))){plPlay(b.dataset.plPlayall,0);return}
  if((b=t.closest('[data-pl-shuffle]'))){plPlay(b.dataset.plShuffle,0,true);paint();return}
  if((b=t.closest('[data-pl-playat]'))){const [id,i]=b.dataset.plPlayat.split(':');plPlay(id,Number(i));return}
  if((b=t.closest('[data-pl-rename]'))&&b.dataset.plRename!==FAV_ID){const all=plLoad(),p=all.find(x=>x.id===b.dataset.plRename);const n=p&&prompt('Rename playlist',p.name);if(n&&n.trim()){p.name=n.trim().slice(0,60);plSave(all);paint()}return}
  if((b=t.closest('[data-pl-delete]'))&&b.dataset.plDelete!==FAV_ID){const all=plLoad(),p=all.find(x=>x.id===b.dataset.plDelete);if(p&&confirm('Delete “'+p.name+'”?')){plSave(all.filter(x=>x.id!==p.id));state.plView=null;paint()}return}
  if((b=t.closest('[data-pl-move]'))){const [id,i,d]=b.dataset.plMove.split(':');const all=plLoad(),p=all.find(x=>x.id===id);const a=Number(i),c=a+Number(d);
    if(p&&c>=0&&c<p.items.length){[p.items[a],p.items[c]]=[p.items[c],p.items[a]];plSave(all);paint()}return}
  if((b=t.closest('[data-pl-rm]'))){const [id,vid]=b.dataset.plRm.split(':');plRemoveVideo(id,vid);paint();return}
});
document.addEventListener('submit',e=>{
  if(e.target.id==='plNewForm'){e.preventDefault();const n=el('plNewName').value;const p=plCreate(n,pickerVideos);if(p){toast('Created “'+p.name+'” with '+p.items.length+' video'+(p.items.length===1?'':'s'));el('plNewName').value='';drawPicker()}}
  if(e.target.id==='plPageForm'){e.preventDefault();const n=el('plPageName').value;const p=plCreate(n);if(p){state.plView=p.id;paint()}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el('plPicker'))closePicker()});
window.addEventListener('message',e=>{
  if(!state.plActive||!/(^|\.)youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname))return;
  let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch{return}}
  const s=d&&(d.event==='onStateChange'?d.info:d.event==='infoDelivery'?d.info?.playerState:undefined);
  if(s===0)plStep(1);
});
plSyncFromFavs();
/* ===== Ghar Spotlight: creators submit their own YouTube videos, the owner approves them ===== */
const SPX_CATS={vlog:'Vlogs & travel',food:'Food & cooking',comedy:'Comedy & sketches',music:'Original music',film:'Short films & drama',learn:'Learning & how-to',tech:'Tech & gaming',sport:'Sport & fitness',culture:'Culture & heritage'};
const SPX_RULES=[
 ['Your video, or you have permission','Only send videos from your own channel, or from a channel that has given you permission to share them.'],
 ['Public, with embedding turned on','The video must be Public on YouTube, with "Allow embedding" switched on (YouTube Studio → Content → the video → Show more → Allow embedding). We check this automatically.'],
 ['Follows YouTube\'s rules','It must follow the YouTube Community Guidelines and Terms of Service. Age-restricted videos cannot play on other sites, so they are not accepted.'],
 ['100% original: no copyright problems','No re-uploads of TV dramas, films, cricket or sports broadcasts, news channel clips, or songs you don\'t own. Music in the background must be licensed or royalty-free.'],
 ['Family-friendly','Something you would happily watch with your family: no sexual content, nudity, graphic violence, gore, drugs or dangerous stunts.'],
 ['Respectful','No hate, abuse or mockery of any religion, sect, ethnicity, province, gender or community. No harassment, bullying, pranks that humiliate people, or exposing private people.'],
 ['No politics or campaigning','No party campaigning, election content, or material that attacks state institutions or any country.'],
 ['Honest','No fake news, conspiracy theories, medical or money "miracle" claims, misleading titles or clickbait thumbnails, and no pretending to be someone else.'],
 ['No scams or gambling','No betting, gambling, loan apps, get-rich-quick schemes, crypto or forex signals, or paid promotions hidden from viewers.'],
 ['Children stay safe','Videos with children must show them safe, supervised and dressed appropriately, and never in a way that puts them at risk.'],
 ['A good fit for PakGharTV','Made by Pakistanis, at home or abroad, or about Pakistan and its culture, food, places and people. Urdu, English and regional languages are all welcome.']];
state.spx=state.spx||{list:null,loading:false,tab:'watch',mine:null,cat:'all',check:null,msg:'',busy:false,review:null};
let spxDbP=null,spxAdminP=null;
/* capture a sign-in link's result before anything else touches the URL */
(function(){try{const h=new URLSearchParams(location.hash.slice(1)),q=new URLSearchParams(location.search);const keep={};
  if(h.get('access_token')&&h.get('refresh_token')){keep.at=h.get('access_token');keep.rt=h.get('refresh_token')}
  if(h.get('error_description')||q.get('error_description'))keep.err=h.get('error_description')||q.get('error_description');
  if(q.get('code'))keep.code=q.get('code');
  if(q.get('token_hash'))keep.th=q.get('token_hash'),keep.tt=q.get('type')||'email';
  if(Object.keys(keep).length){sessionStorage.setItem('pgh-spx-auth',JSON.stringify(keep));history.replaceState(null,'',location.pathname+'?review=1')}}catch(e){}})();
function spxSdk(){return window.supabase?.createClient?Promise.resolve():new Promise((ok,bad)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';sc.async=true;sc.onload=ok;sc.onerror=()=>bad(Error('sdk'));document.head.append(sc)})}
function spxCfgNow(){const c=window.PAKTV_COMMUNITY_CONFIG||{};return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(c.supabaseUrl||'')&&c.publishableKey?c:null}
async function spxCfg(){for(let i=0;i<60&&!spxCfgNow();i++)await new Promise(r=>setTimeout(r,100));const c=spxCfgNow();if(!c)throw Error('The site could not connect right now. Please refresh the page.');return c}
function spxDb(){if(!spxDbP){spxDbP=(async()=>{const c=await spxCfg();await spxSdk();return window.supabase.createClient(c.supabaseUrl,c.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}})})();spxDbP.catch(()=>{spxDbP=null})}return spxDbP}
async function spxGuest(){const db=await spxDb();const {data}=await db.auth.getSession();if(!data?.session){const r=await db.auth.signInAnonymously();if(r.error)throw r.error}return db}
function spxAdminDb(){if(!spxAdminP){spxAdminP=(async()=>{const c=await spxCfg();await spxSdk();return window.supabase.createClient(c.supabaseUrl,c.publishableKey,{auth:{storageKey:'pgh-spotlight-admin',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,flowType:'implicit'}})})();spxAdminP.catch(()=>{spxAdminP=null})}return spxAdminP}
const spxErr=e=>{const m=String((e&&(e.message||e.error_description))||e||'Something went wrong').replace(/^.*?:\s(?=[A-Z])/,'');return /rate limit/i.test(m)?'Too many sign-in emails were sent. Supabase only allows a few per hour, so please wait about an hour and try again, or use the last link you received if it is less than an hour old.':/expired|invalid/i.test(m)?'That code or link has expired or was already used. Request a new one.':m};
function spxVideo(x){return {id:x.id,title:x.title,channel:x.channel,category:'spotlight',date:x.date||'',description:(x.note||'Ghar Spotlight: a video from the PakGharTV community'),thumbnail:'https://i.ytimg.com/vi/'+x.id+'/hqdefault.jpg',embeddable:true,spotlight:true,featured:!!x.featured,cat:x.category,channelUrl:x.channelUrl}}
function spxLoad(force){const S=state.spx;if(S.loading||(S.list&&!force))return;S.loading=true;
  spxDb().then(db=>db.rpc('pgh_spotlight_list')).then(r=>{if(r.error)throw r.error;S.list=(r.data||[]).map(spxVideo)}).catch(()=>{S.list=S.list||[]}).finally(()=>{S.loading=false;if((state.page==='spotlight'&&state.spx.tab==='watch'&&!/[?&]review=1/.test(location.search))||state.page==='home')paint()})}
function spxCard(v){return videoCard(v).replace(/<div class="yt-acts thumb-acts">[\s\S]*?<\/div>/,'').replace(/data-video="/g,'data-spx-play="').replace('<div class="video-thumb">','<div class="video-thumb">'+(v.featured?'<span class="spx-badge">★ Featured</span>':'<span class="spx-badge soft">Spotlight</span>'))}
function spotlightShelf(){spxLoad();const l=(state.spx.list||[]).slice(0,8);if(!l.length)return '';
  return '<section class="shelf spx-shelf"><div class="shelf-head"><h2><span class="spx-star">★</span> Ghar Spotlight <small>Videos from our community</small></h2><a class="shelf-all" href="./spotlight.html">See all</a></div><div class="media-grid yt-grid">'+l.slice(0,4).map(spxCard).join('')+'</div></section>'}
function spxId(u){u=String(u||'').trim();let m=u.match(/^[A-Za-z0-9_-]{11}$/);if(m)return u;
  try{const x=new URL(/^https?:\/\//i.test(u)?u:'https://'+u);const h=x.hostname.replace(/^(www|m|music)\./,'');
    if(h==='youtu.be')m=x.pathname.slice(1).split('/')[0];
    else if(h==='youtube.com'||h==='youtube-nocookie.com'){m=x.searchParams.get('v')||(x.pathname.match(/^\/(?:shorts|live|embed|v)\/([^/?#]+)/)||[])[1]}
    return m&&/^[A-Za-z0-9_-]{11}$/.test(m)?m:''}catch{return ''}}
async function spxOembed(id){const yt='https://www.youtube.com/watch?v='+id;
  try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(yt));if(r.status===401||r.status===403)return {blocked:true};if(r.status===404||r.status===400)return {missing:true};if(r.ok)return await r.json()}catch{}
  try{const r=await fetch('https://noembed.com/embed?url='+encodeURIComponent(yt));const j=await r.json();if(j.error){if(/401|403/.test(j.error))return {blocked:true};if(/404|400/.test(j.error))return {missing:true};return {}}return j}catch{return {}}}
function spxYT(){return new Promise(ok=>{if(window.YT?.Player)return ok();const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{try{prev&&prev()}catch{}ok()};if(!document.querySelector('script[src*="youtube.com/iframe_api"]')){const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)}setTimeout(ok,9000)})}
function spxPlayTest(id){return spxYT().then(()=>new Promise(ok=>{if(!window.YT?.Player)return ok('unknown');const host=document.createElement('div');host.className='spx-probe';const inner=document.createElement('div');host.append(inner);document.body.append(host);let done=false,p;
  const fin=r=>{if(done)return;done=true;try{p&&p.destroy()}catch{}host.remove();ok(r)};setTimeout(()=>fin('unknown'),14000);
  p=new YT.Player(inner,{videoId:id,width:320,height:180,host:'https://www.youtube-nocookie.com',playerVars:{autoplay:1,mute:1,controls:0,playsinline:1,origin:location.origin},events:{onReady:e=>{try{e.target.mute();e.target.playVideo()}catch{}},onStateChange:e=>{if(e.data===1||e.data===3)fin('ok')},onError:e=>fin(e.data===101||e.data===150?'blocked':e.data===100?'missing':'unknown')}})}))}
async function spxCheck(){const S=state.spx,f=el('spxForm');if(!f)return;const id=spxId(f.url.value);
  if(!id){S.check={state:'bad',text:'Paste a full YouTube link, for example https://youtu.be/xxxxxxxxxxx or a youtube.com/shorts/ link.'};spxPaintCheck();return}
  S.check={state:'busy',id,text:'Checking the video on YouTube…'};spxPaintCheck();
  const [o,play]=await Promise.all([spxOembed(id),spxPlayTest(id)]);if(spxId(f.url.value)!==id)return;
  if(o.missing||play==='missing'){S.check={state:'bad',id,text:'We can\'t find this video. It may be private, deleted or still processing. Spotlight only accepts Public videos.'}}
  else if(o.blocked||play==='blocked'){S.check={state:'bad',id,text:'Embedding is switched off for this video, or it is age-restricted, so it can\'t play on PakGharTV. In YouTube Studio open the video, choose Show more, tick "Allow embedding", save, then try again.'}}
  else{S.check={state:play==='ok'?'ok':'warn',id,title:o.title||'',channel:o.author_name||'',channelUrl:o.author_url||'',text:play==='ok'?'Great: this video is public and can be embedded.':'The video looks public, but we couldn\'t test playback from here. We\'ll double-check it during review.'};
    if(o.title&&!f.title.value)f.title.value=o.title.slice(0,150);if(o.author_name&&!f.channel.value)f.channel.value=o.author_name.slice(0,80)}
  spxPaintCheck()}
function spxPaintCheck(){const c=state.spx.check,box=el('spxCheck'),btn=el('spxSend');if(box){box.className='spx-check '+(c?c.state:'');box.innerHTML=c?(c.id&&c.state!=='bad'?'<img src="https://i.ytimg.com/vi/'+c.id+'/mqdefault.jpg" alt="">':'')+'<span>'+escapeHTML(c.text)+'</span>':''}if(btn)btn.disabled=!(c&&(c.state==='ok'||c.state==='warn'))||state.spx.busy}
async function spxSubmit(){const S=state.spx,f=el('spxForm'),c=S.check;if(!f||!c||!(c.state==='ok'||c.state==='warn'))return;
  if(f.website.value){S.msg='ok';return}
  const need=[...f.querySelectorAll('[data-spx-agree]')];if(need.some(x=>!x.checked)){toast('Please tick every box to confirm the rules.');return}
  if(!f.cat.value){toast('Please choose a category.');return}
  S.busy=true;spxPaintCheck();
  try{const db=await spxGuest();const r=await db.rpc('pgh_spotlight_submit',{p_video:c.id,p_title:f.title.value,p_channel:f.channel.value,p_channel_url:c.channelUrl||'',p_category:f.cat.value,p_note:f.note.value,p_agree:true});if(r.error)throw r.error;
    S.msg=r.data&&r.data.duplicate?(r.data.status==='approved'?'dupe-live':'dupe'):'ok';S.check=null;S.mine=null;S.tab='mine'}
  catch(e){toast(spxErr(e))}finally{S.busy=false;paint();window.scrollTo(0,0)}}
function spxLoadMine(){const S=state.spx;if(S.mine!==null||S.mineLoading)return;S.mineLoading=true;
  spxGuest().then(db=>db.rpc('pgh_spotlight_mine')).then(r=>{if(r.error)throw r.error;S.mine=r.data||[]}).catch(()=>{S.mine=[]}).finally(()=>{S.mineLoading=false;if(state.page==='spotlight')paint()})}
function spxHero(){return '<section class="spx-hero"><div class="spx-hero-txt"><span class="spx-kick">★ Ghar Spotlight</span><h1>Your video, on PakGharTV</h1><p>Made something you\'re proud of? Send us the YouTube link. Every video is checked by our team, and the best ones are shown to Pakistanis at home and abroad. Views, likes and ad money stay on your YouTube channel.</p><div class="spx-hero-btns"><button type="button" class="spx-cta" data-spx-tab="submit">Submit your video</button><button type="button" class="spx-ghost" data-spx-tab="rules">Read the rules</button></div></div><div class="spx-hero-art" aria-hidden="true"><div class="spx-tv"><span>▶</span></div><i></i><i></i><i></i></div></section>'}
function spxTabs(){const S=state.spx;return '<div class="shorts-chips spx-tabs">'+[['watch','Spotlight videos'],['submit','Submit a video'],['rules','Rules'],['mine','My submissions']].map(([k,t])=>'<button type="button" class="yt-chip'+(S.tab===k?' active':'')+'" data-spx-tab="'+k+'">'+t+'</button>').join('')+'</div>'}
function spxRules(short){return '<ol class="spx-rules'+(short?' short':'')+'">'+SPX_RULES.map(([h,p])=>'<li><b>'+escapeHTML(h)+'</b>'+(short?'':'<span>'+escapeHTML(p)+'</span>')+'</li>').join('')+'</ol>'}
function renderSpotlight(){document.title='Ghar Spotlight | PakGharTV';const S=state.spx;
  if(/[?&]review=1/.test(location.search))return renderSpxReview();
  spxLoad();let body='';
  if(S.tab==='watch'){const l=S.list;const cats=l?[...new Set(l.map(v=>v.cat))]:[];const shown=l?(S.cat==='all'?l:l.filter(v=>v.cat===S.cat)):[];
    body=!l?'<div class="notice-box">Loading Spotlight videos…</div>':!l.length?'<div class="spx-empty"><div class="spx-empty-ico">★</div><h2>Spotlight opens today</h2><p>No videos have been approved yet, so yours could be the very first one featured on PakGharTV.</p><button type="button" class="spx-cta" data-spx-tab="submit">Be the first to submit</button></div>':
      (cats.length>1?'<div class="spx-cats"><button type="button" class="'+(S.cat==='all'?'on':'')+'" data-spx-cat="all">All</button>'+cats.map(k=>'<button type="button" class="'+(S.cat===k?'on':'')+'" data-spx-cat="'+k+'">'+escapeHTML(SPX_CATS[k]||k)+'</button>').join('')+'</div>':'')+'<div class="media-grid yt-grid">'+shown.map(spxCard).join('')+'</div>'}
  else if(S.tab==='rules'){body='<div class="spx-panel"><h2>Spotlight rules</h2><p class="spx-lead">Every video has to follow YouTube\'s own rules <b>and</b> the PakGharTV rules below. We review every submission by hand before it goes live.</p>'+spxRules()+'<h3>How review works</h3><ul class="spx-list"><li>We aim to review new videos within 7 days.</li><li>We can decline any video without giving a reason, and remove an approved video at any time, for example if it changes, breaks a rule or gets a copyright claim.</li><li>Videos play through YouTube\'s own player. We never download, copy or re-upload your video, and views and ad money stay on your channel.</li><li>Being featured is free, and it doesn\'t mean PakGharTV endorses you or your channel.</li><li>Want your video taken down? Email <a href="mailto:digitaleye2k@proton.me?subject=Spotlight%20removal">digitaleye2k@proton.me</a> with the link and we\'ll remove it.</li><li>You can send up to 3 videos a day.</li></ul><button type="button" class="spx-cta" data-spx-tab="submit">I\'m ready: submit a video</button></div>'}
  else if(S.tab==='submit'){const c=S.check;body='<form id="spxForm" class="spx-panel spx-form" autocomplete="off" novalidate><h2>Submit your YouTube video</h2><p class="spx-lead">Paste the link and we\'ll check it can be shown on PakGharTV.</p>'+
      '<label>YouTube link<input name="url" inputmode="url" placeholder="https://youtu.be/… or youtube.com/shorts/…" value="'+escapeHTML(c&&c.id?'https://youtu.be/'+c.id:'')+'"></label><div id="spxCheck" class="spx-check"></div>'+
      '<div class="spx-row"><label>Video title<input name="title" maxlength="150" value="'+escapeHTML(c&&c.title||'')+'"></label><label>Channel name<input name="channel" maxlength="80" value="'+escapeHTML(c&&c.channel||'')+'"></label></div>'+
      '<label>Category<select name="cat"><option value="">Choose one…</option>'+Object.entries(SPX_CATS).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></label>'+
      '<label>Tell viewers about it <small>(optional, up to 300 characters, no links)</small><textarea name="note" maxlength="300" rows="3" placeholder="What is the video about, and why will people enjoy it?"></textarea></label>'+
      '<input name="website" class="spx-hp" tabindex="-1" autocomplete="off" aria-hidden="true">'+
      '<div class="spx-agrees"><label><input type="checkbox" data-spx-agree> <span>This is my video, or I have the owner\'s permission to share it.</span></label><label><input type="checkbox" data-spx-agree> <span>It is Public, embedding is allowed, and it follows the YouTube Community Guidelines.</span></label><label><input type="checkbox" data-spx-agree> <span>It follows the <a href="#" data-spx-tab="rules">Spotlight rules</a>: original, family-friendly, no copyright problems, no politics, hate or scams.</span></label><label><input type="checkbox" data-spx-agree> <span>I understand PakGharTV reviews every video and may decline or remove it at any time.</span></label></div>'+
      '<button type="button" id="spxSend" class="spx-cta" disabled>Send for review</button><p class="spx-fine">We only store the video link, the details above and an anonymous browser ID so you can track your submissions. No account or email is needed.</p></form>'}
  else{spxLoadMine();const m=S.mine;const lab={pending:['⏳','Waiting for review'],approved:['✅','Live on PakGharTV'],rejected:['✖','Not accepted'],removed:['✖','Removed']};
    const banner=S.msg==='ok'?'<div class="spx-done">🎉 Thanks! Your video has been sent for review. Check back here to see when it goes live.</div>':S.msg==='dupe'?'<div class="spx-done">This video has already been sent to us and is in the queue.</div>':S.msg==='dupe-live'?'<div class="spx-done">Good news: this video is already live in Spotlight.</div>':'';
    body=banner+'<div class="spx-panel"><h2>My submissions</h2>'+(m===null?'<p>Loading…</p>':!m.length?'<p class="spx-lead">You haven\'t sent any videos from this browser yet.</p><button type="button" class="spx-cta" data-spx-tab="submit">Submit a video</button>':'<div class="spx-mine">'+m.map(x=>'<div class="spx-mine-row"><img src="https://i.ytimg.com/vi/'+escapeHTML(x.id)+'/mqdefault.jpg" alt=""><div><b>'+escapeHTML(x.title)+'</b><small>Sent '+escapeHTML(x.date)+'</small>'+(x.reason&&x.status!=='approved'?'<small class="spx-why">'+escapeHTML(x.reason)+'</small>':'')+'</div><span class="spx-st '+x.status+'">'+(lab[x.status]||['',''])[0]+' '+(lab[x.status]||['',x.status])[1]+'</span></div>').join('')+'</div>')+'<p class="spx-fine">Submissions are linked to this browser. If you clear your browser data, you won\'t see them here any more, but they stay in our queue.</p></div>'}
  return '<div class="spx-wrap">'+spxHero()+spxTabs()+body+'<p class="spx-foot"><a href="./blog.html#spotlight-launch">About Spotlight</a> · <a href="./spotlight.html?review=1" rel="nofollow">Team sign-in</a></p></div>'}
/* ---- owner review panel ---- */
function renderSpxReview(){document.title='Spotlight review | PakGharTV';const R=state.spx.review||(state.spx.review={stage:'init',filter:'pending',items:null,email:'',note:''});
  if(R.stage==='init'){R.stage='loading';spxAdminDb().then(async db=>{let k=null;try{k=JSON.parse(sessionStorage.getItem('pgh-spx-auth')||'null');sessionStorage.removeItem('pgh-spx-auth')}catch{}
      if(k){if(k.err)R.note='That sign-in link didn\'t work: '+k.err.replace(/\+/g,' ')+'. Links work once and expire after an hour, so request a new one.';
        else{const r=k.at?await db.auth.setSession({access_token:k.at,refresh_token:k.rt}):k.code?await db.auth.exchangeCodeForSession(k.code):await db.auth.verifyOtp({token_hash:k.th,type:k.tt});if(r&&r.error)R.note='Sign-in failed: '+spxErr(r.error)}}
      const {data}=await db.auth.getSession();
      if(data?.session?.user?.email){R.email=data.session.user.email;await spxQueue()}else R.stage='signin'}).catch(e=>{R.stage='signin';R.note=spxErr(e)}).finally(()=>{if(state.page==='spotlight')paint()})}
  const head='<div class="spx-wrap"><div class="games-head"><h1><span class="pl-logo">★</span> Spotlight review</h1><p>Only the PakGharTV owner can approve videos. Everyone else sees an empty queue.</p><a class="chan-yt" href="./spotlight.html">Back to Spotlight</a></div>';
  if(R.stage==='loading'||R.stage==='init')return head+'<div class="notice-box">Loading…</div></div>';
  if(R.stage==='signin'||R.stage==='code')return head+'<div class="spx-panel spx-form" id="spxSign"><h2>Owner sign-in</h2><p class="spx-lead">Enter the owner email. We\'ll email a sign-in link (and a 6-digit code, if your email template includes one).</p><label>Email<input name="email" type="email" value="'+escapeHTML(R.email)+'" autocomplete="email"></label>'+(R.stage==='code'?'<label>6-digit code <small>(or just tap the link in the email)</small><input name="code" inputmode="numeric" maxlength="8"></label><button type="button" class="spx-cta" data-spx-verify>Sign in</button>':'<button type="button" class="spx-cta" data-spx-send>Email me a sign-in link</button>')+(R.note?'<p class="spx-fine">'+escapeHTML(R.note)+'</p>':'')+'</div></div>';
  if(R.stage==='denied')return head+'<div class="spx-panel"><h2>Not allowed</h2><p>'+escapeHTML(R.email)+' isn\'t the owner account.</p><button type="button" class="spx-ghost" data-spx-signout>Sign out</button></div></div>';
  const items=(R.items||[]).filter(x=>R.filter==='all'||x.status===R.filter);const count=k=>(R.items||[]).filter(x=>x.status===k).length;
  return head+'<div class="spx-cats">'+['pending','approved','rejected','removed','all'].map(k=>'<button type="button" class="'+(R.filter===k?'on':'')+'" data-spx-rf="'+k+'">'+k[0].toUpperCase()+k.slice(1)+(k!=='all'?' ('+count(k)+')':'')+'</button>').join('')+'<button type="button" data-spx-refresh>↻ Refresh</button><button type="button" data-spx-signout>Sign out</button></div>'+
   (items.length?'<div class="spx-queue">'+items.map(x=>'<article class="spx-q" data-key="'+x.key+'"><div class="spx-q-vid" data-spx-preview="'+escapeHTML(x.id)+'"><img src="https://i.ytimg.com/vi/'+escapeHTML(x.id)+'/hqdefault.jpg" alt=""><span>▶ Test play</span></div><div class="spx-q-info"><span class="spx-st '+x.status+'">'+x.status+(x.featured?' · ★ featured':'')+'</span><h3>'+escapeHTML(x.title)+'</h3><p>'+escapeHTML(x.channel)+' · '+escapeHTML(SPX_CATS[x.category]||x.category)+' · sent '+escapeHTML(x.date)+'</p>'+(x.note?'<p class="spx-q-note">"'+escapeHTML(x.note)+'"</p>':'')+'<p class="spx-q-links"><a href="https://www.youtube.com/watch?v='+escapeHTML(x.id)+'" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>'+(x.channelUrl?' · <a href="'+escapeHTML(x.channelUrl)+'" target="_blank" rel="noopener noreferrer">Channel ↗</a>':'')+'</p>'+
    '<div class="spx-q-acts"><button type="button" class="ok" data-spx-act="approved">✓ Approve</button><button type="button" class="star" data-spx-act="featured">★ Approve + feature</button><select data-spx-reason><option value="">Reason (optional)…</option><option>Embedding is off or the video won\'t play</option><option>Not original / copyright problem</option><option>Not family-friendly</option><option>Breaks YouTube\'s guidelines</option><option>Politics, hate or disrespect</option><option>Misleading, scam or gambling</option><option>Not a good fit for PakGharTV</option><option>Low quality</option></select><button type="button" class="bad" data-spx-act="rejected">✖ Reject</button>'+(x.status==='approved'?'<button type="button" class="bad" data-spx-act="removed">Remove</button>':'')+(x.status!=='pending'?'<button type="button" data-spx-act="pending">Back to pending</button>':'')+'</div></div></article>').join('')+'</div>':'<div class="notice-box">Nothing here. '+(R.filter==='pending'?'All caught up 🎉':'')+'</div>')+'</div>'}
async function spxQueue(){const R=state.spx.review;const db=await spxAdminDb();const a=await db.rpc('pgh_spotlight_admin');if(a.error||!a.data){R.stage='denied';return}
  const q=await db.rpc('pgh_spotlight_queue');if(q.error)throw q.error;R.items=q.data||[];R.stage='ready'}
document.addEventListener('click',async e=>{const S=state.spx;
  const t=e.target.closest('[data-spx-tab]');if(t){e.preventDefault();S.tab=t.dataset.spxTab;if(S.tab!=='mine')S.msg='';if(S.tab==='mine')S.mine=null;paint();document.querySelector('.spx-tabs')?.scrollIntoView({block:'start',behavior:'smooth'});return}
  const c=e.target.closest('[data-spx-cat]');if(c){S.cat=c.dataset.spxCat;paint();return}
  const p=e.target.closest('[data-spx-play]');if(p){e.preventDefault();const v=(S.list||[]).find(x=>x.id===p.dataset.spxPlay);if(v)watchVideo(v);return}
  if(e.target.closest('#spxSend')){spxSubmit();return}
  const R=S.review;if(!R)return;
  if(e.target.closest('[data-spx-send]')){const em=(document.querySelector('#spxSign [name=email]')?.value||'').trim();if(!/^\S+@\S+\.\S+$/.test(em)){toast('Enter an email address.');return}R.email=em;
    try{const db=await spxAdminDb();const r=await db.auth.signInWithOtp({email:em,options:{emailRedirectTo:location.origin+location.pathname+'?review=1'}});if(r.error)throw r.error;R.stage='code';R.note='Email sent to '+em+'. Open the link in this same browser, or type the 6-digit code if your email shows one.'}catch(err){R.note=spxErr(err)}paint();return}
  if(e.target.closest('[data-spx-verify]')){const code=(document.querySelector('#spxSign [name=code]')?.value||'').trim();try{const db=await spxAdminDb();const r=await db.auth.verifyOtp({email:R.email,token:code,type:'email'});if(r.error)throw r.error;await spxQueue()}catch(err){R.note=spxErr(err)}paint();return}
  if(e.target.closest('[data-spx-signout]')){try{(await spxAdminDb()).auth.signOut()}catch{}state.spx.review={stage:'signin',filter:'pending',items:null,email:'',note:''};paint();return}
  if(e.target.closest('[data-spx-refresh]')){try{await spxQueue()}catch(err){toast(spxErr(err))}paint();return}
  const rf=e.target.closest('[data-spx-rf]');if(rf){R.filter=rf.dataset.spxRf;paint();return}
  const pv=e.target.closest('[data-spx-preview]');if(pv&&!pv.querySelector('iframe')){pv.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(pv.dataset.spxPreview)+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Preview"></iframe>';return}
  const a=e.target.closest('[data-spx-act]');if(a){const card=a.closest('.spx-q');const key=Number(card.dataset.key);const act=a.dataset.spxAct;const reason=card.querySelector('[data-spx-reason]')?.value||'';
    a.disabled=true;try{const db=await spxAdminDb();const r=await db.rpc('pgh_spotlight_review',{p_id:key,p_status:act==='featured'?'approved':act,p_reason:reason,p_featured:act==='featured'});if(r.error)throw r.error;R.items=r.data||[];state.spx.list=null;toast(act==='rejected'?'Rejected':act==='removed'?'Removed from the site':act==='pending'?'Moved back to pending':'Approved: it\'s live now')}catch(err){toast(spxErr(err))}paint()}
});
let spxTimer=null;document.addEventListener('input',e=>{if(e.target.matches('#spxForm [name=url]')){state.spx.check=null;spxPaintCheck();clearTimeout(spxTimer);spxTimer=setTimeout(spxCheck,600)}});
document.addEventListener('change',e=>{if(e.target.matches('#spxForm [data-spx-agree]'))spxPaintCheck()});
document.addEventListener('paktv:paint',()=>{if(state.page==='spotlight'&&el('spxForm')){spxPaintCheck();if(state.spx.check===null&&el('spxForm').url.value)spxCheck()}});

try{tidyWatchLayout()}catch(e){console.error(e)}
state.page=locationPage();bindEvents();setInterval(()=>{if(state.currentVideo&&state.ytPlayer)saveWatchPosition()},15000);paint();if(state.page==='dashboard'&&location.hash==='#myFavourites')requestAnimationFrame(()=>el('myFavourites')?.scrollIntoView({block:'start'}));refreshFeeds();loadArchive();loadSchedule();loadShowMetadata();loadDiscovery();if(state.page==='show')loadEpisodes(0);setInterval(()=>{refreshFeeds();loadArchive();loadSchedule();loadShowMetadata();loadDiscovery()},15*60*1000);
})();
