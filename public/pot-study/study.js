(() => {
'use strict';
const $=id=>document.getElementById(id);
const {lab,light,releases,stories,metrics,regions,six}=JSON.parse($('records').textContent);
const files=JSON.parse($('images').textContent);
$('records').remove();$('images').remove();
const names={Fast:'FLUX 3.1 Fast',Quality:'FLUX 3.1 Quality',G21:'Nano Banana 2.1',Original:'Original'};
const rooms={mist:'Mist',navy:'Dark Navy',pearl:'Pearl',cocoa:'Cocoa',sage:'Sage',rose:'Rose',truffle:'Soft Cocoa'};
const icon=key=>'<svg aria-hidden="true"><use href="#'+key+'"/></svg>';
const count=i=>String(i).padStart(2,'0');
const mod=(i,n)=>(i+n)%n;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const escapeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stamp=(image,key,alt)=>{if(!files[key])throw Error('Missing image '+key);image.src=files[key];if(alt)image.alt=alt};

document.querySelectorAll('svg').forEach(el=>el.setAttribute('aria-hidden','true'));
function node(tag,cls='',text=''){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function options(id,labels,select,start=0){
 const host=$(id);
 const buttons=labels.map((name,i)=>{
  const btn=node('button','',name);
  btn.onclick=()=>{set(i);select(i)};
  host.append(btn);return btn
 });
 function set(current){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)))}
 set(start);return set
}
function arrows(id,subject,click){
 [-1,1].forEach(n=>{
  const b=node('button');b.innerHTML=icon('arrow');b.setAttribute('aria-label',(n<0?'Previous ':'Next ')+subject);
  b.onclick=()=>click(n);$(id).append(b)
 })
}
function choices(id,arr,title,select){
 arr.forEach((r,i)=>$(id).add(new Option(title(r,i),i)));
 $(id).onchange=()=>select(Number($(id).value))
}
function picture(key,label,info='',pick){
 const b=node('button','shot'+(pick?' pick':'')),img=node('img');
 b.setAttribute('aria-label',(pick?'Pick ':'Enlarge ')+label);
 img.loading='lazy';img.decoding='async';stamp(img,key,label);b.append(img);
 if(!pick)b.insertAdjacentHTML('beforeend',icon('expand'));
 b.onclick=pick||(()=>{stamp($('viewImage'),key,label);$('viewTitle').textContent=label;$('viewNote').textContent=info;$('viewer').showModal()});
 return b
}
function fig(key,label,detail='',info='',pick){
 const f=node('figure'),caption=node('figcaption','',label);
 if(detail)caption.append(node('small','',detail));
 f.append(picture(key,label,info||detail,pick),caption);return f
}
$('close').onclick=()=>$('viewer').close();
$('viewer').onclick=e=>{if(e.target===$('viewer')&&(e.clientX<$('viewer').getBoundingClientRect().left||e.clientX>$('viewer').getBoundingClientRect().right||e.clientY<$('viewer').getBoundingClientRect().top||e.clientY>$('viewer').getBoundingClientRect().bottom))$('viewer').close()};
$('menuLinks').innerHTML=document.querySelector('nav').innerHTML;
$('menuLinks').insertAdjacentHTML('beforeend','<a href="/persopot">Back to PersoPot</a>');
function menu(open){$('menuLinks').hidden=!open;$('menu').setAttribute('aria-expanded',String(open))}
$('menu').onclick=()=>menu($('menuLinks').hidden);
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('menuLinks').hidden){menu(false);$('menu').focus()}});
function scrollRead(){$('read').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'}
window.addEventListener('scroll',scrollRead,{passive:true});window.addEventListener('resize',scrollRead);window.addEventListener('load',scrollRead);
const slideData=[
 ['blinds','cocoa','Cocoa studio','Sunlight through the blinds','White shirt with stripes of sunlight','Soft studio light on the same shirt'],
 ['polooriginal','polofast-vto','Navy polo','A shadow across one cheek','Darkened image of a tank top and denim shorts','Navy polo after lighting and try-on'],
 ['seated','chair','Soft Cocoa','Seated beside a window','Seated in a café by a bright window','Seated in soft studio light']
];
let slide=0;
function split(){
 const percent=Number($('split').value);
 $('wipe').style.setProperty('--at',percent+'%');
 $('split').setAttribute('aria-valuetext',percent+'% original, '+(100-percent)+'% '+slideData[slide][2]);
 document.querySelector('.tag.l').style.visibility=percent<25?'hidden':'visible';
 $('rightTag').style.visibility=percent>66?'hidden':'visible'
}
$('split').oninput=split;
arrows('heroArr','comparison',dir=>{
 slide=mod(slide+dir,slideData.length);
 const [a,b,label,title,alt1,alt2]=slideData[slide];
 stamp(document.querySelector('.before'),a,alt1);stamp(document.querySelector('.after'),b,alt2);
 $('heroNo').textContent=count(slide+1)+' / 03';$('heroCap').textContent=title;
 $('rightTag').textContent=label;$('split').value=50;split();
});
split();
let li=16,liView=0;
choices('liCases',light,r=>r.id+'  /  '+r.title,i=>{li=i;paintLight()});
arrows('liArr','lighting test',n=>{li=mod(li+n,light.length);paintLight()});
const chooseLightView=options('liViews',['Face','Full photo'],i=>{liView=i;paintLight()});
const tiles=light.map((r,i)=>{
 const b=node('button'),img=node('img');img.loading='lazy';stamp(img,r.photos[0].face);
 b.setAttribute('aria-label','Test '+r.id+' · '+r.title);img.alt='';
 b.append(img);b.onclick=()=>{li=i;liView=(r.id==='16'?1:0);paintLight();if($('lightReader').getBoundingClientRect().top<40)$('lightReader').scrollIntoView({block:'start'})};$('strip').append(b);return b
});
function paintLight(){
 const r=light[li];$('liCases').value=li;
 $('liGrid').className='grid'+(liView?' full':'')+(r.photos.length<3?' two':'')+(liView&&r.id==='17'?' landscape':'');
 $('liGrid').replaceChildren(...r.photos.map((pic,i)=>{
  const f=fig(pic[liView?'full':'face'],['Test input','Fast edit','Reference'][i],'',r.title+' · '+r.condition);
  const v=node('span','value',r.numbers[i].toFixed(2));v.setAttribute('aria-label','Brightness '+r.numbers[i].toFixed(2));f.lastChild.append(v);return f
 }));
 $('liGrade').textContent=r.grade;$('liGrade').dataset.grade=r.grade[0];$('liNote').textContent=r.note;
 tiles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===li)));chooseLightView(liView)
}
paintLight();
let scene=0,zoom=0,blind=false,choice='',order=[],promptMode=1;
const keys=['Fast','Quality','G21'];
function shuffle(){
 let s=keys.slice();
 for(let i=s.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s[i],s[j]]=[s[j],s[i]]}
 return s
}
const setLab=options('labViews',['Full','Face','Eyes'],i=>{zoom=i;showLab()});
const setPrompt=options('promptTabs',['Earlier FLUX','FLUX retest','Gemini'],i=>{promptMode=i;drawPrompt() },1);
function changeScene(i){
 scene=mod(i,lab.length);order=blind?shuffle():keys;choice='';promptMode=1;showLab()
}
choices('labCases',lab,(r,i)=>count(i+1)+'  /  '+r.title,changeScene);
arrows('labArr','studio test',inc=>changeScene(scene+inc));
$('blind').onclick=()=>{
 if(blind){blind=false;showLab();return}
 blind=true;choice='';order=shuffle();$('prompt').open=false;showLab()
};
function showLab(){
 const r=lab[scene],mode=['full','face','eyes'][zoom];
 $('labCases').value=scene;setLab(zoom);
 $('blind').textContent=blind?'Reveal names':'Hide names';$('blind').setAttribute('aria-pressed',String(blind));
 $('outputs').className='grid '+mode;
 const previous=document.activeElement;
 $('outputs').replaceChildren(...['Original',...order].map((key,i)=>{
  const m=r.views[key],label=(i&&blind)?'Edit '+String.fromCharCode(64+i):names[key];
  const info=i?(blind?'Pick this edit':(m.ms/1000).toFixed(2)+' s  ·  '+m.grade):rooms[r.scene]+' studio test';
  const fn=i&&blind?()=>{blind=false;choice=key;showLab();$('outputs').children[i].firstChild.focus({preventScroll:true})}:null;
  const card=fig(m[mode],label,info,i?m.note:r.title,fn);
  if(mode==='full')card.firstChild.style.aspectRatio=r.views.Original.width+'/'+r.views.Original.height;
  if(key===choice){card.lastChild.className='named';card.lastChild.prepend('✓ ')}
  return card
 }));
 if(previous&&previous.closest('#outputs'))$('outputs').querySelector('button').focus({preventScroll:true});
 $('finding').textContent=blind?'Which edit would you keep?':r.top.length===2?'A tie on the eyes':!r.top.length?'Too dark to judge':('My pick · '+names[r.top[0]]);
 $('observation').textContent=blind?'Choose one of the three shuffled edits to reveal the models. Check the eyes first, then the fabric and shadows.':(choice?'You picked '+names[choice]+'. ':'')+r.note;
 $('labKey').hidden=blind;$('prompt').hidden=blind;$('score').hidden=blind;
 if(!blind)drawPrompt();
}
function drawPrompt(){
 const r=lab[scene],f=r.views.Fast;setPrompt(promptMode);
 const pair=$('controlImages');
 const orig=fig(r.views.Original.full,'Source');
 if(!r.mask&&promptMode===1){
  const [t,l,b,right]=r.box,box=node('span','box');
  box.style.cssText='top:'+t*100+'%;left:'+l*100+'%;height:'+(b-t)*100+'%;width:'+(right-l)*100+'%';
  orig.firstChild.style.aspectRatio=f.width+'/'+f.height;orig.firstChild.append(box);
  orig.lastChild.textContent='Head position';
 }
 const compare=promptMode===0?fig(r.first,'Earlier Fast edit'):promptMode===2?fig(r.views.G21.full,'Nano Banana 2.1'):r.mask?fig(r.map,'Person mask'):fig(f.full,'Fast retest');
 pair.replaceChildren(orig,compare);
 $('controlNote').textContent=promptMode===0?'The first run used a general lighting instruction. Several settings changed together in the retest.':promptMode===2?'Gemini received the same portrait and studio with written guidance.':r.mask?'In this experiment black protected the whole person. The later app narrowed protection to the eye area when light was even.':'The yellow box shows the actual coordinates. I gave the source and target the same box to guide the head’s position and size.';
 $('technique').textContent=['Original FLUX request','Both FLUX modes · '+(r.mask?'person mask':'head box'),'Google Nano Banana 2.1 · text instructions'][promptMode];
 $('promptText').textContent=[r.earlier,f.prompt,r.views.G21.prompt][promptMode];
}
changeScene(0);
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{
 zoom=2;changeScene(lab.findIndex(r=>r.id===b.dataset.case));
 document.querySelector('.labTools').scrollIntoView({block:'start'})
});
$('csv').onclick=()=>{
 const url=URL.createObjectURL(new Blob([metrics],{type:'text/csv;charset=utf-8'}));
 const a=node('a');a.href=url;a.download='PersoPot-42-studio-edits.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),8000)
};
const rounds=[
 {key:'polo',label:'Side shadow',before:['A shadow crosses one cheek and arm.','The edit lifts the shadow and changes eye colour.','The original eye detail stays in place as the shadow lifts.'],
 after:['A small button appears on a buttonless collar.','The shoes and legs are evenly lit. The collar stays open.','The neck stays open. Some shadow remains in the hair.'],
 note:'I preferred the even light on the outfit in the full edit, but the eye colour shifted. I kept lighting optional and left the garment model alone.'},
 {key:'polo17',label:'Distant face',before:['The face in photo 17 is only 88 pixels wide.','The corners of her mouth lift before the polo goes on.','The light lifts while the mouth stays neutral.'],
 after:['The face and hands are still in shade.','The slight smile is still there.','Her mouth looks closer to the reference, with some grain.'],
 note:'The smile survived the try-on. I’d ask for a closer photo here. A brighter face can still be too small to judge.'},
 {key:'poloW',label:'Window glare',before:['The glasses are mostly in shadow.','The skin and the room both brighten.','Glare remains across the lenses.'],
 after:['The beard and cheeks lose contrast.','The eyes are clear. The skin looks warmer and smoother.','The brow brightens. A veil of glare remains.'],
 note:'Fast gave the clearest view of the eyes. I had no well-lit reference to check that new detail, so I couldn’t tell if the eyes were right.'}
];
let poloIndex=0,afterPolo=true,facePolo=false;
function setPolo(i){poloIndex=mod(i,3);showPolo()}
function showPolo(){
 const r=rounds[poloIndex];$('poloScene').value=poloIndex;
 const [x,y,w,h]=regions[r.key];$('tops').className='grid'+(facePolo?' faces':r.key==='polo17'?' wide':'');
 $('tops').replaceChildren(...['original','fast','transfer'].map((k,j)=>{
  const f=fig(r.key+k+(afterPolo?'-vto':''),['No correction','Full Fast edit','Light transfer'][j],r[afterPolo?'after':'before'][j]);
  if(facePolo){
   f.querySelector('img').style.cssText='position:absolute;max-width:none;width:'+(100/w)+'%;height:'+(100/h)+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%;object-fit:fill';
  }else f.firstChild.style.aspectRatio=w/h;
  return f
 }));
 $('take').textContent=r.note;$('poloFace').textContent=facePolo?'Full photo':'See faces';$('poloFace').setAttribute('aria-pressed',String(facePolo))
}
choices('poloScene',rounds,(r,i)=>count(i+1)+'  /  '+r.label,setPolo);
arrows('poloArr','garment test',n=>setPolo(poloIndex+n));
$('poloFace').onclick=()=>{facePolo=!facePolo;showPolo()};
options('poloTabs',['Before try-on','After try-on'],i=>{afterPolo=!!i;showPolo()},1);showPolo();
const cues=[
 ['mirror','face_mirror_02','Hold your phone just beside your face.'],
 ['hands','center_01','Move a little toward the middle.'],
 ['feet','feet_01','Let’s get both feet in the picture.']
];
const audio=$('voice');
function soundStatus(){
 $('hear').firstChild.innerHTML=icon(audio.paused?'play':'pause');
 $('hear').querySelector('b').textContent=audio.paused?'Hear a camera cue':'Pause cue'
}
function camera(i){
 audio.pause();const [key,file,label]=cues[i];
 stamp($('cameraPic'),key,['Mirror camera setup','Hands-free camera setup','Step back guidance'][i]);audio.src=files[file];
 $('phrase').textContent='“'+label+'”';soundStatus()
}
audio.onpause=audio.onplay=soundStatus;
$('hear').onclick=async()=>{if(audio.paused){try{await audio.play()}catch{$('hear').querySelector('b').textContent='Audio unavailable'}}else audio.pause()};
options('camTabs',['Mirror','Hands-free','Framing'],camera);camera(0);
const studios=[
 ['even','Original','The same source photo went into both studio previews.'],
 ['pearl','Pearl','Look at the blue tee and the soft shadows under the shoes.'],
 ['navy','Dark Navy','The darker backdrop changes how the same blue reads.'],
 ['held','Sage · withheld','A different test photo. The appearance check withheld this result.'],
 ['knit','Sage source','The original from the withheld Sage test.']
];
const stSet=options('studioTabs',['Original','Pearl','Navy','Withheld'],i=>studio(i),1);
function studio(i){
 stSet(Math.min(i,3));const [key,l,note]=studios[i];
 $('studioResult').replaceChildren(picture(key,l,note));
 const line=$('studioInfo');line.textContent=note;
 if(i>=3){const b=node('button','inline',i===3?'See its source':'See the edit');b.onclick=()=>studio(i===3?4:3);line.append(' ',b)}
}
$('rejected').onclick=()=>{studio(3);$('studioResult').scrollIntoView({block:'center'})};studio(1);
function story(i){
 const s=stories[i];const words=$('storyWords');
 words.replaceChildren(node('div','tiny',s.numbers),node('h3','',s.title),node('p','',s.problem),node('p','',s.change));
 $('screens').replaceChildren(...s.pics.map(([k,d])=>fig(k,d)));
}
options('sections',stories.map(s=>s.label),i=>{story(i);const b=$('sections').children[i];$('sections').scrollTo({left:b.offsetLeft-$('sections').offsetLeft-20,behavior:reduce.matches?'instant':'smooth'})});story(0);
const filters=['All','Photos','Outfits','Social','Navigation'];
function log(idx){
 const items=releases.filter(([n,k])=>!idx||k===filters[idx]);
 $('count').textContent=items.length+' of 20 builds';
 $('log').replaceChildren(...items.map(([n,topic,title,body])=>{
  const el=node('details'),s=node('summary');s.innerHTML='<span class="buildNo">'+n+'</span><span class="title">'+escapeText(title)+'</span><span class="tiny">'+topic+'</span>'+icon('plus');
  el.append(s,node('p','',body));return el
 }))
}
options('filters',filters,log);log(0);scrollRead();

let earlyModel=0,earlyFull=false;
const earlyReads=[
 'The first edit shifted the corners of her mouth. With the mask, every pixel inside the oval matched the source.',
 'The unmasked edit changed the mouth slightly. The masked version kept every pixel in the oval intact.',
 'Of the six unmasked results, this smile looked closest to me. The masked edit looked similar too, yet most of the pixels inside the oval changed.',
 'I noticed the light shifting across her face. I only tested this setup without a mask.',
 'Look at the floor. The model introduced wood when I asked for a matte finish. I only ran this version without a mask.',
 'Look at the corners of her mouth, then switch to the full photo to check the shadows under her shoes. I only tested Klein without a mask.'
];
function paintSix(){
 const r=six.variants[earlyModel],views=[['Original',six.original],['No mask',r.plain]];
 if(r.protected)views.push(['With mask',r.protected]);
 $('sixGrid').className='grid'+(earlyFull?' uncropped':'')+(r.protected?'':' pair');
 $('sixGrid').replaceChildren(...views.map(([label,v])=>{
   const note=v.total?[v.changed.toLocaleString('en-US'),'of',v.total.toLocaleString('en-US'),'pixels changed'].join(' '):'';
   return fig(v.image,label,note,r.name+' · '+label+' · '+v.width+' × '+v.height+(v.seconds?' · '+v.seconds.toFixed(2)+' s':''))
 }));
 $('sixReview').textContent=earlyReads[earlyModel];
 $('sixText').replaceChildren(...views.slice(1).flatMap(([label,v])=>[
   node('strong','tiny',label+' · '+v.width+' × '+v.height+' · '+v.seconds.toFixed(2)+' s'),
   node('blockquote','',v.prompt)
 ]));
}
choices('sixModels',six.variants,r=>r.name,i=>{earlyModel=i;paintSix()});
options('sixTabs',['Face','Full photo'],i=>{earlyFull=Boolean(i);paintSix()});
$('maskFile').onclick=()=>picture(six.mask.image,'The face mask','Black marks the area to preserve. White marks the area open to editing.').click();
$('six').ontoggle=()=>{if($('six').open)paintSix()};

})();
