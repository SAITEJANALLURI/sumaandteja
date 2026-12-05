const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(a => {
  if (a.getAttribute('href') === current) a.classList.add('active');
});

const translations = {
  te: {
    "brand": "ఒక చిన్న <span>జ్ఞాపకం</span> ♡",
    "fam2.quote": "“వేర్వేరు కుటుంబాలు, వేర్వేరు కథలు — కానీ విలువలు ఒకటే: నిజాయితీగా ఉండటం, ఇతరులకు సహాయం చేయడం.”",
    "fam2.yeshu.p": "ప్రస్తుతం బ్యాచిలర్స్ డిగ్రీ చదువుతున్నారు.",
    "fam2.yeshu.name": "యేషు",
    "fam2.sibling": "తోబుట్టువు",
    "fam2.naga.p": "ఉపాధ్యాయురాలు; విద్యార్థులు నేర్చుకోవడానికి, ఎదగడానికి తోడ్పడతారు.",
    "fam2.naga.name": "నాగ లక్ష్మి",
    "fam2.mother": "తల్లి",
    "fam2.gopi.p": "మార్కెటింగ్ రంగంలో పనిచేస్తారు.",
    "fam2.gopi.name": "గోపి",
    "fam2.father": "తండ్రి",
    "fam2.suma.sub": "తమదైన బలాలు, శ్రద్ధ, ప్రోత్సాహం కలిగిన కుటుంబం.",
    "fam2.suma.title": "సుమ కుటుంబం",
    "fam2.suma.eyebrow": "ఆమె కుటుంబం",
    "fam2.lead": "మమ్మల్ని తీర్చిదిద్దిన, ప్రోత్సహించిన, ముఖ్యమైనది ఏమిటో నేర్పిన వ్యక్తులకు ఒక చిన్న కృతజ్ఞత.",
    "fam2.title": "మా కుటుంబాలు.",
    "fam2.eyebrow": "మా వెనుక ఉన్న వ్యక్తులు",
    "story2.next.c1.p": "సంభాషణలు, ప్రశ్నలు, నవ్వులు — ఒకరి గురించి ఒకరు మరింత తెలుసుకోవడం.",
    "story2.move.p1": "రోజువారీ మాటలు, కలిసి నవ్వులు, వేర్వేరు అభిప్రాయాలు, ఇష్టమైన ఆహారాలు, ప్రయాణ ప్రణాళికల ద్వారా మా మధ్య ఉన్న సామ్యాలను ఇంకా తెలుసుకుంటూనే ఉన్నాం.",
    "story2.move.title": "ఒక్కో సంభాషణతో.",
    "story2.quote": "“చివరికి, నిజాయితీగా ఉండటం, ఇతరులకు సహాయం చేయడం అన్నింటికంటే ముఖ్యం.”",
    "story2.suma.p": "మంచి భోజనాన్ని, కొత్త ప్రదేశాలను చూడటాన్ని ఆస్వాదిస్తారు; నిజాయితీగా ఉండటం, వీలైనంతగా ఇతరులకు సహాయం చేయడం ముఖ్యమని నమ్ముతారు.",
    "story2.suma.title": "ఆహారాన్ని, ప్రయాణాలను ఇష్టపడే వ్యక్తి.",
    "story2.suma.num": "సుమ",
    "story2.teja.p": "సాఫ్ట్‌వేర్ ఇంజనీర్; సవీతా ఇంజనీరింగ్ కాలేజ్ (అన్నా యూనివర్సిటీ), డీకిన్ యూనివర్సిటీలో చదివి, ఇప్పుడు CBAలో పనిచేస్తున్నారు. స్క్రీన్ బయట: మంచి భోజనం, కూరగాయలు, ప్రయాణ ప్రణాళికలు, చిన్న సాహసాలుగా మారగల ఆలోచనలు.",
    "story2.about.sub": "పనికి మించి మాట్లాడుకోవడానికి ఇంకా ఎన్నో విషయాలు ఉన్నాయి.",
    "story2.about.title": "ఇద్దరు వ్యక్తులు, ఒకే దృక్పథం.",
    "story2.c3.p": "చివరికి, మేమిద్దరం నిజాయితీగా ఉండాలని, వీలైనప్పుడు ఇతరులకు సహాయం చేయాలని కోరుకుంటాం.",
    "story2.c3.t": "నిజాయితీ, సహాయం",
    "story2.c2.p": "కొత్త ప్రదేశాలు, అందమైన దారులు, స్థానిక రుచులు — జాబితాలో ఎప్పుడూ మరో గమ్యం ఉంటుంది.",
    "story2.c2.t": "ప్రయాణ కథలు",
    "story2.c1.p": "మేమిద్దరం ఆహారాన్ని, కొత్త రుచులను ఇష్టపడతాం — మా ఇష్టాలు ఒకటి కాకపోయినా.",
    "story2.c1.t": "ఆహారం మమ్మల్ని కలుపుతుంది",
    "story2.share.sub": "వేర్వేరు పనులు, వేర్వేరు ఇష్టాలు — కానీ చివరికి ముఖ్యమైన విషయాలు ఒకటే.",
    "story2.share.title": "ఆహారం, ప్రయాణం, దయ.",
    "story2.share.eyebrow": "సరిపోయే విషయాలు",
    "story2.lead": "మంచి భోజనాన్ని ఇష్టపడే, కొత్త ప్రదేశాలను చూడటం ఇష్టపడే, నిజాయితీగా ఉండటానికి, ఇతరులకు సహాయం చేయడానికి విలువనిచ్చే ఇద్దరు వ్యక్తులు.",
    "story2.title": "మా మధ్య ఉన్న సామ్యాలు.",
    "story2.eyebrow": "ఒకరినొకరు తెలుసుకోవడం",
    "duo.suma.role": "ఆహారం • ప్రయాణం • దయ",
    "duo.suma.name": "సుమ",
    "nav.home": "హోమ్",
    "nav.story": "మా కథ",
    "nav.families": "మా కుటుంబాలు",
    "nav.things": "చిన్న విషయాలు",
    "nav.places": "ప్రదేశాలు",
    "nav.dreams": "కలలు & ఆలోచనలు",
    "nav.note": "ఒక చిన్న మాట",
    "footer.line1": "సుమ కోసం ప్రేమతో రూపొందించబడింది <span>♡</span>",
    "footer.line2": "డిజైన్: తేజ",

    "duo.teja.name": "తేజ",
    "duo.teja.role": "సాఫ్ట్‌వేర్ ఇంజనీర్ • కొత్త ఆలోచనలు",

    "home.eyebrow": "ఇంటర్నెట్‌లో ఒక చిన్న అందమైన చోటు",
    "home.title": "మా చిన్న కథ.",
    "home.lead": "మంచి భోజనాన్ని ఇష్టపడే, ప్రయాణాలను ఇష్టపడే, నిజాయితీకి విలువనిచ్చే ఇద్దరు వ్యక్తులు. మా మధ్య ఉన్న సామ్యాలను, ఇంకా జరగబోయే విషయాలను దాచుకునే చిన్న చోటు ఇది.",
    "home.sec1.eyebrow": "ఒక కొత్త అధ్యాయం",
    "home.sec1.title": "చిన్న చిన్న క్షణాల్లోనే అనుబంధం పెరుగుతుంది.",
    "home.sec1.p": "అనుకున్నదానికంటే కాస్త ఎక్కువసేపు సాగిన సంభాషణ. ఒక చిరునవ్వు. వేర్వేరు వృత్తులు, వేర్వేరు ఇష్టాలు ఉన్నా ఎన్నో సమాన విషయాలు ఉన్నాయని తెలుసుకోవడం.",
    "home.btn.story": "మా కథ చూడండి",
    "home.btn.note": "ఒక మాట రాయండి",
    "home.thought.eyebrow": "ఈరోజు ఆలోచన",
    "home.thought.quote": "“సహజంగా మొదలయ్యే బంధాలే ఎప్పుడూ ఎంతో అందంగా ఉంటాయి.”",
    "home.thought.sub": "పెద్ద ప్రణాళికలు లేవు. కేవలం మంచి మాటలు, స్వచ్ఛమైన మనసు.",
    "home.chapters.eyebrow": "కొన్ని చిన్న అధ్యాయాలు",
    "home.chapters.title": "తెలుసుకోదగ్గ విషయాలు",
    "home.chapters.sub": "ప్రతి పేజీలో మా కథలోని ఒక చిన్న భాగం ఉంది.",
    "home.card1.num": "01 / మా కథ",
    "home.card1.title": "మా కథ",
    "home.card1.p": "ఇప్పటివరకు జరిగిన పరిచయాలు, మధుర క్షణాలు.",
    "home.card2.num": "02 / చిన్న విషయాలు",
    "home.card2.title": "చిన్న విషయాలు",
    "home.card2.p": "ఇష్టమైన వంటకాలు, అభిరుచులు మరియు చిరునవ్వులు.",
    "home.card3.num": "03 / కుటుంబాలు",
    "home.card3.title": "మా కుటుంబాలు",
    "home.card3.p": "మమ్మల్ని తీర్చిదిద్దిన వ్యక్తులు.",
    "home.card4.num": "04 / ప్రదేశాలు",
    "home.card4.title": "వెళ్లాలనుకునే ప్రదేశాలు",
    "home.card4.p": "కలిసి చూడాలనుకునే భారతదేశంలోని అందమైన ప్రాంతాలు.",

    "story.quote.eyebrow": "ముఖ్యమైన విషయం",
    "story.move.eyebrow": "ముందుకు సాగుతూ",
    "story.move.p2": "భవిష్యత్తు అంతా ఈరోజే రాయాల్సిన అవసరం లేదు. ప్రతి మధుర క్షణాన్ని సమయం వచ్చినప్పుడు ఇందులో చేర్చుకుంటూ వెళ్దాం.",
    "story.about.eyebrow": "మా ఇద్దరి గురించి కొంచెం",
    "story.teja.title": "కొత్త విషయాలను నిర్మించే సాఫ్ట్‌వేర్ ఇంజనీర్.",
    "story.next.eyebrow": "రాబోయే అధ్యాయాలు",
    "story.next.title": "తరువాతి మైలురాళ్లు?",
    "story.next.sub": "మరిన్ని మధుర క్షణాలు ముందున్నాయి. అవి జరిగినప్పుడు ఇక్కడ చేర్చుకుందాం.",
    "story.next.c1.num": "ఇప్పటికే మొదలైంది",
    "story.next.c1.t": "ఒకరినొకరు తెలుసుకోవడం",
    "story.next.c2.num": "కొనసాగుతుంది...",
    "story.next.c2.t": "ముందున్న మధుర క్షణాలు",
    "story.next.c2.p": "కొత్త జ్ఞాపకాలు, కుటుంబ వేడుకలు మరియు ఆనందకరమైన రోజులు.",
    "story.end.quote": "“ఇంకా ఎన్నో తెలుసుకోవాల్సిన ఒక అందమైన ఆరంభం.”",
    "story.end.btn": "మా కుటుంబాలను కలవండి",

    "fam.nalluri.eyebrow": "ఒంగోలు నుండి",
    "fam.nalluri.title": "నల్లూరి కుటుంబం",
    "fam.nalluri.sub": "వ్యవసాయం, ఆప్యాయత, సృజనాత్మకత మరియు కుటుంబ విలువలతో కూడిన ఇల్లు.",
    "fam.koteswararao.role": "తండ్రి",
    "fam.koteswararao.name": "కోటేశ్వరరావు నల్లూరి",
    "fam.koteswararao.p": "పొగాకు మరియు పప్పుధాన్యాల సాగులో అపార అనుభవం కలిగిన రైతు.",
    "fam.sarada.role": "తల్లి",
    "fam.sarada.name": "శారద నల్లూరి",
    "fam.sarada.p": "కుటుంబానికి మూలస్తంభం, టైలరింగ్ మరియు సృజనాత్మక పనులలో ఆసక్తి.",
    "fam.haripriya.role": "సోదరి",
    "fam.haripriya.name": "హరిప్రియ నల్లూరి",
    "fam.haripriya.p": "సాఫ్ట్‌వేర్ ఇంజనీర్, సాంకేతిక రంగంలో తనదైన అనుభవం కలిగి ఉన్నారు.",

    "things.eyebrow": "చిన్న విషయాలే కథను అందంగా మారుస్తాయి",
    "things.title": "కొన్ని ఇష్టమైన విషయాలు.",
    "things.lead": "ఒకరినొకరు తెలుసుకోవడం అంటే చిన్న చిన్న ఇష్టాలను తెలుసుకోవడమే — ముఖ్యంగా రుచికరమైన వాటిని!",
    "things.anim.title": "కలిసి వంట చేయడం & రుచులు పంచుకోవడం",
    "things.anim.sweet": "సుమ ఎంపిక",
    "things.anim.veggie": "తాజా వెజ్ రుచులు",
    "things.anim.sub": "ఇద్దరూ తమ ఇష్టమైన వంటకం చేసి, ఒకరికొకరు పంచుకుంటూ — ఒకే వంటగదిలో.",
    "things.c1.num": "ముందు ఆహారం",
    "things.c1.t": "ఆహారానికి ఎప్పుడూ సిద్ధం",
    "things.c1.p": "కొత్త చోటు ప్రయత్నించడం, దాగి ఉన్న రత్నాన్ని కనుగొనడం, ఏం ఆర్డర్ చేయాలో చర్చించడం — ఆహారం మాకు ఎన్నో విషయాలు ఇస్తుంది.",
    "things.c2.num": "తేజ సైడ్",
    "things.c2.t": "వెజ్ వంటకాలకు ఓ అవకాశం",
    "things.c2.p": "మంచి శాకాహార వంటకం మెనూలో దేనికైనా సమానంగా రుచిగా ఉంటుంది.",
    "things.c3.num": "ఇద్దరికీ నచ్చేది",
    "things.c3.t": "ఆహార ప్రియులు, ప్రయాణికులు",
    "things.c3.p": "వీధి భోజనం నుండి దూరపు దృశ్యాల వరకు — కొత్త ప్రదేశాలను కనుగొనడం మా ఇద్దరికీ ఇష్టం.",
    "things.split.eyebrow": "చిన్న పరీక్ష",
    "things.split.title": "ఒకే టేబుల్. రెండు మెనూలు. బోలెడు కబుర్లు.",
    "things.split.p": "రెండు వేర్వేరు వంటకాలు ఆర్డర్ చేసి, అన్నింటినీ కొంచెం కొంచెం పంచుకోవడంలోనే అసలు మజా ఉంది.",
    "things.menu.title": "మా ఊహాత్మక ఫుడ్ డేట్",
    "things.menu.s": "<strong>స్టార్టర్:</strong> ఏదైనా కొత్త రుచి",
    "things.menu.m": "<strong>మెయిన్ కోర్స్:</strong> రుచికరమైన వెజ్ వంటకం",
    "things.menu.d": "<strong>డెజర్ట్:</strong> ఇద్దరం కలిసి పంచుకునేది",
    "things.menu.sub": "చాలా బాగుంది కదూ?",

    "places.eyebrow": "ప్రయాణాల కలలు",
    "places.title": "ఎక్కడికైనా, ఏదో ఒకరోజు.",
    "places.lead": "ఒక చిన్న ట్రావెల్ విష్‌లిస్ట్ — అందమైన దారులు, స్థానిక రుచులు మరియు హడావిడి లేకుండా గడిపే సమయం.",
    "places.p1.t": "కేరళ",
    "places.p1.p": "బ్యాక్ వాటర్స్, కొండ ప్రాంతాలు, ప్రశాంతమైన ఉదయాలు మరియు పచ్చదనం.",
    "places.p2.t": "రాజస్థాన్",
    "places.p2.p": "కోటలు, పాత వీధులు, సూర్యాస్తమయాలు మరియు ప్రతి మూలలో ఒక కథ.",
    "places.p3.t": "గోవా",
    "places.p3.p": "సముద్రపు ఒడ్డున డ్రైవ్‌లు, కేఫ్‌లు మరియు ప్రశాంతమైన సమయం.",
    "places.p4.t": "హిమాచల్",
    "places.p4.p": "మంచు కొండలు, వెచ్చని బస మరియు బిజీ రోజుల నుండి విరామం.",
    "places.p5.t": "ఆంధ్ర & తెలంగాణ",
    "places.p5.p": "ఫుడ్ ట్రైల్స్, మనకు తెలిసిన ఊర్లు మరియు వీకెండ్ ప్రయాణాలు.",
    "places.p6.t": "కాశ్మీర్",
    "places.p6.p": "అందమైన ప్రకృతి దృశ్యాలు, ప్రశాంత క్షణాలు మరియు మర్చిపోలేని జ్ఞాపకాలు.",
    "places.end.eyebrow": "ముఖ్యమైన విషయం",
    "places.end.title": "కేవలం గమ్యం మాత్రమే కాదు.",
    "places.end.p": "దారిలో వినే పాటలు, స్నాక్ స్టాప్‌లు, సరదా ఫోటోలు మరియు ఇంటికి తెచ్చుకునే జ్ఞాపకాలే అసలైన ఆనందం.",

    "dreams.eyebrow": "ఒక చిన్న ఆలోచన",
    "dreams.title": "రుచితో కూడిన ఒక సైడ్-హస్ల్.",
    "dreams.lead": "రెండు ఆసక్తికరమైన మనసులు, వేర్వేరు బలాలు, ఒక సరదా ఆలోచన: ఆహారంపై ఉన్న ఇష్టాన్ని ఇతరులకు కూడా సహాయపడేలా మార్చడం.",
    "biz.board.title": "బిజినెస్ ప్లానింగ్ బోర్డ్ • ఫుడ్ వెంచర్",
    "biz.board.status": "ప్రణాళిక సిద్ధమవుతోంది...",
    "biz.s1.tag": "దశ 01",
    "biz.s1.t": "మెనూ ఎంపిక",
    "biz.s1.p": "స్వీట్ ట్రీట్స్ + వెజ్ బౌల్స్",
    "biz.s2.tag": "దశ 02",
    "biz.s2.t": "టెస్ట్ కిచెన్",
    "biz.s2.p": "చిన్న బ్యాచ్‌లలో రుచి పరీక్ష",
    "biz.s3.tag": "దశ 03",
    "biz.s3.t": "బ్రాండింగ్ & యాప్",
    "biz.s3.p": "ప్యాకేజింగ్ & ఆన్‌లైన్ ఆర్డర్లు",
    "biz.s4.tag": "దశ 04",
    "biz.s4.t": "లాంచ్ & ఫీడ్‌బ్యాక్",
    "biz.s4.p": "స్నేహితులు & కుటుంబంతో మొదలు",
    "dreams.c1.t": "చిన్న బ్యాచ్ ట్రీట్స్",
    "dreams.c1.p": "చిన్న బ్యాచ్‌లలో తయారయ్యే స్వీట్ జార్స్, చాక్లెట్ బైట్స్, డెజర్ట్ బాక్సులు.",
    "dreams.c2.t": "తాజా వెజ్ వంటకాలు",
    "dreams.c2.p": "రుచికరమైన వెజిటేరియన్ బౌల్స్, స్నాక్స్ మరియు ఆరోగ్యకరమైన భోజనం.",
    "dreams.c3.t": "సహాయపడే ఆహారం",
    "dreams.c3.p": "కొంచెం దయ అవసరమైన వారితో పంచుకునే భోజనాలు, ట్రీట్స్: ఫుడ్ డ్రైవ్, కమ్యూనిటీ లంచ్, గిఫ్ట్ బాక్స్.",
    "dreams.split.eyebrow": "మంచి టీమ్ కదూ?",
    "dreams.split.title": "వేర్వేరు నైపుణ్యాలు. ఒకే ఆలోచన.",
    "dreams.split.p": "ఏదైనా నిర్మించే టెక్ ఆలోచనా విధానం, ఆహారంపై ఉమ్మడి ఆసక్తి, ఇతరులకు సహాయం చేయాలనే నిజమైన కోరిక. ఒక చిన్న ఆలోచనను కలిసి పరీక్షించడం సరదాగా ఉండవచ్చు — ఒత్తిడి లేదు, ప్రయోగమే.",
    "dreams.panel.t": "చిన్నగా మొదలుపెడదాం",
    "dreams.panel.1": "1. ఒక స్వీట్ మరియు ఒక హాట్ వంటకం ఎంచుకోవడం.",
    "dreams.panel.2": "2. చిన్న బ్యాచ్ తయారు చేయడం.",
    "dreams.panel.3": "3. స్నేహితులకు రుచి చూపించి అభిప్రాయాలు తీసుకోవడం.",
    "dreams.panel.4": "4. నచ్చిన వాటిని మరింత మెరుగుపరచడం.",

    "note.eyebrow": "మీ ఆలోచనల కోసం ఒక చిన్న చోటు",
    "note.title": "ఇక మీ వంతు, సుమ.",
    "note.lead": "సరదాగా కొన్ని ప్రశ్నలు. సరైన సమాధానాలు అంటూ ఏమీ లేవు — ఒకరినొకరు మరింత తెలుసుకోవడానికి ఒక చిన్న అవకాశం మాత్రమే.",
    "form.q1": "మనం కలిసి వెళ్లడానికి భారతదేశంలో ఒక ప్రదేశాన్ని ఎంచుకోమంటే, ఎక్కడికి వెళ్దాం?",
    "form.q1.ph": "మీ మనసులో ఉన్న ప్రదేశం…",
    "form.q2": "మీకు నచ్చే ప్రయాణ శైలి?",
    "form.q3": "పర్ఫెక్ట్ ఫుడ్ ఔటింగ్?",
    "form.q4": "మనం కలిసి చేయడానికి మీకు ఇష్టమైన ఒక పని?",
    "form.q4.ph": "ఏదైనా సరే…",
    "form.q5": "ఏ ఫుడ్-బిజినెస్ ఆలోచన మీకు బాగా నచ్చింది?",
    "form.q5.ph": "ది స్వీట్ ఎడిట్, ది వెజ్జీ టేబుల్, ఫుడ్ దట్ హెల్ప్స్… లేదా మీ సొంత ఆలోచన!",
    "form.q6": "మీ బకెట్-లిస్ట్‌లో ఉన్న ఒక అనుభవం?",
    "form.q6.ph": "చిన్నది లేదా పెద్దది…",
    "form.q7": "ఇంకేమైనా చెప్పాలనుకుంటున్నారా?",
    "form.q7.ph": "ఒక సలహా, ఒక ప్రశ్న, లేదా ఏదైనా ఆలోచన…",
    "form.submit": "నా సమాధానాలు పంపండి ♡",
    "note.end.quote": "“ముందున్న అందమైన అధ్యాయాలకు స్వాగతం.”"
  }
};

function captureEnglish() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    if (!el.dataset.enPh) el.dataset.enPh = el.getAttribute('placeholder');
  });
}

function applyLanguage(lang) {
  captureEnglish();
  document.documentElement.lang = lang;
  localStorage.setItem('siteLang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (lang === 'te' && translations.te[key]) {
      el.innerHTML = translations.te[key];
    } else if (el.dataset.en) {
      el.innerHTML = el.dataset.en;
    }
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (lang === 'te' && translations.te[key]) {
      el.setAttribute('placeholder', translations.te[key]);
    } else if (el.dataset.enPh) {
      el.setAttribute('placeholder', el.dataset.enPh);
    }
  });

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

const langBtn = document.querySelector('#langToggle');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    const nextLang = (localStorage.getItem('siteLang') || 'en') === 'en' ? 'te' : 'en';
    applyLanguage(nextLang);
  });
}

const savedLang = localStorage.getItem('siteLang') || 'en';
applyLanguage(savedLang);

const form = document.querySelector('#funForm');
if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = document.querySelector('#formStatus');
    const button = form.querySelector('button[type="submit"]');
    const isTe = (localStorage.getItem('siteLang') || 'en') === 'te';
    status.textContent = isTe ? 'మీ సమాధానాలు పంపుతున్నాము…' : 'Sending your answers…';
    button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        status.textContent = isTe
          ? 'మీ సమాధానాలు అందాయి. ధన్యవాదాలు ♡'
          : 'Your answers have been sent. Thank you for sharing a little piece of your day ♡';
        form.reset();
      } else {
        status.textContent = isTe
          ? 'పంపడంలో చిన్న సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి.'
          : 'That didn’t go through just yet. Please try once more.';
      }
    } catch (error) {
      status.textContent = isTe
        ? 'ఇంటర్నెట్ సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి.'
        : 'A connection issue came up. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}
