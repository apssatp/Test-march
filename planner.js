const DAY=864e5, START=Date.UTC(2026,11,1), END=Date.UTC(2027,2,14), TOTAL=(END-START)/DAY+1;
const mondayOf=t=>t-((new Date(t).getUTCDay()+6)%7)*DAY;
const FIRST_MONDAY=mondayOf(START);
const weekNumber=t=>Math.floor((mondayOf(t)-FIRST_MONDAY)/(7*DAY))+1;
const TOTAL_WEEKS=weekNumber(END);
function weekRange(t){
  const monday=mondayOf(t);
  return {wkStart:Math.max(START,monday),wkEnd:Math.min(END,monday+6*DAY),wkNum:weekNumber(t)};
}
const iso=t=>new Date(t).toISOString().slice(0,10);
const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const schoolClock=new Intl.DateTimeFormat('en-GB',{
  timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit',
  hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});
function currentSchoolTime(now=new Date()){
  const p=Object.fromEntries(schoolClock.formatToParts(now).map(({type,value})=>[type,value]));
  return {todayUtc:Date.UTC(+p.year,+p.month-1,+p.day),mins:(+p.hour)*60+(+p.minute)};
}
const fmt=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'long',day:'2-digit',month:'long',year:'numeric',timeZone:'UTC'});
const fmtShort=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short',timeZone:'UTC'});

const HOL={'2026-12-25':'Christmas','2027-01-14':'Bhogi','2027-01-15':'Sankranti','2027-01-16':'Kanuma','2027-01-26':'Republic Day','2027-01-27':'School Annual Day Celebrations','2027-03-06':'Maha Siva Ratri','2027-03-10':'Ramzan'};
const SELF=['2027-01-09','2027-01-10','2027-01-11','2027-01-12','2027-01-13','2027-01-17'];
const SAT2=['2026-12-12','2027-02-13','2027-03-13'];
const FA={'2027-01-04':['Telugu','Mathematics'],'2027-01-05':['Hindi','Physics'],'2027-01-06':['English','Social'],'2027-01-07':['Biology','OSSC-2']};
const PRE={'2027-02-08':'First Language','2027-02-09':'Second Language','2027-02-10':'English','2027-02-11':'Mathematics','2027-02-12':'Physical Science','2027-02-15':'Biological Science','2027-02-16':'Social Science','2027-02-17':'04S / OSSC-1 (others: Physics)','2027-02-18':'OSSC-2 (others: Maths)'};
const GT={'2027-02-24':'First Language','2027-02-25':'Second Language','2027-02-26':'English','2027-02-27':'Mathematics','2027-03-02':'Physical Science','2027-03-04':'Biological Science','2027-03-05':'Social Science','2027-03-08':'04S / OSSC-1 (others: Biology)','2027-03-09':'OSSC-2 (others: Telugu)'};
const DAYS="-PTMEE TBHSMM EQMHPP MPEBSS PMSPHH U:M SEMBTT HSQPEE TEPBMM EMHSBB MTPHSS U:S U:H SMPBTT HSMBEE PBPSMM ESMTPP MHPBSS TETEHH U:P SEPMTT HBTSEE TSEHMM EPMQBB X BMTSHH U:E SPHMQQ HMTSEE QEPHMM EMSTPP MBEPHH PSMBSS U:M TTTMMP HHHPPS EEESSB BBBMSM MPTESS ~SHBT ~EMPH ~BSTM ~EBMT ~HSEP X X X ~BSMH SPMBTT BSQPEE TPSHMM HMESBB MHPMSS ETETHH U:B SMEPTT X X HMQSPP MTPEHH PMBPSS U:H SEMPQQ HSPMEE QSPHMM EMTPBB MPQBSS BSEMHH U:T TxxHHH HxxEEE ExxMMM MxxPPP PxxBBB U:S U:B BxxSSS SxxMEE TxxEMM PxxSBB MHPBSS ETEQHH U:E SPHMTT HSMTTT TxxHHH HxxEEE ExxMMM MxxEMT U:P SPEPPP PxxSEE TMSBBB BxxSSS SxxMSM X U:T SxxMTT HxxSEE X EBQMPP MHPMSS U:M U:T".split(' ');
const NM={T:'Telugu',H:'Hindi',E:'English',M:'Mathematics',P:'Physics',B:'Biology',S:'Social',Q:'Telugu / 04S','-':''};
const OV={'2027-01-07':{s3:'Mathematics · OSSC-2: 04S-SKT / Mathematics',s4:'Social · OSSC-2: FA-3 Test / Social'}};
const TYPES={
  regular:['Regular Day','t-regular'],
  sunday:['Sunday / Second Saturday','t-sunday'],
  holiday:['Holiday','t-holiday'],
  self:['Self Study @ Home','t-self'],
  fa:['FA-3','t-fa'],
  pre:['Pre-Final Exams','t-pre'],
  grand:['Grand Tests','t-grand']
};
const SL=[
  ['rem','Remedial Session','8:00 – 9:00 AM',480,540,'Slip-test analysis · Blooming Stars first, in small groups · Record attendance'],
  ['s1','Session-1','9:15 – 10:40 AM',555,640,'Revision (Level-1 first, then Level-2)'],
  ['s2','Session-2','10:55 AM – 12:15 PM',655,735,'Revision (Level-1 first, then Level-2)'],
  ['lunch','Lunch','12:15 – 1:05 PM',735,785,''],
  ['s3','Session-3','1:05 – 2:30 PM',785,870,'Revision (Level-1 first, then Level-2)'],
  ['s4','Session-4','2:40 – 4:00 PM',880,960,'Practice for the day’s Slip Test (same subject)'],
  ['slip','Assessment – Slip Test','4:00 – 5:00 PM',960,1020,'20 marks · evaluate and enter in LEAP Mission March 2027 module within 24 hours']
];
const SUBJ_RE={
  Telugu:/telugu|first language/i,
  Hindi:/hindi|second language/i,
  English:/english/i,
  Mathematics:/math/i,
  Physics:/physic/i,
  Biology:/biolog/i,
  Social:/social/i,
  OSSC:/04s|ossc/i
};
// Official Phase II Subject Totals from Implementation Plan Page 7 & Page 10
const OFFICIAL_STATS=[
  ['Telugu','Telugu (incl. 04S)',12,34,4,50,11,3],
  ['Hindi','Hindi',12,27,2,41,10,4],
  ['English','English',12,35,2,49,12,3],
  ['Mathematics','Mathematics',12,48,4,64,12,4],
  ['Physics','Physical Science',7,41,3,51,8,2],
  ['Biology','Biological Science',6,26,3,35,8,4],
  ['Social','Social Studies',12,41,2,55,13,4]
];

function typeOf(t){
  const k=iso(t),wd=new Date(t).getUTCDay();
  if(HOL[k])return 'holiday';
  if(SELF.includes(k))return 'self';
  if(wd===0||SAT2.includes(k))return 'sunday';
  if(FA[k])return 'fa';
  if(PRE[k])return 'pre';
  if(GT[k])return 'grand';
  return 'regular';
}

function build(t){
  const k=iso(t),ty=typeOf(t),c=DAYS[(t-START)/DAY],notes=[],rows=[],N=x=>NM[x]||'';
  if(ty==='holiday'){notes.push('Holiday: '+HOL[k]+'. No classes.');return{ty,notes,rows};}
  if(ty==='self'){
    notes.push('Self Study @ Home. No Remedial Session and no Slip Test; subjects as per the BSE, A.P. schedule.');
    SL.filter(s=>/^s[1-4]$/.test(s[0])).forEach((s,i)=>rows.push({id:s[0],n:'Study Block '+(i+1),t:s[2],a:s[3],b:s[4],v:N(c[i+1]),d:'Self study at home'}));
    return{ty,notes,rows};
  }
  if(ty==='sunday'){
    notes.push('Classes are held today: one subject only in Sessions 1 and 2 (9:15 AM to 12:15 PM). No Remedial Session and no Slip Test.');
    if(SAT2.includes(k))notes.push('Second Saturday special class.');
    notes.push('Ensure safe return of students, especially girl students. Teachers attending on holidays are eligible for CCL as per rules.');
    rows.push({id:'sun',n:'Sessions 1 and 2',t:'9:15 AM – 12:15 PM',a:555,b:735,v:N(c[2]),d:'One subject only (3-hour class)'});
    return{ty,notes,rows};
  }
  const ex=ty==='pre'?'Pre-Final Exam – '+PRE[k]:ty==='grand'?'Grand Test – '+GT[k]:null;
  if(ty==='fa')notes.push('FA-3 is held in Session-2 and Session-4. The other sessions run as per schedule.');
  if(ex){
    notes.push((ty==='pre'?'Pre-Final Exam':'Grand Test')+' in Sessions 1 and 2 (9:15 AM to 12:15 PM). Sessions 3, 4 and the daily Slip Test continue in the afternoon.');
    if(/04S \/ OSSC|OSSC-2/.test(ex))notes.push('Non-OSSC students attend a 3-hour study class in the subject indicated ("others") during Sessions 1 and 2.');
  }
  const o=OV[k]||{},ids=['rem','s1','s2','s3','s4','slip'];
  SL.forEach(([id,n,tm,a,b,d])=>{
    if(id==='lunch'){rows.push({id,n,t:tm,a,b,v:'Lunch break',lunch:1});return;}
    if(ex&&id==='s1'){rows.push({id:'s1',n:'Sessions 1 and 2',t:'9:15 AM – 12:15 PM',a:555,b:735,v:ex,exam:1,d:'Examination'});return;}
    if(ex&&id==='s2')return;
    let v=o[id]||N(c[ids.indexOf(id)]),exam=0;
    if(id==='rem'&&!v)v='No Remedial Session (Phase II starts)';
    if(ty==='fa'&&(id==='s2'||id==='s4')){exam=1;if(!o[id])v+=' – FA-3 Test';}
    rows.push({id,n,t:tm,a,b,v,d,exam});
  });
  return{ty,notes,rows};
}

// Local state & persistence
let sel=null, activeTab='day', subj='', legType='', msFilter='all', calendarMonth=null;
const LS_DONE='mm27_leap_done';
function loadDone(){try{return JSON.parse(localStorage.getItem(LS_DONE)||'{}')}catch{return {}}}
function saveDone(map){try{localStorage.setItem(LS_DONE,JSON.stringify(map))}catch{}}
let leapDone=loadDone();



function subjCls(v){
  const s=(v||'').toLowerCase();
  if(/04s|ossc/.test(s)&&!/telugu/.test(s))return 'sc-ossc';
  if(/telugu|first lang/.test(s))return 'sc-tel';
  if(/hindi|second lang/.test(s))return 'sc-hin';
  if(/english/.test(s))return 'sc-eng';
  if(/math/.test(s))return 'sc-mat';
  if(/phys/.test(s))return 'sc-phy';
  if(/bio/.test(s))return 'sc-bio';
  if(/social/.test(s))return 'sc-soc';
  return '';
}

function matchesSubject(t,s){
  if(!s)return false;
  const re=SUBJ_RE[s];if(!re)return false;
  return build(t).rows.some(r=>!r.lunch&&re.test(r.v||''));
}
function hasSlipTest(B){return B.rows.some(r=>r.id==='slip');}
function fmtMins(m){const h=Math.floor(m/60),mm=m%60;return h>0?`${h}h ${mm}m`:`${mm}m`;}

function renderLiveBanner(todayUtc,mins){
  const el=document.getElementById('liveBanner');
  if(todayUtc<START||todayUtc>END){el.classList.add('hidden');return;}
  const B=build(todayUtc),activeRows=B.rows.filter(r=>r.a!=null&&r.b!=null);
  if(!activeRows.length){
    el.innerHTML=`<div><span class="live-dot"></span><b>Today (${fmtShort(todayUtc)}):</b> ${TYPES[B.ty][0]}${HOL[iso(todayUtc)]?' – '+HOL[iso(todayUtc)]:''}</div>${sel!==todayUtc?`<button type="button" onclick="go(${todayUtc})">View today</button>`:''}`;
    el.classList.remove('hidden');return;
  }
  const cur=activeRows.find(r=>mins>=r.a&&mins<r.b),nxt=activeRows.find(r=>mins<r.a);
  let msg='';
  if(cur)msg=`<span class="live-dot"></span><b>Live Now (${cur.n}):</b> ${cur.v||'—'} · ${fmtMins(cur.b-mins)} left`;
  else if(nxt)msg=`<span class="live-dot"></span><b>Next Today (${nxt.n}):</b> ${nxt.v||'—'} · starts in ${fmtMins(nxt.a-mins)} (${nxt.t})`;
  else msg=`<span class="live-dot"></span><b>Today (${fmtShort(todayUtc)}):</b> All scheduled sessions completed for today.`;
  el.innerHTML=`<div>${msg}</div>${sel!==todayUtc?`<button type="button" onclick="go(${todayUtc})">View today</button>`:''}`;
  el.classList.remove('hidden');
}

function render(){
  const focused=document.activeElement;
  const focusKey=focused?.dataset?.t?['data-t',focused.dataset.t]:focused?.dataset?.wt?['data-wt',focused.dataset.wt]:focused?.matches?.('button[data-sk]')?['data-sk',focused.dataset.sk]:null;
  const t=sel,k=iso(t),n=(t-START)/DAY+1,B=build(t);
  const notesExpanded=!!document.querySelector('.extra-notes')?.open&&document.getElementById('dt').value===k;
  let cls=0;for(let x=START;x<=t;x+=DAY){const y=typeOf(x);if(y!=='holiday'&&y!=='self')cls++;}
  const pct=Math.round(n/TOTAL*100);
  document.getElementById('dt').value=k;
  document.getElementById('subjFilter').value=subj;
  document.getElementById('focusStatus').classList.toggle('hidden',!subj);
  document.getElementById('focusLabel').textContent=subj?'Subject focus: '+document.getElementById('subjFilter').selectedOptions[0].textContent:'';
  document.getElementById('prev').disabled=t<=START;
  document.getElementById('next').disabled=t>=END;

  const doneCount=Object.keys(leapDone).filter(d=>leapDone[d]).length;
  document.getElementById('stats').innerHTML=
    `<div class="st" style="--i:0"><b>${n}<small> / ${TOTAL}</small></b><span>Plan day</span></div>`+
    `<div class="st olive" style="--i:1"><b>${TOTAL-n}</b><span title="Calendar days to 14 March 2027">Days remaining</span></div>`+
    `<div class="st" style="--i:2"><b>${cls}</b><span title="School days up to the selected date">School days</span></div>`+
    `<div class="st ter" style="--i:3"><b>${doneCount}<small> / 74</small></b><span title="Slip tests marked entered in LEAP on this device">LEAP entries</span></div>`;
  document.getElementById('pb').style.width=(n/TOTAL*100)+'%';
  document.getElementById('pct').textContent=pct+'% of calendar';
  document.getElementById('phaseProgress').setAttribute('aria-valuenow',pct);
  document.getElementById('tableHeading').classList.toggle('hidden', !B.rows.length);

  const {todayUtc,mins}=currentSchoolTime();
  const tk=iso(todayUtc),isToday=tk===k;
  renderLiveBanner(todayUtc,mins);

  document.getElementById('dh').textContent=new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  document.getElementById('dayContext').textContent=new Date(t).toLocaleDateString('en-GB',{weekday:'long',timeZone:'UTC'})+' timetable';
  const learningRows=B.rows.filter(r=>!r.lunch);
  document.getElementById('sessionCount').textContent=learningRows.length?learningRows.length+' scheduled '+(learningRows.length===1?'session':'sessions'):'No scheduled sessions';
  const b=document.getElementById('db');b.textContent=TYPES[B.ty][0];b.className='badge '+TYPES[B.ty][1];

  const leapWrap=document.getElementById('leapWrap'),leapChk=document.getElementById('leapChk'),leapLbl=document.getElementById('leapLbl');
  if(hasSlipTest(B)){
    const isDone=!!leapDone[k];
    leapWrap.classList.remove('hidden');
    leapWrap.classList.toggle('done',isDone);
    leapChk.checked=isDone;
    leapLbl.textContent=isDone?'LEAP entry marked complete':'Mark LEAP entry complete';
  }else{
    leapWrap.classList.add('hidden');
  }

  document.getElementById('notes').innerHTML=B.notes.length?
    '<div class="note"><p>'+B.notes[0]+'</p>'+(B.notes.length>1?'<details class="extra-notes"'+(notesExpanded?' open':'')+'><summary>More day notes ('+(B.notes.length-1)+')</summary><ul>'+B.notes.slice(1).map(x=>'<li>'+x+'</li>').join('')+'</ul></details>':'')+'</div>':'';
  const re=subj?SUBJ_RE[subj]:null;
  document.getElementById('slots').innerHTML=B.rows.map((r,idx)=>{
    const nw=isToday&&mins>=r.a&&mins<r.b;
    const hit=re&&!r.lunch&&re.test(r.v||'');
    const dim=re&&!r.lunch&&!hit;
    const sc=r.lunch?'':subjCls(r.v);
    return `<div class="slot${r.lunch?' lunch':''}${nw?' now':''}${hit?' match':''}${dim?' dim':''}" data-sid="${r.id||''}" data-sc="${sc}" style="--i:${idx}">
      <div class="session-time">
        <div class="t">${r.t}</div>
        <div class="n">${r.n}${nw?'<span class="now-tag">NOW</span>':''}</div>
      </div>
      <div>
        <div class="s${r.exam?' ex':''}${sc?' subj-pill '+sc:''}">${r.v||'—'}</div>
        ${r.d?`<div class="d">${r.d}</div>`:''}
      </div>
    </div>`;
  }).join('');

  drawCal(todayUtc);
  drawUpcoming();
  drawWeekInto('dayWeekGrid','dayWeekTitle');
  if(activeTab==='week')drawWeek();
  if(activeTab==='exams'){drawSubjTable();drawMilestones();}
  if(focusKey)document.getElementById('view-'+activeTab).querySelector(`[${focusKey[0]}="${focusKey[1]}"]`)?.focus({preventScroll:true});
}

function drawCal(tk){
  const mo=[[2026,11],[2027,0],[2027,1],[2027,2]],names=['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal').innerHTML=mo.filter((_,i)=>i===(calendarMonth ?? (new Date(sel).getUTCFullYear()===2026?0:new Date(sel).getUTCMonth()+1))).map(([y,m])=>{
    const first=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7,dim=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    let h=`<div class="m"><h3>${names[m]} ${y}</h3><div class="g">`+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>`<div class="h">${x}</div>`).join('');
    for(let i=0;i<first;i++)h+='<div class="c off"></div>';
    for(let d=1;d<=dim;d++){
      const t=Date.UTC(y,m,d),inr=t>=START&&t<=END;
      if(!inr){h+=`<span class="c out">${d}</span>`;continue;}
      const ty=typeOf(t),k=iso(t);
      const subjHit=subj?matchesSubject(t,subj):false;
      const typeDim=legType&&ty!==legType;
      const subjDim=subj&&!subjHit;
      const cls=[
        'c',TYPES[ty][1],
        t===sel?'sel':'',
        t===tk?'today':'',
        (typeDim||subjDim)?'cal-dim':'',
        subjHit?'cal-hit':'',
        leapDone[k]?'leap-ok':''
      ].filter(Boolean).join(' ');
      h+=`<button type="button" class="${cls}" data-t="${t}" aria-label="${fmt(t)} · ${TYPES[ty][0]}" aria-pressed="${t===sel}" ${t===tk?'aria-current="date"':''} title="Day ${(t-START)/DAY+1} · ${TYPES[ty][0]}">${d}</button>`;
    }
    return h+'</div></div>';
  }).join('');
  const shown=calendarMonth ?? (new Date(sel).getUTCFullYear()===2026?0:new Date(sel).getUTCMonth()+1);
  document.querySelectorAll('.month-tab').forEach(b=>{b.classList.toggle('active',+b.dataset.month===shown);b.setAttribute('aria-pressed',String(+b.dataset.month===shown));});
  document.getElementById('calendarSelection').textContent='Selected: '+fmtShort(sel);
  document.querySelectorAll('.c[data-t]').forEach(c=>c.onclick=()=>{go(+c.dataset.t);document.getElementById('dh').scrollIntoView({block:'center',behavior:motionBehavior()});});
}

function drawWeekInto(gridId,titleId){
  const {wkStart,wkEnd,wkNum}=weekRange(sel);
  document.getElementById(titleId).textContent=`Week ${wkNum} (${fmtShort(wkStart)} – ${fmtShort(wkEnd)})`;

  let html='',wIdx=0;
  for(let x=wkStart;x<=wkEnd;x+=DAY){
    const B=build(x),ty=B.ty;
    const hit=subj?matchesSubject(x,subj):true;
    if(gridId==='dayWeekGrid'){
      const slip=B.rows.find(r=>r.id==='slip');
      const special=B.rows.find(r=>r.id==='sun');
      const description=slip?slip.v+' · Slip test':special?special.v+' · Special class':HOL[iso(x)]||TYPES[ty][0];
      html+=`<button type="button" class="agenda-row${x===sel?' agenda-selected':''}${subj&&!hit?' wdim':''}" data-wt="${x}" aria-pressed="${x===sel}" aria-label="${fmt(x)} · ${description}" title="${description}"><span class="agenda-weekday">${new Date(x).toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'})}</span><span class="agenda-date">${new Date(x).getUTCDate()}</span><span class="agenda-marker ${TYPES[ty][1]}" aria-hidden="true"></span></button>`;
      continue;
    }
    const items=B.rows.filter(r=>!r.lunch).map(r=>{
      const sc=subjCls(r.v);
      return `<li><div class="wl-left"><b>${r.n.replace('Session-','S').replace('Sessions 1 and 2','S1–2').replace('Assessment – ','').replace('Remedial Session','Rem')}</b><small class="wl-tm">${r.t}</small></div><span class="${sc?'subj-pill '+sc:''}">${r.v||'—'}</span></li>`;
    }).join('');
    html+=`<div role="button" tabindex="0" aria-label="View schedule for ${fmt(x)}" class="wcard${x===sel?' wsel':''}${subj&&!hit?' wdim':''}" data-wt="${x}" style="--i:${wIdx++}">
      <div class="wcard-top">
        <span class="wcard-date">${fmtShort(x)}</span>
        <span class="badge ${TYPES[ty][1]}">${TYPES[ty][0]}</span>
      </div>
      ${items?`<ul class="wlist">${items}</ul>`:`<div style="font-size:12.5px;color:var(--mu)">${HOL[iso(x)]||'No classes'}</div>`}
    </div>`;
  }
  const grid=document.getElementById(gridId);
  grid.innerHTML=html;
  grid.querySelectorAll('[data-wt]').forEach(w=>w.onclick=()=>{if(activeTab!=='day')switchTab('day');go(+w.dataset.wt);document.getElementById('dh').scrollIntoView({block:'center',behavior:motionBehavior()});});
  return {wkStart,wkEnd};
}

function drawWeek(){
  const {wkStart,wkEnd}=drawWeekInto('weekGrid','weekTitle');
  document.getElementById('prevWeek').disabled=wkStart<=START;
  document.getElementById('nextWeek').disabled=wkEnd>=END;
}

function drawSubjTable(){
  const tbl=document.getElementById('subjTbl');
  tbl.innerHTML=`<thead><tr><th>Subject</th><th>Remedial</th><th>Sessions 1–4</th><th>Sunday / 3-hr</th><th>Total Classes</th><th>Slip Tests</th><th>Self Study</th></tr></thead>`+
    `<tbody>${OFFICIAL_STATS.map(([key,name,rem,s14,sun,tot,slip,ss])=>
      `<tr data-sk="${key}" class="${subj===key?'tr-active':''}"><td><button type="button" class="subject-button" data-sk="${key}" aria-pressed="${subj===key}">${name}</button></td><td>${rem}</td><td>${s14}</td><td>${sun}</td><td class="tot-col">${tot}</td><td>${slip}</td><td>${ss}</td></tr>`
    ).join('')}</tbody>`+
    `<tfoot><tr><td>Total</td><td>73</td><td>252</td><td>20</td><td class="tot-col">345</td><td>74</td><td>24</td></tr></tfoot>`;
  tbl.querySelectorAll('button[data-sk]').forEach(tr=>tr.onclick=()=>{
    subj=subj===tr.dataset.sk?'':tr.dataset.sk;
    render();
  });
}

function buildMilestones(){
  const list=[];
  for(let x=START;x<=END;x+=DAY){
    const k=iso(x),ty=typeOf(x);
    if(ty==='regular')continue;
    let title=TYPES[ty][0],sub='';
    if(ty==='holiday')sub=HOL[k];
    else if(ty==='fa')sub=`S2: ${FA[k][0]} · S4: ${FA[k][1]}`;
    else if(ty==='pre')sub=PRE[k];
    else if(ty==='grand')sub=GT[k];
    else if(ty==='self')sub=build(x).rows.map(r=>r.v).filter(Boolean).join(' · ');
    else if(ty==='sunday')sub=(SAT2.includes(k)?'Second Saturday · ':'Sunday · ')+(build(x).rows[0]?.v||'Special Class');
    list.push({t:x,k,ty,title,sub,day:(x-START)/DAY+1});
  }
  return list;
}
const MILESTONES=buildMilestones();

function drawMilestones(){
  const filters=[
    ['all','All Milestones'],
    ['exams','All Exams (FA-3, Pre-Final, Grand)'],
    ['fa','FA-3'],
    ['pre','Pre-Final Exams'],
    ['grand','Grand Tests'],
    ['self','Self Study'],
    ['holiday','Holidays'],
    ['sunday','Sundays & 2nd Sat']
  ];
  document.getElementById('msChips').innerHTML=filters.map(([id,lbl])=>
    `<button type="button" class="chip${msFilter===id?' active':''}" data-ms="${id}" aria-pressed="${msFilter===id}">${lbl}</button>`
  ).join('');
  document.querySelectorAll('.chip[data-ms]').forEach(ch=>ch.onclick=()=>{msFilter=ch.dataset.ms;drawMilestones();});

  const re=subj?SUBJ_RE[subj]:null;
  const rows=MILESTONES.filter(m=>{
    if(msFilter==='exams'&&!['fa','pre','grand'].includes(m.ty))return false;
    if(msFilter!=='all'&&msFilter!=='exams'&&m.ty!==msFilter)return false;
    if(re&&!re.test(m.sub))return false;
    return true;
  });

  document.getElementById('msList').innerHTML=rows.length?rows.map(m=>`
    <div role="button" tabindex="0" aria-label="View ${m.title} on ${fmt(m.t)}" class="ms-row${m.t===sel?' ms-sel':''}" data-mt="${m.t}">
      <div>
        <div class="ms-date">${fmtShort(m.t)}</div>
        <div class="ms-day">Day ${m.day} of ${TOTAL}</div>
      </div>
      <div>
        <div class="ms-title">${m.sub||m.title}</div>
        <div class="ms-sub">${m.title}</div>
      </div>
      <span class="badge ${TYPES[m.ty][1]}">${TYPES[m.ty][0]}</span>
    </div>
  `).join(''):`<div class="note">No milestones match the selected filter and subject.</div>`;

  document.querySelectorAll('.ms-row[data-mt]').forEach(r=>r.onclick=()=>{switchTab('day');go(+r.dataset.mt);document.getElementById('dh').scrollIntoView({block:'center',behavior:motionBehavior()});});
}

function switchTab(tab){
  activeTab=tab;
  document.querySelectorAll('.tab').forEach(b=>{
    const on=b.dataset.tab===tab;
    b.classList.toggle('active',on);
    b.setAttribute('aria-selected',on?'true':'false');
    b.tabIndex=on?0:-1;
  });
  ['day','week','exams','guide'].forEach(v=>document.getElementById('view-'+v).classList.toggle('hidden',tab!==v));
  if(tab==='week')drawWeek();
  if(tab==='exams'){drawSubjTable();drawMilestones();}
}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));

function renderLegend(){
  document.getElementById('leg').innerHTML=Object.entries(TYPES).map(([k,[n,c]])=>
    `<button type="button" class="leg-item${legType===k?' active':''}" data-lt="${k}" aria-pressed="${legType===k}"><i class="${c}"></i>${n}</button>`
  ).join('');
  document.querySelectorAll('.leg-item[data-lt]').forEach(el=>el.onclick=()=>{
    legType=legType===el.dataset.lt?'':el.dataset.lt;
    renderLegend();
    render();
  });
}

function go(t){if(!Number.isFinite(t))return;sel=Math.min(END,Math.max(START,t));calendarMonth=null;render();}
document.getElementById('prev').onclick=()=>go(sel-DAY);
document.getElementById('next').onclick=()=>go(sel+DAY);
document.getElementById('prevWeek').onclick=()=>go(sel-7*DAY);
document.getElementById('nextWeek').onclick=()=>go(sel+7*DAY);
document.getElementById('dt').onchange=e=>{if(e.target.validity.valid&&e.target.value)go(fromIso(e.target.value));else e.target.value=iso(sel);};
document.getElementById('subjFilter').onchange=e=>{subj=e.target.value;render();};
document.getElementById('leapChk').onchange=e=>{
  const k=iso(sel);
  if(e.target.checked)leapDone[k]=1;else delete leapDone[k];
  saveDone(leapDone);
  render();
};

function setToday(){go(currentSchoolTime().todayUtc);}
document.getElementById('today').onclick=setToday;

document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT','TEXTAREA','BUTTON','SUMMARY','A'].includes(document.activeElement?.tagName)||document.activeElement?.matches('[role=button]')||document.activeElement?.closest('.tbl-wrap'))return;
  if(e.key==='ArrowLeft'){e.preventDefault();go(sel-DAY);}
  else if(e.key==='ArrowRight'){e.preventDefault();go(sel+DAY);}
  else if(e.key==='t'||e.key==='T'){setToday();}
});


function motionBehavior(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';}
function drawUpcoming(){
  const dates=['fa','pre','grand'].map(type=>MILESTONES.find(m=>m.t>=sel&&m.ty===type)).filter(Boolean).sort((a,b)=>a.t-b.t);
  const month=t=>new Date(t).toLocaleDateString('en-GB',{month:'short',timeZone:'UTC'});
  document.getElementById('upcomingList').innerHTML=dates.length?dates.map(m=>`<button type="button" class="upcoming-row" data-upcoming="${m.t}"><span class="upcoming-date"><b>${new Date(m.t).getUTCDate()}</b><small>${month(m.t)}</small></span><span class="upcoming-detail"><strong>${m.title}</strong><span>${m.sub}</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>`).join(''):'<p class="upcoming-intro">No more assessments in the Phase II plan.</p>';
}
document.getElementById('printDay').onclick=()=>window.print();
let printNotes=[];
window.addEventListener('beforeprint',()=>{
  printNotes=[...document.querySelectorAll('.extra-notes')].map(note=>({note,open:note.open}));
  printNotes.forEach(({note})=>{note.open=true;});
});
window.addEventListener('afterprint',()=>{
  printNotes.forEach(({note,open})=>{note.open=open;});
  printNotes=[];
});
document.getElementById('clearFocus').onclick=()=>{subj='';render();document.getElementById('tab-'+activeTab).focus();};
document.getElementById('allExams').onclick=()=>{msFilter='exams';switchTab('exams');document.getElementById('tab-exams').focus();};
document.getElementById('openGuide').onclick=()=>{switchTab('guide');document.getElementById('tab-guide').focus();};
document.getElementById('openWeek').onclick=()=>{switchTab('week');document.getElementById('tab-week').focus();window.scrollTo({top:0,behavior:motionBehavior()});};
document.querySelectorAll('.month-tab').forEach(b=>b.onclick=()=>{calendarMonth=+b.dataset.month;drawCal(currentSchoolTime().todayUtc);});
document.getElementById('upcomingList').addEventListener('click',e=>{const b=e.target.closest('[data-upcoming]');if(b){go(+b.dataset.upcoming);document.getElementById('dh').scrollIntoView({block:'center',behavior:motionBehavior()});}});
document.addEventListener('keydown',e=>{
  const row=e.target.closest('.wcard,.ms-row');
  if(row&&(e.key==='Enter'||e.key===' ')){e.preventDefault();row.click();}
});
document.querySelector('.tabs').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const buttons=[...document.querySelectorAll('.tab')],index=buttons.indexOf(document.activeElement);
  if(index<0)return;
  e.preventDefault();e.stopPropagation();
  const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(index+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
  switchTab(buttons[next].dataset.tab);buttons[next].focus();
});

renderLegend();
setToday();
document.documentElement.dataset.ready='1';
setInterval(render,60000);
