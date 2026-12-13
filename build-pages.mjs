// Static titles and previews are available even to crawlers that never run JS.
import fs from 'node:fs';
const base='https://zhengyimo882-glitch.github.io/superink-portfolio/';
const template=fs.readFileSync('site/projects.html','utf8');
const pages=[
  ['index.html','','Yimo Zheng — Gameplay & Technical Designer',"Explore Yimo Zheng’s playable game prototypes, gameplay videos and technical design case studies.",'portfolio-preview.jpg','Yimo Zheng — Gameplay and Technical Design'],
  ['superink.html','superink','SuperInk — Yimo Zheng','A solo Unity prototype exploring drawing recognition, player feedback and the choices behind the design.','superink-cover.png','SuperInk gameplay'],
  ['one-more-relic.html','relic','One More Relic — Yimo Zheng','Play a tomb exploration game in your browser and explore the six encounter states, lighting and inventory decisions behind it.','relic/gameplay-tomb-before-candle.png','One More Relic tomb exploration']
];
for(const [file,game,title,description,img,alt] of pages){
  const url=base+(game?file:'');
  const image=base+'assets/'+img;
  let html=game?template.replace('<html lang="en">','<html lang="en" data-project="'+game+'">'):fs.readFileSync('site/index.html','utf8');
  html=html.replace(/<!-- share:start -->[\s\S]*?<!-- share:end -->\n/,'')
    .replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
    .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+description+'">');
  const fields={'og:type':'website','og:site_name':'Yimo Zheng','og:title':title,'og:description':description,'og:url':url,'og:image':image,'og:image:width':game?1280:1200,'og:image:height':game?720:630,'og:image:alt':alt,'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image,'twitter:image:alt':alt};
  const tags=Object.entries(fields).map(([k,v])=>'<meta '+(k.startsWith('og:')?'property':'name')+'="'+k+'" content="'+v+'">');
  const head=['<!-- share:start -->','<link rel="canonical" href="'+url+'">',...tags,'<!-- share:end -->','</head>'].join('\n');
  fs.writeFileSync('site/'+file,html.replace('</head>',head).replace(/[ \t]+$/gm,''));
}
