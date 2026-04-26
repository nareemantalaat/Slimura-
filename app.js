let lang='en',coins=120,onbI=0,isDk=false,selCat='All',t,taskDone=[0,0,1,1,1],ctDone=[1,1,1,0,0],exDone=[0,0,0,0,0,0,0,0];
const imgs=['https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1604480132736-44c188fe4d20?w=400&h=200&fit=crop','https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=200&fit=crop'];
const navC=[['#3CB54A','#2E9B3B'],['#2E7D32','#66BB6A'],['#FFB300','#FFD700'],['#1565C0','#42A5F5'],['#E74C3C','#FF6B6B'],['#1A4B8C','#42A5F5']];
const navIc=['🏠','🏋️','🪙','📊','🥗','⚙️'];

function setLang(l){
  lang=l;t=T[l];
  document.getElementById('langPage').classList.add('hide');
  if(l==='ar'){document.body.classList.add('ar');document.documentElement.lang='ar';document.documentElement.dir='rtl';}
  else{document.body.classList.remove('ar');document.documentElement.lang='en';document.documentElement.dir='ltr';}
  // Show splash
  const sp=document.getElementById('splash');sp.style.display='flex';
  document.getElementById('splashLogo').src=t.logo;
  setTimeout(()=>{sp.classList.add('hide');show('onb');applyLang();},2000);
}

function applyLang(){
  const o=t.onb[0];$('onbT',o.t);$('onbD',o.d);$('onbBtn',t.next);$('skipBtn',t.skip);
  // logos
  ['loginLogo','signupLogo','otpLogo','appLogo'].forEach(id=>document.getElementById(id).src=t.logo);
  // auth
  $('loginTitle',t.loginT);$('loginSub',t.loginS);$('lEmail',t.email);$('lPass',t.pass);$('loginBtn',t.loginB);
  document.getElementById('loginFooter').innerHTML=t.noAcc+' <a onclick="goSignup()">'+t.signUp+'</a>';
  $('signupTitle',t.signupT);$('signupSub',t.signupS);$('sName',t.name);$('sEmail',t.email);$('sPass',t.pass);$('sConf',t.confP);$('signupBtn',t.signupB);
  document.getElementById('signupFooter').innerHTML=t.hasAcc+' <a onclick="goLogin()">'+t.logIn+'</a>';
  $('otpTitle',t.otpT);$('otpSub',t.otpS);$('otpBtn',t.submit);
  $('doneTitle',t.doneT);$('doneSub',t.doneS);$('doneBtn',t.cont);
  // body
  $('bpTitle',t.bpT);$('bpSub',t.bpS);$('genderLabel',t.gender);$('gMale',t.male);$('gFemale',t.female);
  $('lW',t.weight);$('lH',t.height);$('lA',t.age);$('mProt',t.prot);$('mCarb',t.carb);$('mFat',t.fat);
  $('mealTitle',t.mealT);$('saveBtn',t.saveB);$('skipBody',t.skipB);
  // home
  $('appTitle',t.appName);$('hDur',t.dur);$('hCal',t.cal);$('hHyd',t.hyd);$('hAct',t.act);$('hReady',t.ready);$('startTag',t.startT);
  $('contBtn',t.contB);$('dtTitle',t.dtT);$('dtSub',t.dtS);
  document.getElementById('featTitle').innerHTML=t.featT+' <span style="font-size:10px;color:var(--p);font-weight:600;cursor:pointer">'+t.featS+'</span>';
  document.getElementById('homeCats').innerHTML='<div class="cpill" style="background:rgba(26,75,140,.1);color:var(--s)">'+t.cats[0]+'</div><div class="cpill on">'+t.cats[2]+'</div><div class="cpill">'+t.cats[1]+'</div>';
  // exercises
  $('exTitle',t.exT);$('progLabel',t.progL);selCat=t.cats[0];
  // coins
  $('coinsTotalLabel',t.coinsTL);$('streakT',t.streakT);$('streakD',t.streakD);$('coinTasksTitle',t.coinTasksT);
  // progress
  $('progTitle',t.progT);$('progSub',t.progS);$('progLost',t.progLost);$('coachTitle',t.coachT);$('coachH',t.coachH);$('coachP',t.coachP);$('logBtn',t.logB);
  document.getElementById('weekTabs').innerHTML=t.weeks.map((w,i)=>'<div class="wtab '+(i===0?'on':'')+'" onclick="this.parentElement.querySelectorAll(\'.wtab\').forEach(x=>x.classList.remove(\'on\'));this.classList.add(\'on\')">'+w+'</div>').join('');
  // nutrition
  $('nutrTitle',t.nutrT);$('nutrSub',t.nutrS);$('vitTitle',t.vitT);$('mythTitle',t.mythT);
  document.getElementById('mythList').innerHTML=t.myths.map(m=>'<div class="myth-card"><div class="tag" style="background:rgba('+(m.c==='err'?'231,76,60':'60,181,74')+',.1);color:var(--'+m.c+')">'+m.tag+'</div><h4>'+m.h+'</h4><p>'+m.p+'</p></div>').join('');
  // settings
  $('setTitle',t.setT);$('setNotif',t.setN);$('water',t.water);$('setMeal',t.meal);$('setLangTitle',t.langT);$('setChangeLang',t.changeLang);$('setCurLang',t.curLang);$('setGeneral',t.general);$('setAppear',t.appear);$('tL',t.light);$('setLogout',t.logout);
  // nav
  document.getElementById('bn').innerHTML=navIc.map((ic,i)=>'<div class="ni '+(i===0?'on':'')+'" onclick="sw('+i+')" data-c="'+navC[i].join(',')+'"><div class="ni-i" style="'+(i===0?'background:linear-gradient(135deg,'+navC[i][0]+','+navC[i][1]+')':'')+'">'+ic+'</div><div class="ni-l" style="'+(i===0?'color:'+navC[i][0]+';font-weight:700;font-size:9px':'')+'">'+t.nav[i]+'</div><div class="ni-d" style="'+(i===0?'background:linear-gradient(90deg,'+navC[i][0]+','+navC[i][1]+');width:12px':'')+'"></div></div>').join('');
  // render
  rTasks();rCat();rEx();rCT();uCal();
}

function $(id,v){document.getElementById(id).textContent=v;}
function show(id){document.getElementById(id).classList.add('show');document.getElementById(id).classList.remove('hide');}
function hide(id){document.getElementById(id).classList.remove('show');document.getElementById(id).classList.add('hide');}

// Onboarding
function nxtOnb(){onbI++;if(onbI>=3){goAuth();return;}const o=t.onb[onbI];document.getElementById('onbImg').src=o.img;$('onbT',o.t);$('onbD',o.d);for(let i=0;i<3;i++)document.getElementById('d'+i).className=i===onbI?'dot on':'dot';if(onbI===2)$('onbBtn',t.start);}
function goAuth(){hide('onb');show('loginP');}
function goLogin(){hide('signupP');show('loginP');}
function goSignup(){hide('loginP');show('signupP');}
function goOtp(){hide('loginP');hide('signupP');show('otpP');}
function goDone(){hide('otpP');show('doneP');}
function goBody(){hide('doneP');show('bodyP');}
function enterApp(){
  hide('bodyP');
  document.getElementById('app').style.display='flex';
  var bn=document.getElementById('bn');
  bn.innerHTML=navIc.map(function(ic,i){return '<div class="ni '+(i===0?'on':'')+'" onclick="sw('+i+')" data-c="'+navC[i].join(',')+'"><div class="ni-i" style="'+(i===0?'background:linear-gradient(135deg,'+navC[i][0]+','+navC[i][1]+')':'')+'">'+ic+'</div><div class="ni-l" style="'+(i===0?'color:'+navC[i][0]+';font-weight:700;font-size:9px':'')+'">'+t.nav[i]+'</div><div class="ni-d" style="'+(i===0?'background:linear-gradient(90deg,'+navC[i][0]+','+navC[i][1]+');width:12px':'')+'"></div></div>';}).join('');
  bn.style.display='flex';
}
function pG(el){document.querySelectorAll('.gbtn').forEach(b=>b.classList.remove('on'));el.classList.add('on');}
function uBody(){const s=document.querySelectorAll('.slider-g input');$('wV',s[0].value+' kg');$('hV',s[1].value+' cm');$('aV',s[2].value);}

// Nav
function sw(i){
  ['home','ex','coins','prog','nutr','set'].forEach((x,j)=>document.getElementById('s-'+x).classList.toggle('active',j===i));
  document.querySelectorAll('.ni').forEach((n,j)=>{
    const on=j===i,c=n.dataset.c.split(',');n.classList.toggle('on',on);
    n.querySelector('.ni-i').style.background=on?`linear-gradient(135deg,${c[0]},${c[1]})`:'none';
    const l=n.querySelector('.ni-l');l.style.color=on?c[0]:'';l.style.fontWeight=on?'700':'';l.style.fontSize=on?'9px':'';
    const d=n.querySelector('.ni-d');d.style.width=on?'12px':'0';d.style.background=on?`linear-gradient(90deg,${c[0]},${c[1]})`:'';
  });
  document.getElementById('cnt').scrollTop=0;
  document.getElementById('hdr').style.display=i===0?'flex':'none';
}

function uCal(){const d=exDone.filter(v=>v).length,c=450+(d*150),p=Math.min(c/2000,1);document.getElementById('cBar').style.strokeDashoffset=314-(314*p);$('cN',c);}

function rTasks(){
  document.getElementById('taskList').innerHTML=t.tasks.map((tk,i)=>{const dn=taskDone[i];return'<div class="task-item '+(dn?'done':'')+'" onclick="tTask('+i+')"><div class="task-ic" style="background:'+(dn?'rgba(60,181,74,.1)':'var(--card2)')+'">'+tk.ic+'</div><div style="flex:1"><div class="t">'+tk.t+'</div><div class="st">'+tk.st+'</div></div><div style="font-size:9px;color:var(--coinD);font-weight:700">🪙 '+tk.coins+'</div><div class="task-chk">'+(dn?'✓':'')+'</div></div>';}).join('');
}
function tTask(i){taskDone[i]=taskDone[i]?0:1;coins+=taskDone[i]?t.tasks[i].coins:-t.tasks[i].coins;uCo();rTasks();}

function rCat(){document.getElementById('cR').innerHTML=t.cats.map(c=>'<div class="cpill '+(c===selCat?'on':'')+'" onclick="sCat(\''+c+'\')">'+c+'</div>').join('');}
function sCat(c){selCat=c;rCat();rEx();}
function rEx(){
  const exList=t.exs;
  const isAll=selCat===t.cats[0];
  const filt=isAll?exList:exList.filter(function(e){return e.cat===selCat;});
  document.getElementById('exL').innerHTML=filt.map(function(x){
    var origIdx=exList.indexOf(x);var dn=exDone[origIdx];
    var dc=(x.diff===(lang==='ar'?'سهل':'Easy'))?'var(--ok)':(x.diff===(lang==='ar'?'متوسط':'Medium'))?'var(--warn)':'var(--err)';
    return '<div class="ex-card"><img src="'+imgs[origIdx]+'" onerror="this.style.display=\'none\'"><div class="ex-body"><div class="ex-play" style="background:'+(dn?'linear-gradient(135deg,var(--p),var(--pd))':'var(--card2)')+';border:'+(dn?'none':'1px solid var(--div)')+';color:'+(dn?'#fff':'var(--p)')+'" onclick="tEx('+origIdx+')">'+(dn?'✓':'▶')+'</div><div class="ex-info"><h4 style="'+(dn?'text-decoration:line-through':'')+'">'+x.t+'</h4><div class="chips"><div class="chip" style="background:rgba(255,215,0,.1);color:var(--coinD)">🪙 20</div><div class="chip" style="background:rgba(255,179,71,.1);color:var(--warn)">🔥 '+x.cal+'</div><div class="chip" style="background:rgba(33,150,243,.1);color:var(--info)">⏱ '+x.dur+(lang==='ar'?'د':'m')+'</div><div class="chip" style="background:'+dc+'15;color:'+dc+'">'+x.diff+'</div></div></div></div></div>';
  }).join('');uExS();
}
function tEx(i){exDone[i]=exDone[i]?0:1;coins+=exDone[i]?20:-20;uCo();rEx();uCal();}
function uExS(){const d=exDone.filter(v=>v).length,tot=t.exs.length,p=tot>0?d/tot:0;$('eP',Math.round(p*100)+'%');$('ePr',t.compOf.replace('%d',d).replace('%e',tot));$('eCo',t.coinsE.replace('%c',d*20));document.getElementById('eRB').style.strokeDashoffset=150.8-(150.8*p);}

function rCT(){
  document.getElementById('coinTasks').innerHTML=t.coinTasksList.map((tk,i)=>{const dn=ctDone[i];return'<div class="task-item '+(dn?'done':'')+'" onclick="tCT('+i+')" style="margin-bottom:6px"><div class="task-ic" style="background:'+(dn?'rgba(60,181,74,.1)':'var(--card2)')+'">'+tk.ic+'</div><div style="flex:1"><div class="t">'+tk.t+'</div></div><div style="font-size:10px;color:var(--coinD);font-weight:700">+'+tk.coins+'</div><div class="task-chk">'+(dn?'✓':'')+'</div></div>';}).join('');
}
function tCT(i){ctDone[i]=ctDone[i]?0:1;coins+=ctDone[i]?t.coinTasksList[i].coins:-t.coinTasksList[i].coins;uCo();rCT();}

function uCo(){$('cc',coins);$('coinsTotal',coins.toLocaleString());}
function tDk(){isDk=!isDk;document.body.classList.toggle('dark',isDk);document.getElementById('tT2').classList.toggle('on',isDk);$('tL',isDk?t.dark:t.light);}
