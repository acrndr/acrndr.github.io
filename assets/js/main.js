const $=s=>document.querySelector(s);
let en=false, category='all';
const tr=(zh,eng)=>en?eng:zh;
const videos=[
 ['DA_MoE_Supplementary_Video.mp4','da-moe','03:06','DA-MoE · 四足机器人统一运动控制','DA-MoE · Three locomotion modes','Go2 · 多地形 · 姿态切换 · 跌倒恢复','Go2 · Multi-terrain · Transitions · Recovery'],
 ['HolisticVLA_Supplementary_Video.mp4','holistic-vla','03:06','HolisticVLA · 人形机器人全身移动操作','HolisticVLA · Humanoid loco-manipulation','G1 · 接触操作 · 力自适应全身控制','G1 · Contact-rich manipulation · Force-aware control'],
 ['graspnet.mp4','graspnet','01:47','医疗试管避碰抓取','Collision-free grasping','xArm 6 · 像素级抓取 · 试管分拣','xArm 6 · Pixel-level grasping · Tube sorting'],
 ['dayou.mp4','dayou','03:14','电网车狗协同巡检','Power grid inspection','无人车对接 · SLAM · 告警回传','Vehicle docking · SLAM · Alerts'],
 ['helpful_doggybot.mp4','doggybot','01:08','四足机器人自主交互','Autonomous interaction','Helpful DoggyBot · 感知与执行','Helpful DoggyBot · Perception and control']
];
const papers=[
 {venue:'IEEE RA-L',date:'2026.12',kind:'robot',title:'Unified Heterogeneous Quadrupedal Locomotion via a Domain-Auxiliary Mixture of Experts Policy',
 authors:'Yuzhen Zhu, Beiping Hou, Siyu Li, Zhengshun Fei, Tianshuai Jiang, Tianxiang Wen',
 status:['一作 · 已录用','First author · Accepted'],extra:['拟申请在 ICRA 2027 展示','ICRA 2027 presentation transfer planned'],
 summary:['Go2 · 三种姿态 · 多地形通过率 92.7% · 模式切换成功率 96.0%', 'Go2 · 3 modes · 92.7% terrain success · 96.0% switch success'],video:0},
 {venue:'IEEE RA-L',date:'2026.12',kind:'robot',title:'Humanoid Loco-Manipulation with Force Awareness and Task Stage Guidance for Contact-Rich Dexterous Interaction',
 authors:'Tianxiang Wen, Wen Zhu, Dekang Liu, Yuzhen Zhu, Beiping Hou, Xinfeng Du',mentors:['Wen Zhu','Dekang Liu'],
 status:['已录用','Accepted'],extra:['低层控制策略设计','Low-level control'],
 summary:['G1 · 两阶段 PPO · 四类操作任务平均成功率 78.0%', 'G1 · Two-stage PPO · 78.0% mean success across 4 tasks'],video:1},
 {venue:'Applied Soft Computing',date:'Vol. 204 · 2027',kind:'vision',title:'A Hierarchical Fusion Framework for Multi-Class Cloud Detection Using Whole-Sky Imagers',
 authors:'Yuzhen Zhu, Feiyang Hu, Beiping Hou, Wen Zhu, Aihua Yu, Jianwei Dong',
 status:['一作 · 已录用','First author · Accepted'],extra:['文章号 116765','Article 116765'],
 summary:['SCOO · PASCD-South · PSPNet mIoU 54.57% → 61.71%', 'SCOO · PASCD-South · PSPNet mIoU 54.57% → 61.71%'],doi:'10.1016/j.asoc.2026.116765'},
 {venue:'IEEE RA-L',date:'2023.12',kind:'both',title:'Pixel-Level Collision-Free Grasp Prediction Network for Medical Test Tube Sorting on Cluttered Trays',
 authors:'Shihao Ge, Beiping Hou, Wen Zhu, Yuzhen Zhu, Senjian Lu, Yangbin Zheng',mentors:['Beiping Hou','Wen Zhu'],
 status:['已发表','Published'],extra:['抓取网络设计','Grasp prediction'],
 summary:['xArm 6 · 单帧 20 ms · 实机分拣成功率约 95%', 'xArm 6 · 20 ms per frame · ~95% sorting success'],video:2,doi:'10.1109/LRA.2023.3322896'}
];
const enter=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('entered');enter.unobserve(target)}
}),{rootMargin:'0px 0px -3% 0px'});
const thumbs=new IntersectionObserver(items=>{
 for(const {target,isIntersecting} of items)if(isIntersecting){
   target.src=target.dataset.src;thumbs.unobserve(target);
 }
},{rootMargin:'350px 0px'});
function display(){
 thumbs.disconnect();
 enter.disconnect();
 const l=+en;
 $('#papers').innerHTML=papers.filter(p=>category==='all'||p.kind==='both'||p.kind===category).map(p=>{
 const authors=p.authors.split(', ').map(n=>n==='Yuzhen Zhu'?'<strong>'+n+'</strong>':(p.mentors?.includes(n)?'<span class="advisor">'+n+'<small>('+tr('导师','advisor')+')</small></span>':n)).join(', ');
 return '<article class="paper"><div><div class="venue">'+p.venue+'</div><div class="date">'+p.date+'</div></div><div><div class="paperhead">'+p.status[l]+'<span>'+p.extra[l]+'</span></div><h3 lang="en">'+p.title+'</h3><p class="authors">'+authors+'</p><p class="summary">'+p.summary[l]+'</p><div class="actions">'+
 (p.doi?'<a href="https://doi.org/'+p.doi+'" target="_blank" rel="noopener">DOI ↗</a>':'')+
 (p.video!==undefined?'<button data-video="'+p.video+'">▷ &nbsp;'+tr('演示视频','Video')+'</button>':'')+
 (p.video===0?'<a href="#viewer">'+tr('交互回放','3D replay')+' ↑</a>':'')+'</div></div></article>'
 }).join('');
 $('#videos').innerHTML=videos.map((v,i)=>'<article class="card"><button class="preview" data-video="'+i+'" aria-label="'+tr('播放','Play')+' '+v[3+l]+'"><img decoding="async" data-src="assets/posters/'+v[1]+'.webp" alt=""><b>▶</b><span>'+v[2]+'</span></button><h3>'+v[3+l]+'</h3><p>'+v[5+l]+'</p></article>').join('');
 document.querySelectorAll('#videos img').forEach(el=>thumbs.observe(el));
 document.querySelectorAll('.paper,.card').forEach(el=>enter.observe(el))
}
const movie=$('video'),modal=$('dialog');
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-video]');
 if(!a)return;
 const v=videos[a.dataset.video]; $('#movieTitle').textContent=v[3+Number(en)];
 movie.poster='assets/posters/'+v[1]+'.webp';movie.src=v[0];modal.showModal();movie.play().catch(()=>{});
});
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{if(modal.open)return;movie.pause();movie.removeAttribute('src');movie.load()};
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
 if(category===b.dataset.filter)return;category=b.dataset.filter; document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));display()
});
$('#lang').onclick=()=>{
 en=!en;document.documentElement.lang=en?'en':'zh-CN';
 $('#lang').textContent=tr('EN','中文');
 document.querySelectorAll('[data-en]').forEach(el=>{el.dataset.zh??=el.textContent;el.textContent=el.dataset[en?'en':'zh']});
 $('#reset').title=tr('重置视角','Reset view');
 display()
};
display();
// Render the cover before requesting the self-contained 3D player.
const viewer=$('#viewer');
window.go2Ready=()=>{
 viewer.classList.remove('loading');
 viewer.classList.add('ready');
 viewer.setAttribute('aria-busy','false');
 $('.console').inert=false;
 $('#fallback').setAttribute('aria-hidden','true');
};
window.go2Fallback=()=>{
 viewer.classList.remove('loading','ready');
 viewer.classList.add('failed');
 viewer.setAttribute('aria-busy','false');
 $('#fallback').removeAttribute('aria-hidden');
 $('.console').hidden=true;
 $('#stage').removeAttribute('tabindex');
};
function loadLocal(path){
 return new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=path;script.onload=resolve;script.onerror=reject;
   document.head.append(script);
 });
}
async function startViewer(){
 try{
  if(!window.WebAssembly||!window.WebGL2RenderingContext||!$('canvas').getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})){
    window.go2Fallback();return;
  }
  await Promise.all(['assets/robot/motion.js','assets/robot/go2.js'].map(loadLocal));
  if(!window.GO2_TRACKS||!window.GO2_GEOMETRY)throw Error('No mesh data');
  await loadLocal('assets/js/viewer.js');
 }catch(err){window.go2Fallback()}
}
const onScreen=new IntersectionObserver(items=>{
 if(!items.some(i=>i.isIntersecting))return;
 onScreen.disconnect();
 requestAnimationFrame(()=>requestAnimationFrame(startViewer));
});
onScreen.observe(viewer);
