const fs=require('node:fs'), path=require('node:path'), sharp=require('sharp'), PPTX=require('pptxgenjs');
process.env.NODE_PATH=[path.join(__dirname,'node_modules'),process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
require('node:module').Module._initPaths();
const {applyTheme}=require('../../.agents/skills/pptx/scripts/apply_theme.js');
const root=path.resolve(__dirname,'../..'), assets=path.join(root,'assets/gerados',path.basename(__dirname));
const theme={name:'Jardim do Éden',headFontFace:'Arial',bodyFontFace:'Arial',colors:{
 dk1:'102B43',dk2:'093F54',lt1:'FFFFFF',lt2:'FFF1BC',accent1:'0078D7',accent2:'005C65',accent3:'113B67',accent4:'FFC64A',accent5:'F07358',accent6:'94DCA0',hlink:'0078D7',folHlink:'005C65'}};
const p=new PPTX(); p.layout='LAYOUT_WIDE'; p.author='Culto Kids';p.title='A árvore do conhecimento do bem e do mal';p.theme=theme;
const C=p.SchemeColor,W=40/3;
const notes=fs.readFileSync(path.join(__dirname,'roteiro.md'),'utf8').split('## Apoio')[0].split(/^### /m).map(s=>s.trim().replaceAll('**',''));
const alt=["Árvore junto ao rio no Éden","Serpente entre as folhas","Mão se aproxima do fruto","Adão e Eva se escondem","Adão e Eva com as roupas que Deus fez","Dani olha para o risco azul","Dani devolve a canetinha","Dani em oração","Adão e Eva admiram o jardim","Eva ouve a serpente","Adão e Eva deixam o jardim","Bíblia aberta"];
const scenes=[];
function pic(s,i,x,y,w,rounding=false){
 s.addImage({data:scenes[i],x,y,w,h:w,rounding,altText:alt[i],objectName:alt[i]})
}
function text(s,t,x,y,w,h,fontSize,align='left',color=C.background1){
 s.addText(t,{x,y,w,h,fontSize,align,color,margin:0,paraSpaceAfter:0,bold:true,lang:'pt-BR',isTextBox:true,objectName:t.replaceAll('\n',' ')})
}
let sectionTitle;
function section(title){sectionTitle=title;p.addSection({title})}
function page(masterName,n){
 const s=p.addSlide({masterName,sectionTitle});s.addNotes(notes[n]);return s
}
function spread(n,i,left,title,ref,size=42){
 if(title.replaceAll('\n',' ')!==notes[n].split('\n')[0].replace(/^\d+\. /,'')) throw Error('Revisar título '+n);
 const x=left?8.0:0.5,s=page(left?'Cena à esquerda':'Cena à direita',n);
 pic(s,i,left?0:W-7.5,0,7.5);
 text(s,title,x,0.84,4.95,ref?4.6:5.82,size);
 if(ref)text(s,ref,x,5.6,4.95,1.14,24,'left',C.background2);
}
async function build(){
 for(const name of ['jardim','cuidado','caminho']){
 const file=path.join(assets,name+'.png'),{width,height}=await sharp(file).metadata();
 const half=Math.floor(Math.min(width,height)/2);
 for(let i=0;i<4;i++){
 const crop=await sharp(file).extract({left:i%2*half+3,top:Math.floor(i/2)*half+3,width:half-6,height:half-6}).png().toBuffer();
 scenes.push('image/png;base64,'+crop.toString('base64'))
 }}
 for(const [title,color] of [['Cena à direita',C.accent3],['Cena à esquerda',C.accent2],['Roda',C.accent1]])p.defineSlideMaster({title,background:{color}});
 section('No jardim');
 spread(1,0,false,'A árvore do\nconhecimento\ndo bem e\ndo mal','Gênesis 2 e 3',35);

 spread(2,8,true,'Adão e Eva\nviviam no\njardim do Éden','Gênesis 2:8–9, 15, 22',33);

 spread(3,0,false,'Eles podiam\ncomer frutos\nde muitas\nárvores.','Gênesis 2:16',36);

 spread(4,2,true,'Deus avisou que\ncomer o fruto\ndaquela árvore\ntraria a morte.','Gênesis 2:17',30);

 spread(5,9,true,'A serpente\ndisse a Eva\nque eles não\nmorreriam.','Gênesis 3:1–5',35);

 spread(6,2,false,'Eva comeu\no fruto e deu\na Adão. Ele\ntambém comeu.','Gênesis 3:6',32);

 spread(7,3,false,'Com medo,\nos dois se\nesconderam.','Gênesis 3:7–10',36);

 spread(8,3,false,'“Onde\nestá você?”','Gênesis 3:9\n(trecho, NVI)',44);

 spread(9,4,true,'Deus fez\nroupas para\nAdão e Eva.','Gênesis 3:21',37);

 spread(10,10,false,'Adão e Eva\ntiveram de\nsair do jardim.','Gênesis 3:22–24',34);
section('Para lembrar');
 {
 const s=page('Roda',11);
 text(s,notes[11].split('\n')[0].slice(4),.5,.6,W-1,1,40,'center');
 [2,3,4].forEach((id,j)=>pic(s,id,.62+4.15*j,2.18,3.78,true));
 text(s,'Como Deus cuidou de Adão e Eva?',.5,6.16,W-1,.84,30,'center');
 }

 spread(12,11,true,'Quando erro,\nposso contar\na verdade\na Deus.','1 João 1:7–9',35);
section('Na escola');
 spread(13,5,false,'Dani puxou a\ncanetinha e\nriscou o desenho\nda colega.','',30);

 spread(14,6,true,'Eu risquei\nseu desenho.\nMe desculpa.','',37);

 spread(15,7,false,'Deus, me\nperdoa e me\najuda a esperar\na minha vez.','',32);

 {
 const s=page('Cena à direita',16);pic(s,11,6.44,.55,6.4,true);
 text(s,'Vamos orar?',.6,1.56,5.65,1.48,44);
 text(s,'Deus, ajuda a gente\na confiar em ti.',.6,3.24,5.7,2,32);
 }
 const fileName=path.join(__dirname,'A-arvore-do-conhecimento-revisada.pptx');
 await p.writeFile({fileName});await applyTheme(fileName,theme);
}
build().catch(e=>{console.error(e);process.exitCode=1});
