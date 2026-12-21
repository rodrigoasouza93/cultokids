const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const PPTX = require('pptxgenjs');
process.env.NODE_PATH = [path.join(__dirname,'node_modules'), process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
require('node:module').Module._initPaths();
const {applyTheme} = require('../../.agents/skills/pptx/scripts/apply_theme.js');

const slug = path.basename(__dirname);
const assets = path.resolve(__dirname,'../../assets/gerados',slug);
const source = fs.readFileSync(path.join(__dirname,'roteiro.md'),'utf8');
const plan = source.split('\n').filter(line => /^\| \d+ \|/.test(line)).map(line => line.split('|').map(s=>s.trim()));
const notes = source.split('## Fontes')[0].split(/^### /m).map(s=>s.trim().replaceAll('**',''));
const theme = {name:'Noite em Belém',headFontFace:'Comfortaa',bodyFontFace:'Comfortaa',colors:{
  dk1:'102B43',dk2:'113B67',lt1:'FFFFFF',lt2:'FFF1BC',accent1:'0078D7',accent2:'00549E',
  accent3:'113B67',accent4:'FFC64A',accent5:'C75B38',accent6:'42775C',hlink:'0078D7',folHlink:'00549E'}};
const p = new PPTX();
p.layout='LAYOUT_WIDE';
p.author='Culto Kids';
p.title='O nascimento de Jesus';
p.subject='Lucas 2:1–18';
p.theme=theme;
const C=p.SchemeColor, W=40/3, H=7.5;
const steps=['Nazaré','Belém','Manjedoura'];
const base={bold:true,color:C.background1,margin:0,paraSpaceAfter:0,lang:'pt-BR',valign:'middle',align:'left'};
function shape(s,type,name,x,y,w,h,color){
  s.addShape(type,{x,y,w,h,objectName:name,line:{transparency:100},fill:{color}});
}
function label(s,t,x,y,w,h,fontSize=24,align='left'){
  s.addText(t,{...base,isTextBox:true,x,y,w,h,fontSize,align,objectName:t});
}
function route(s,step){
  const active=steps.indexOf(step);
  if(active<0)return;
  shape(s,'rect','Percurso',.57,.68,.96,.035,'9DCAF4');
  steps.forEach((t,j)=>{
    const d=j===active?.3:.15;
    shape(s,'ellipse',t,.57+j*.48-d/2,.7-d/2,d,d,j===active?C.accent4:C.background1);
  });
  label(s,step,1.93,.37,3.4,.66);
}
async function picture(s,n,x,y,w,h){
  const key=plan[n-1][4];
  const file=key+'.png';
  const art=sharp(path.join(assets,file));
  if(plan[n-1][6]==='filho')art.extract({left:328,top:97,width:294,height:294});
  // 03-manjedoura tem uma margem creme de ~126 px à esquerda: recorte quadrado sem a margem.
  else if(key==='03-manjedoura')art.extract({left:140,top:0,width:1114,height:1114});
  const data='image/jpeg;base64,'+(await art.jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer()).toString('base64');
  s.addImage({data,x,y,w,h,objectName:key,altText:notes[n].split(' ·')[0]});
}
async function build(){
  const byKey=new Map(plan.map((row,i)=>[row[6],i+1]));
  if(!plan.length || byKey.size!==plan.length || notes.length!==plan.length+1 ||
     plan.some((row,i)=>!row[6] || +row[1]!==i+1 || !notes[i+1].startsWith(row[1]+' ·')))
    throw Error('Conferir chaves, numeração e notas do roteiro');
  for(const [i,row] of plan.entries()){
    const n=i+1, key=row[6], [title,...other]=row[2].split(' / ');
    const s=p.addSlide();
    s.background={color:C.accent1};
    if(key==='estrofe'||key==='coro'){
      shape(s,'rect','Faixa de canto',0,.25,W,7,C.accent3);
      label(s,title,.5,.45,9.45,1.35,32);
      await picture(s,n,W-3.2,.25,3.2,1.8);
      other.forEach((line,j)=>label(s,line,.45,2.3+j*1.14,W-.9,.95,34,'center'));
    }else if(key==='menino'||key==='nomes'){
      shape(s,'rect','Faixa de leitura',0,.25,W,7,C.accent3);
      await picture(s,n,W-5,1.25,5,5);
      label(s,title,.39,.64,7,.85,30);
      const verse=key==='nomes'
        ? other[0].replace('chamado ','chamado\n').replaceAll(', ',',\n')
        : other[0].replaceAll(', ',',\n').replace('está sobre os','está\nsobre os');
      label(s,verse,.39,1.65,7.7,4.2,32);
      label(s,other[1],.39,6,7,.8,26);
    }else if(key==='revisao'){
      shape(s,'rect','Revisão',0,.25,W,7,C.accent3);
      label(s,title,0,.46,W,1.12,42,'center');
      for(const [j,k] of ['anuncio','nascimento','emanuel','noticia'].entries()){
        const x=.35+j*3.2;
        await picture(s,byKey.get(k),x,1.97,3.03,3.03);
        shape(s,'rect','Cartão '+(j+1),x,5,3.03,1.38,C.accent2);
        label(s,other[j],x,5,3.03,1.38,26,'center');
      }
    }else if(key==='oracao'){
      await picture(s,n,0,0,W,H);
      label(s,title,.5,.42,5.5,3.5,33);
    }else{
      await picture(s,n,W-7,.25,7,7);
      shape(s,'rect','Faixa de leitura',0,.25,W-7,7,C.accent3);
      route(s,row[3]);
      const guide=other.find(v=>v.includes('→'));
      const ref=other.find(v=>/^(Adaptado|Trecho)/.test(v));
      const top=steps.includes(row[3])?1.15:.55;
      const end=({capa:4.1,noticia:3,aplicacao:2})[key]||(guide?4.35:ref?5.8:6.9);
      if(key==='nascimento'){
        label(s,'Jesus nasceu!',.39,1.18,5.6,.92,45);
        label(s,title.slice(14).trim(),.39,2.13,5.6,2.23,31);
      }else label(s,title,.39,top,5.6,end-top,({capa:46,noticia:30,magos:31,aplicacao:44})[key]||33);
      if(key==='capa')label(s,other[0],.39,4.32,5.6,1.55,32);
      if(key==='aplicacao'){
        label(s,other[0],.39,2,5.6,2.55,34);
        label(s,other[1].replace('ou contar','\nou contar'),.39,4.85,5.6,1.68,25);
      }
      if(key==='noticia')label(s,other[0],.39,3,5.6,1.4,34);
      if(guide){
        const [q,answer]=guide.split(' → ');
        shape(s,'rect','Pergunta e resposta',0,4.55,W-7,1.54,C.accent2);
        label(s,q,.39,4.64,5.6,.6);
        label(s,'→ '+answer,.39,5.23,5.6,.72,28);
      }
      if(ref)label(s,ref,.39,6.15,5.83,.95);
    }
    s.addNotes(notes[n]);
  }
  const fileName=path.join(__dirname,'culto-kids-'+slug+'.pptx');
  await p.writeFile({fileName});
  await applyTheme(fileName,theme);
}
build().catch(e=>{console.error(e);process.exitCode=1});
