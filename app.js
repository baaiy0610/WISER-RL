const $ = s => document.querySelector(s);
const hero = $('#heroVideo'), wrist = $('#wristVideo'), toggle = $('#motion');
function syncLabel(){ toggle.textContent = hero.paused ? 'Play' : 'Pause'; toggle.setAttribute('aria-label',hero.paused ? 'Play robot footage' : 'Pause robot footage'); }
async function playHero(){
  wrist.currentTime = hero.currentTime;
  try { await Promise.all([hero.play(),wrist.play()]); } catch { hero.pause();wrist.pause(); }
  syncLabel();
}
toggle.onclick = () => { if(hero.paused) playHero(); else { hero.pause();wrist.pause();syncLabel(); } };
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) playHero();
const stages={
 wake:['When should GPT take over?','The diffusion policy samples several possible action sequences. When they disagree enough, the frozen GPT controller retrieves experience and takes over the rest of the episode.','This replay uses the same seed on both sides. At step 86, disagreement crosses the threshold and GPT takes control on the right.','<video controls playsinline preload="none" poster="media/takeover.jpg" src="media/takeover.mp4" aria-label="Matched LIBERO rollouts with and without GPT takeover at step 86"></video>'],
 sleep:['Which successful actions are worth imitating?','CAER compares action windows from visually similar moments in successful episodes. If their actions conflict, the window with more steps remaining receives half the imitation weight.','In Goal-2, one continuation takes 91 more steps to succeed and the other takes 240. The policy imitates reweighted successes, while offline RL learns from both successful and failed episodes.','<a href="media/caer.webp" target="_blank" rel="noopener"><img src="media/caer.webp" alt="CAER matched states, steps to success and replay weights. Open full-size figure."></a>'],
 refine:['How does the policy improve on its own?','After the wake–sleep rounds, the diffusion policy collects fresh rollouts without GPT takeover. Online PPO updates the policy from the rewards of its own actions.','On LIBERO Long-8, autonomous success rises from 33/50 at the best offline checkpoint to 50/50 after online refinement.','<div class="refine-chart"><small>LIBERO Long-8 · autonomous evaluation</small><label>Best offline <b>33/50</b></label><div><i style="width:66%"></i></div><label>After online PPO <b>50/50</b></label><div><i style="width:100%"></i></div></div>']
};
function pick(group,key,value){document.querySelectorAll(group+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)))}
function stage(key){ const [title,body,note,media]=stages[key];pick('#stages','stage',key);$('#stageText').innerHTML='<h3>'+title+'</h3><p>'+body+'</p><p class="detail">'+note+'</p>';$('#stageMedia').innerHTML=media; }
$('#stages').onclick=e=>{if(e.target.dataset.stage)stage(e.target.dataset.stage)};stage('wake');
const tasks={stack:{scores:[5,15,20],label:'Stack the green C-shaped blocks'},basket:{scores:[6,17,20],label:'Place the banana and red pepper in the basket'}};
function task(key){pick('#tasks','task',key);const t=tasks[key];
 $('#players').innerHTML=[['gpt','GPT-Astra medium'],['dit','DiT after consolidation']].map(([id,title])=>`<figure><figcaption>${title}</figcaption><video controls playsinline preload="none" aria-label="${title}. ${t.label}" poster="media/${key}-${id}.jpg" src="media/${key}-${id}.mp4"></video></figure>`).join('');
 $('#realScores').innerHTML=t.scores.map((v,i)=>`<div><small>${['Bootstrap BC','Best offline','After online PPO'][i]}</small><strong>${v}<em>/20</em></strong></div>`).join('');
}
$('#tasks').onclick=e=>{if(e.target.dataset.task)task(e.target.dataset.task)};task('stack');
$('#copy').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText($('#bib').textContent);ok=true}catch{let sel=window.getSelection(),r=document.createRange();r.selectNodeContents($('#bib'));sel.removeAllRanges();sel.addRange(r);try{ok=document.execCommand('copy')}catch{}}
$('#copy').textContent=ok?'Copied':'Text selected';setTimeout(()=>$('#copy').textContent='Copy BibTeX',1800)};
