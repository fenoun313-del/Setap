'use strict';
const KEY='setap.data'; // keep this key and the item ids in future versions
const L=(t,a)=>Array.isArray(t)?t[a]:t;
const A='هر روز · توصیه به انجام بعد از همهٔ نمازها',Q='توصیه به میزان کشش';
const MAIN=[
['noor','از جنس نور','تسبیحات حضرت زهرا (س)',A],
['del','دل آرام','زیارت امام رضا (ع)',['سلام به حضرت از راه دور','خوانش صلوات خاصهٔ حضرت','خوانش صلوات یا زیارت امین‌الله'].map(x=>'هر شب · '+x+' · انجام به محض به یاد آمدن')],
['sookht','سوخت صعود','مطالعهٔ کتاب',['۳ تا ۵','۵ تا ۷','۷ تا ۱۰'].map(x=>x+' صفحه · از کتاب‌های: ماه باران، او، توحید داروی دردها، آفتاب عالم تاب، ادب حضور، قبله‌ی خانه‌زاد، جاودانه تاریخ · انجام تا ۲–۳ روز بعد')],
['vozu','ارتعاش نور','دوام وضو',['قبل خواب','شب و روز (قبل خواب + شروع فعالیت روزانه)','شب و روز (قبل خواب + شروع فعالیت روزانه)'].map(x=>x+' · توصیه به مداومت وضو در طول روز و در حد کشش · انجام در اولین فرصت')],
['ali','به عشق علی (ع)','عملیات محاسبه',['محاسبهٔ شبانه و مشارطهٔ صبحگاهی','محاسبهٔ شبانه + مشارطهٔ صبحگاهی','محاسبه + معاتبهٔ شبانه + مشارطهٔ صبحگاهی'].map(x=>'شب و صبح (تمرکز بر یک یا چند گناه) · '+x+' · صدقهٔ جبرانی به میزان دلخواه یا انجام کار خیر، مخصوصاً با همان عضوی که گناه انجام شده')],
['quran','مخاطب خاص','قرائت قرآن',['۳۰ آیه · توصیه به شروع از جزء سی‌ام','۵۰ آیه · توصیه به شروع از اول قرآن','۵۰ آیه تا نیم جزء · توصیه به شروع از اول قرآن'].map(x=>x+' · انجام در روزهای بعد')],
['ghale','قلعه امن','ذکر لا اله الا الله',['۵۰ تا ۱۰۰ بار · توصیه به انجام در شب‌ها','۷۰ تا ۱۰۰ بار · توصیه به انجام در شب‌ها','۱۰۰ بار · توصیه به نشستن رو به قبله و انجام در شب'].map(x=>x+' · انجام در روزهای بعد')],
['shenas','شناسنامه','سوره توحید','۳ تا ۳۴ بار (مجموعاً ۱۰۰ تا ۱۰۰۰ بار در ماه) · توصیه به مقدار کشش · انجام در روزهای بعد'],
['ghofl','قفل آتش','روزهٔ ماه رجب',['۳ روز · توصیه به انتخاب از بین پنجشنبه اول، ۱۳، ۱۴، ۱۵ و ۲۷ ماه','۳ تا ۴ روز · توصیه به ۱۳، ۱۴، ۱۵ و ۲۷ ماه','۳ تا ۵ روز · توصیه به تمام پنجشنبه‌ها، اول، ۱۳، ۱۴، ۱۵ و ۲۷ ماه'].map(x=>x+' · انجام در روزهای دیگر ماه یا صدقهٔ جبرانی؛ در صورت عدم امکان مالی، صد بار ذکر مخصوص از پیامبر (ص)')]];
const OPT=[
['avval','اولویت ۱','نماز اول وقت','توصیه به میزان کشش و تلاش و مجاهده برای گسترش تعداد وعده‌های آن'],
['tavajoh','تمرین توجه','تمرکز قبل از نماز','دقایقی توجه به خدا پیش از نماز جهت تحصیل حضور قلب'],
['naghme','نغمه رجب','دعای یا من ارجوه','توصیه به خواندن در انتهای هر نماز'],
['shab','شبهای آفتابی','نماز شب',['توصیه به حداقل ۳ رکعت قبل از خواب','توصیه به ۳ تا ۱۱ رکعت، حداقل قبل از خواب','توصیه به ۳ تا ۱۱ رکعت، حداقل قبل از خواب · ترجیحاً قبل از نماز صبح یا بعد از نیمه‌شب، در غیر این صورت انجام قضای آن']],
['sadaghe','بیمه روز','صدقه روزانه',['به میزان دلخواه','به میزان دلخواه · توصیه به حداقل یک نان','به میزان دلخواه · توصیه به حداقل ۲۰ هزار تومان']],
['ghosl','سپر آهنین','غسل جمعه','توصیه به انجام از طلوع آفتاب تا نماز ظهر جمعه؛ در صورت عدم توان، در تمام روز جمعه'],
['mokamel','مکمّل','نافله مغرب و عشاء','۴ رکعت نافلهٔ مغرب (دو تا ۲ رکعت) بعد از نماز مغرب و دو رکعت نشستهٔ نافلهٔ عشاء بعد از نماز عشاء'],
['ahd','عهد عاشقی','دعای عهد','توصیه به خواندن در ابتدای روز'],
['kar','کارگشا','ذکر لا حول ولا قوة الا بالله',Q],
['jahad','جهاد نصر','اذکار جبهه مقاومت (توصیه رهبری)',Q],
['shoor','شور نامه','اذکار جبهه مقاومت (توصیه رهبری)','توصیه به خواندن بدون صد لعن و صد سلام'],
['ghaza','فصل جبران','نماز قضا','توصیه به یک وعده خواندن نمازهای قضا در روز']];
const CITY='تهران,35.69,51.39;قم,34.64,50.88;مشهد,36.30,59.61;اصفهان,32.65,51.67;شیراز,29.59,52.58;تبریز,38.08,46.29;کرج,35.84,50.94;اهواز,31.32,48.67;کرمانشاه,34.31,47.07;ارومیه,37.55,45.08;رشت,37.28,49.58;کرمان,30.28,57.08;زاهدان,29.50,60.86;همدان,34.80,48.52;یزد,31.90,54.37;اردبیل,38.25,48.29;بندرعباس,27.19,56.28;اراک,34.09,49.69;زنجان,36.68,48.49;سنندج,35.31,46.99;قزوین,36.28,50.00;خرم‌آباد,33.49,48.36;گرگان,36.84,54.44;ساری,36.57,53.06;بجنورد,37.47,57.33;بوشهر,28.92,50.84;بیرجند,32.87,59.22;ایلام,33.64,46.42;شهرکرد,32.33,50.86;سمنان,35.58,53.39;یاسوج,30.67,51.59;کاشان,33.98,51.44;دزفول,32.38,48.40;سبزوار,36.21,57.68;آبادان,30.34,48.30;کیش,26.56,53.98;چابهار,25.29,60.64'.split(';').map(x=>x.split(','));
const $=s=>document.querySelector(s),m=$('#m'),o=$('#o'),fa=n=>Number(n).toLocaleString('fa-IR');
let S={v:1,city:'',level:0,opt:[],done:{},guide:0,ready:0},ok=true,endShown=false;
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){ok=false}
const save=()=>{if(!ok)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert('ذخیره نشد؛ حافظهٔ گوشی را بررسی کن.')}};
const DAY=864e5,BASE=Date.UTC(2026,11,10); // Rajab day d is the daytime of BASE+d
function sun(date,lat,lon,alt,sign){ // UTC ms of sunset (sign 1) or dawn (-1)
 const r=Math.PI/180,n=date/DAY+2440587.5+.5-2451545,g=(357.529+.98560028*n)*r,q=280.459+.98564736*n,l=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=(23.439-36e-8*n)*r;
 const ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/r,d=Math.asin(Math.sin(e)*Math.sin(l)),eq=((q-ra+540)%360-180)/15;
 const h=Math.acos((Math.sin(alt*r)-Math.sin(lat*r)*Math.sin(d))/(Math.cos(lat*r)*Math.cos(d)))/r/15;
 return date+(12-lon/15-eq+sign*h)*36e5}
function now(){
 const c=CITY.find(x=>x[0]===S.city)||CITY[0],t=Date.now(),g=Math.floor((t+126e5)/DAY)*DAY;
 let d=Math.round((g-BASE)/DAY),night=t<sun(g,+c[1],+c[2],-17.7,-1),date=g;
 if(t>=sun(g,+c[1],+c[2],-.833,1)){d++;night=true;date=g+DAY}
 return{d,night,date}}
const wd=d=>new Date(BASE+d*DAY).getUTCDay();
const mine=()=>MAIN.concat(OPT.filter(x=>S.opt.includes(x[0])));
const can=(id,d)=>{const t=now().d;return d>=1&&d<=30&&d<=t&&d>=t-3&&(id!=='ghosl'||wd(d)===5)};
const tri=id=>id==='noor'||id==='tavajoh';
const raw=(id,d)=>(S.done[d]||[]).includes(id);
const part=(id,d,p)=>raw(id,d)||raw(id+':'+p,d);
const count=(id,d)=>[1,2,3].filter(p=>part(id,d,p)).length;
const has=(id,d)=>tri(id)?count(id,d)===3:raw(id,d);
let tab='day';
function toggle(id,d,p){if(!can(id,d))return;let l=S.done[d]||[];
 const all=[1,2,3].map(i=>id+':'+i);
 if(p){if(l.includes(id))l=l.filter(x=>x!==id).concat(all);const k=id+':'+p;l=l.includes(k)?l.filter(x=>x!==k):l.concat(k)}
 else l=has(id,d)?l.filter(x=>x!==id&&!all.includes(x)):l.filter(x=>!all.includes(x)).concat(id);
 S.done[d]=l;save();const w=$('.wrap'),x=w&&w.scrollLeft,y=scrollY;home();if(w)$('.wrap').scrollLeft=x;scrollTo(0,y)}
const pop=h=>{o.innerHTML='<div class="over"><div class="box">'+h+'</div></div>'},close=()=>o.innerHTML='';
function guide(){pop('<h2>راهنما</h2>'+[
'اطلاعاتی که وارد می‌کنی فقط روی گوشی خودت ذخیره می‌شه و اگر داده‌های مرورگر یا برنامهٔ Chrome رو پاک کنی، اطلاعاتت حذف می‌شه.',
'اگر برات مهمه که اطلاعاتت حذف نشه، هر چند وقت یکبار از گزینه پشتیبان‌گیری، داده‌هات رو روی گوشی ذخیره کن تا درصورت حذف، امکان بازیابی وجود داشته باشه.',
'شهر، سطح و قرارهای انتخابی هروقت که بخوای برات قابل تغییره و می‌تونی برای این کار از گزینه ویرایش استفاده کنی.',
'شهری که انتخاب کردی، اوقات شرعی حدودی‌ محل زندگیت رو مشخص می‌کنه و استفادهٔ دیگری نداره.',
'نهایتا تا سه روز بعد فرصت داری قرارهات رو علامت بزنی و بعد از اون برات قفل می‌شه.',
'ممکنه در بعضی گوشی‌ها برای باز شدن اپ به اینترنت نیاز باشه.',
'هر پیشنهادی برای بهبود این اپ داشتی، یا اگر تو استفاده ازش به مشکل خوردی می‌تونی به @fenoon در ایتا پیام بدی.'].map(x=>'<p>'+x+'</p>').join('')+'<button class="p" id="g">متوجه شدم</button>');
 $('#g').onclick=()=>{S.guide=1;save();close()}}
function splash(){m.innerHTML='<h3>هوالمحبوب</h3><img src="logo.png" alt="سه‌تاپ" style="width:70%;margin-top:8vh"><img class="dome" src="dome.png" alt=""><button class="p" id="s">ورود</button>';$('#s').onclick=()=>{setup();if(!S.guide)guide()}}
function setup(){
 m.innerHTML='<img class="logo" src="logo.png" alt="سه‌تاپ"><h2>شهر</h2><select id="c"><option value="">انتخاب شهر…</option>'+CITY.map(c=>'<option'+(c[0]===S.city?' selected':'')+'>'+c[0]+'</option>').join('')+'</select><h2>سطح</h2><div id="l"></div><h2>قرارهای اجباری</h2>'+MAIN.map(x=>'<div class="c"><input type="checkbox" checked disabled><div><b>'+x[1]+'</b><small>'+x[2]+'</small></div></div>').join('')+'<h2>قرارهای اختیاری</h2><div id="p"></div><button class="p" id="k">ثبت</button>'+(S.ready?'<h2>پشتیبان</h2>':'<h2>پشتیبان داری؟</h2>')+(S.ready?'<button id="b">پشتیبان‌گیری</button>':'')+'<button id="r">بازیابی</button>';
 let lv=S.level,sel=new Set(S.opt);
 const draw=()=>{$('#l').innerHTML=[1,2,3].map((n,i)=>'<button data-i="'+i+'" class="'+(i===lv?'on':'')+'">سطح '+fa(n)+'</button>').join('');
  $('#p').innerHTML=OPT.map(x=>'<label class="c"><input type="checkbox" value="'+x[0]+'"'+(sel.has(x[0])?' checked':'')+'><div><b>'+x[1]+'</b><small>'+x[2]+' · '+L(x[3],lv)+'</small></div></label>').join('')};
 draw();
 $('#l').onclick=e=>{if(e.target.dataset.i){lv=+e.target.dataset.i;draw()}};
 $('#p').onchange=e=>e.target.checked?sel.add(e.target.value):sel.delete(e.target.value);
 $('#k').onclick=()=>{if(!$('#c').value){$('#c').focus();$('#c').scrollIntoView();return}Object.assign(S,{city:$('#c').value,level:lv,opt:[...sel],ready:1});save();home();scrollTo(0,0)};
 if($('#b'))$('#b').onclick=backup;$('#r').onclick=restore;scrollTo(0,0)}
function backup(){const t=JSON.stringify(S);pop('<h2>پشتیبان‌گیری</h2><textarea rows="4" readonly>'+t.replace(/</g,'&lt;')+'</textarea><button class="p" id="f">دانلود فایل</button><button id="y">کپی متن</button><button id="z">بستن</button>');
 $('#f').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download='setap-backup.json';a.click()};
 $('#y').onclick=()=>{$('textarea').select();document.execCommand('copy');$('#y').textContent='کپی شد'};$('#z').onclick=close}
function restore(){pop('<h2>بازیابی</h2><input type="file" id="f"><p>یا متن پشتیبان را اینجا بچسبان:</p><textarea rows="4"></textarea><button class="p" id="y">بازیابی</button><button id="z">بستن</button>');
 $('#f').onchange=async e=>$('textarea').value=await e.target.files[0].text();$('#z').onclick=close;
 $('#y').onclick=()=>{let d;try{d=JSON.parse($('textarea').value);if(!d.done||!Array.isArray(d.opt)||typeof d.done!=='object')throw 0}catch(e){alert('این پشتیبان معتبر نیست.');return}
  if(confirm('اطلاعات فعلی جایگزین شود؟')){S=Object.assign(S,d,{ready:1,guide:1});ok=true;save();close();home()}}}
function home(){
 const n=now(),t=n.d,list=mine();if(home.d===undefined||!can('noor',home.d)||home.last!==t)home.d=Math.min(30,Math.max(1,t));home.last=t;const d=home.d;
 const week=new Intl.DateTimeFormat('fa-IR',{weekday:'long',timeZone:'UTC'}).format(n.date);
 let h='<img class="logo" src="logo.png" alt="سه‌تاپ"><h2>'+(t<1?'ماه رجب هنوز شروع نشده':t>30?'ماه رجب تمام شد':(n.night?'شب ':'')+week+' '+fa(t)+' رجب · روز '+fa(t)+' جدول')+'</h2><button id="e">ویرایش</button><button id="h">راهنما</button><div>';
 h+='<div class="tabs"><button data-tab="day" class="'+(tab==='day'?'on':'')+'">ثبت روزانه</button><button data-tab="month" class="'+(tab==='month'?'on':'')+'">جدول کل ماه</button></div><section'+(tab==='day'?'':' hidden')+'><div class="days">';
 for(let i=1;i<=30;i++)h+='<button data-day="'+i+'" class="'+(i===d?'on':'')+'"'+(i<=t&&i>=t-3?'':' disabled')+'>'+fa(i)+'</button>';
 const n3=list.filter(x=>has(x[0],d)).length,all=list.filter(x=>x[0]!=='ghosl'||wd(d)===5).length;
 h+='</div><h2>روز '+fa(d)+': '+fa(n3)+' از '+fa(all)+' قرار انجام شد</h2>'+list.map(x=>{const id=x[0],off=!can(id,d),on=has(id,d),c=count(id,d);
  return'<div class="c'+(on?' done':'')+(off?' off':'')+'"'+(tri(id)?'':' role="button" tabindex="0" aria-pressed="'+on+'" data-id="'+id+'"')+'><span class="mark">'+(on?'✓':tri(id)&&c?fa(c):'')+'</span><div><b>'+x[1]+'</b><small>'+x[2]+' · '+(id==='ghosl'&&wd(d)!==5?'فقط روز جمعه':L(x[3],S.level))+'</small></div>'+(tri(id)?'<span class="steps">'+[1,2,3].map(p=>'<button data-id="'+id+'" data-p="'+p+'" aria-pressed="'+part(id,d,p)+'"'+(off?' disabled':'')+'>'+fa(p)+'</button>').join('')+'</span>':'')+'</div>'}).join('');
 h+='</section><section'+(tab==='month'?'':' hidden')+'>';
 h+='<h2>جدول ماه رجب</h2><div class="wrap"><table><tr><th>قرارها</th>';
 for(let i=1;i<=30;i++)h+='<th'+(i===t?' class="t"':'')+'>'+fa(i)+'</th>';
 h+='</tr>'+list.map(x=>{let r='<tr><th>'+x[1]+'</th>';for(let i=1;i<=30;i++){const off=x[0]==='ghosl'&&wd(i)!==5;r+='<td><button aria-label="'+x[1]+' '+i+'" data-id="'+x[0]+'" data-d="'+i+'" class="'+(off?'x':has(x[0],i)?'on':'')+'"'+(can(x[0],i)?'':' disabled')+'>'+(off?'':has(x[0],i)?'✓':tri(x[0])&&count(x[0],i)?fa(count(x[0],i)):'')+'</button></td>'}return r+'</tr>'}).join('')+'</table></div></section><img class="dome" src="dome.png" alt="">';
 m.innerHTML=h;
 const th=m.querySelectorAll('tr:first-child th')[Math.min(30,Math.max(1,t))],w=$('.wrap');if(tab==='month')w.scrollLeft+=th.getBoundingClientRect().left-w.getBoundingClientRect().left-w.clientWidth/3;
 $('#e').onclick=setup;$('#h').onclick=guide;
 if(t>30&&!endShown){endShown=true;pop('<p>خداحافظ ماه باران...<br>قبول باشه! الهی خدا نورت رو برات نگه داره.</p><p>اگر این برنامه برات کاربردی بود و دوست داری برای ماه‌های دیگر سه‌تاپ‌ هم طراحی و اجرا بشه، به @fenoon در ایتا کلمه «سه‌تاپ» رو ارسال کن. هر ویرایشی که به نظرت رسید که دوست داشتی انجام بشه، ‌می‌تونی همونجا برامون بنویسی.</p><p>علی‌یارت!</p><button class="p" id="z">بستن</button>');$('#z').onclick=close}}
m.addEventListener('click',e=>{const el=e.target.closest('[data-tab],[data-day],[data-id]');if(!el)return;const b=el.dataset;
 if(b.tab||b.day){if(b.tab)tab=b.tab;else home.d=+b.day;const y=scrollY;home();scrollTo(0,y)}else toggle(b.id,b.d?+b.d:home.d,+b.p||0)});
m.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('div[data-id]')){e.preventDefault();e.target.click()}});
let stamp='';const tick=()=>{const n=now(),s=n.d+':'+n.night;if(S.ready&&stamp&&s!==stamp&&$('.wrap'))home();stamp=s};setInterval(tick,3e4);document.addEventListener('visibilitychange',tick);
S.ready?home():splash();tick();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
">بستن</button>');
 $('#f').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.href=u;a.download='setap-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1e3)};
 $('#y').onclick=async()=>{if(await copyText(t))$('button#y').textContent='کپی شد'};$('#z').onclick=close}
function restore(){pop('<h2>بازیابی</h2><input type="file" id="f" accept=".json,application/json"><p>یا متن پشتیبان را اینجا بچسبان:</p><textarea rows="4"></textarea><button class="p" id="y">بازیابی</button><button id="z">بستن</button>');
 $('#f').onchange=async e=>{if(e.target.files[0])$('textarea').value=await e.target.files[0].text()};$('#z').onclick=close;
 $('#y').onclick=()=>{const rawTxt=$('textarea').value.trim();if(!rawTxt){alert('متن یا فایل پشتیبان خالی است.');return}
  let d;try{d=JSON.parse(rawTxt);if(!d||typeof d!=='object'||!d.done||typeof d.done!=='object'||Array.isArray(d.done))throw 0}catch(e){alert('این پشتیبان معتبر نیست.');return}
  if(confirm('اطلاعات فعلی جایگزین شود؟')){S=normState(Object.assign({},d,{ready:1,guide:1}));ok=true;save();close();home()}}}
function home(){
 const n=now(),t=n.d,list=mine();if(home.d===undefined||!can('noor',home.d)||home.last!==t)home.d=Math.min(30,Math.max(1,t));home.last=t;const d=home.d;
 const week=new Intl.DateTimeFormat('fa-IR',{weekday:'long',timeZone:'UTC'}).format(n.date);
 let h='<img class="logo" src="logo.png" alt="سه‌تاپ"><h2>'+(t<1?'ماه رجب هنوز شروع نشده':t>30?'ماه رجب تمام شد':(n.night?'شب ':'')+week+' '+fa(t)+' رجب · روز '+fa(t)+' جدول')+'</h2><button id="e">ویرایش</button><button id="h">راهنما</button><div>';
 h+='<div class="tabs"><button data-tab="day" class="'+(tab==='day'?'on':'')+'">ثبت روزانه</button><button data-tab="month" class="'+(tab==='month'?'on':'')+'">جدول کل ماه</button></div><section'+(tab==='day'?'':' hidden')+'><div class="days">';
 for(let i=1;i<=30;i++)h+='<button data-day="'+i+'" class="'+(i===d?'on':'')+'"'+(i<=t&&i>=t-3?'':' disabled')+'>'+fa(i)+'</button>';
 const n3=list.filter(x=>has(x[0],d)).length,all=list.filter(x=>x[0]!=='ghosl'||wd(d)===5).length;
 h+='</div><h2>روز '+fa(d)+': '+fa(n3)+' از '+fa(all)+' قرار انجام شد</h2>'+list.map(x=>{const id=x[0],off=!can(id,d),on=has(id,d),c=count(id,d);
  return'<div class="c'+(on?' done':'')+(off?' off':'')+'"'+(tri(id)?'':' role="button" tabindex="0" aria-pressed="'+on+'" data-id="'+id+'"')+'><span class="mark">'+(on?'✓':tri(id)&&c?fa(c):'')+'</span><div><b>'+x[1]+'</b><small>'+x[2]+' · '+(id==='ghosl'&&wd(d)!==5?'فقط روز جمعه':L(x[3],S.level))+'</small></div>'+(tri(id)?'<span class="steps">'+[1,2,3].map(p=>'<button data-id="'+id+'" data-p="'+p+'" aria-pressed="'+part(id,d,p)+'"'+(off?' disabled':'')+'>'+fa(p)+'</button>').join('')+'</span>':'')+'</div>'}).join('');
 h+='</section><section'+(tab==='month'?'':' hidden')+'>';
 h+='<h2>جدول ماه رجب</h2><div class="wrap"><table><tr><th>قرارها</th>';
 for(let i=1;i<=30;i++)h+='<th'+(i===t?' class="t"':'')+'>'+fa(i)+'</th>';
 h+='</tr>'+list.map(x=>{let r='<tr><th>'+x[1]+'</th>';for(let i=1;i<=30;i++){const off=x[0]==='ghosl'&&wd(i)!==5;r+='<td><button aria-label="'+x[1]+' '+i+'" data-id="'+x[0]+'" data-d="'+i+'" class="'+(off?'x':has(x[0],i)?'on':'')+'"'+(can(x[0],i)?'':' disabled')+'>'+(off?'':has(x[0],i)?'✓':tri(x[0])&&count(x[0],i)?fa(count(x[0],i)):'')+'</button></td>'}return r+'</tr>'}).join('')+'</table></div></section><img class="dome" src="dome.png" alt="">';
 m.innerHTML=h;
 const w=$('.wrap');
 if(tab==='month'&&w){
  if(monthScroll!==null){w.scrollLeft=monthScroll;monthScroll=null}
  else{const th=m.querySelectorAll('tr:first-child th')[Math.min(30,Math.max(1,t))];if(th)w.scrollLeft+=th.getBoundingClientRect().left-w.getBoundingClientRect().left-w.clientWidth/3}
 }
 $('#e').onclick=setup;$('#h').onclick=guide;
 if(t>30&&!endShown){endShown=true;pop('<p>خداحافظ ماه باران...<br>قبول باشه! الهی خدا نورت رو برات نگه داره.</p><p>اگر این برنامه برات کاربردی بود و دوست داری برای ماه‌های دیگر سه‌تاپ‌ هم طراحی و اجرا بشه، به @fenoon در ایتا کلمه «سه‌تاپ» رو ارسال کن. هر ویرایشی که به نظرت رسید که دوست داشتی انجام بشه، ‌می‌تونی همونجا برامون بنویسی.</p><p>علی‌یارت!</p><button class="p" id="z">بستن</button>');$('#z').onclick=close}}
m.addEventListener('click',e=>{const el=e.target.closest('[data-tab],[data-day],[data-id]');if(!el)return;const b=el.dataset;
 if(b.tab||b.day){if(b.tab){tab=b.tab;monthScroll=null}else home.d=+b.day;const y=scrollY;home();scrollTo(0,y)}else toggle(b.id,b.d?+b.d:home.d,+b.p||0)});
m.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('div[data-id]')){e.preventDefault();e.target.click()}});
let stamp='';const tick=()=>{const n=now(),s=n.d+':'+n.night;if(S.ready&&stamp&&s!==stamp&&$('.wrap'))home();stamp=s};setInterval(tick,3e4);document.addEventListener('visibilitychange',tick);
S.ready?home():splash();tick();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
"></textarea><button class="p" id="y">بازیابی</button><button id="z">بستن</button>');
 $('#f').onchange=async e=>$('textarea').value=await e.target.files[0].text();$('#z').onclick=close;
 $('#y').onclick=()=>{let d;try{d=JSON.parse($('textarea').value);if(!d.done||!Array.isArray(d.opt)||typeof d.done!=='object')throw 0}catch(e){alert('این پشتیبان معتبر نیست.');return}
  if(confirm('اطلاعات فعلی جایگزین شود؟')){S=Object.assign(S,d,{ready:1,guide:1});ok=true;save();close();home()}}}
function home(){
 const n=now(),t=n.d,list=mine();if(home.d===undefined||!can('noor',home.d)||home.last!==t)home.d=Math.min(30,Math.max(1,t));home.last=t;const d=home.d;
 const week=new Intl.DateTimeFormat('fa-IR',{weekday:'long',timeZone:'UTC'}).format(n.date);
 let h='<p style="margin:4px 0">هو المحبوب</p><h1>قرارهای هماهنگ سه‌تاپ</h1><p style="margin:4px 0">رجب المرجب ۱۴۴۸<br>'+(t<1?'ماه رجب هنوز شروع نشده':t>30?'ماه رجب تمام شد':(n.night?'شب ':'')+week+' '+fa(t)+' رجب · روز '+fa(t)+' جدول')+'</p><button id="e">ویرایش</button><button id="h">راهنما</button><div>';
 h+='<div class="tabs"><button data-tab="day" class="'+(tab==='day'?'on':'')+'">ثبت روزانه</button><button data-tab="month" class="'+(tab==='month'?'on':'')+'">جدول کل ماه</button></div><section'+(tab==='day'?'':' hidden')+'><div class="days">';
 for(let i=1;i<=30;i++)h+='<button data-day="'+i+'" class="'+(i===d?'on':'')+'"'+(i<=t&&i>=t-3?'':' disabled')+'>'+fa(i)+'</button>';
 const n3=list.filter(x=>has(x[0],d)).length,all=list.filter(x=>x[0]!=='ghosl'||wd(d)===5).length;
 h+='</div><h2 class="sum">روز '+fa(d)+': '+fa(n3)+' از '+fa(all)+' قرار انجام شد</h2>'+list.map(x=>{const id=x[0],off=!can(id,d),on=has(id,d),c=count(id,d);
  return'<div class="c'+(on?' done':'')+(off?' off':'')+'"'+(tri(id)?'':' role="button" tabindex="0" aria-pressed="'+on+'" data-id="'+id+'"')+'><span class="mark">'+(on?'✓':tri(id)&&c?fa(c):'')+'</span><div><b>'+x[1]+'</b><small>'+x[2]+'</small><small>'+(id==='ghosl'&&wd(d)!==5?'فقط روز جمعه':L(x[3],S.level))+'</small></div>'+(tri(id)?'<span class="steps">'+[1,2,3].map(p=>'<button data-id="'+id+'" data-p="'+p+'" aria-pressed="'+part(id,d,p)+'"'+(off?' disabled':'')+'>'+fa(p)+'</button>').join('')+'</span>':'')+'</div>'}).join('');
 h+='</section><section'+(tab==='month'?'':' hidden')+'>';
 h+='<h2>جدول ماه رجب</h2><div class="wrap"><table><tr><th>قرارها</th>';
 for(let i=1;i<=30;i++)h+='<th'+(i===t?' class="t"':'')+'>'+fa(i)+'</th>';
 h+='</tr>'+list.map(x=>{let r='<tr><th>'+x[1]+'</th>';for(let i=1;i<=30;i++){const off=x[0]==='ghosl'&&wd(i)!==5;r+='<td><button aria-label="'+x[1]+' '+i+'" data-id="'+x[0]+'" data-d="'+i+'" class="'+(off?'x':has(x[0],i)?'on':'')+'"'+(can(x[0],i)?'':' disabled')+'>'+(off?'':has(x[0],i)?'✓':tri(x[0])&&count(x[0],i)?fa(count(x[0],i)):'')+'</button></td>'}return r+'</tr>'}).join('')+'</table></div></section><img class="dome" src="dome.png" alt="">';
 m.innerHTML=h;
 const th=m.querySelectorAll('tr:first-child th')[Math.min(30,Math.max(1,t))],w=$('.wrap');if(tab==='month')w.scrollLeft+=th.getBoundingClientRect().left-w.getBoundingClientRect().left-w.clientWidth/3;
 $('#e').onclick=setup;$('#h').onclick=guide;
 if(t>30&&!endShown){endShown=true;pop('<p>خداحافظ ماه باران...<br>قبول باشه! الهی خدا نورت رو برات نگه داره.</p><p>اگر این برنامه برات کاربردی بود و دوست داری برای ماه‌های دیگر سه‌تاپ‌ هم طراحی و اجرا بشه، به @fenoon در ایتا کلمه «سه‌تاپ» رو ارسال کن. هر ویرایشی که به نظرت رسید که دوست داشتی انجام بشه، ‌می‌تونی همونجا برامون بنویسی.</p><p>علی‌یارت!</p><button class="p" id="z">بستن</button>');$('#z').onclick=close}}
m.addEventListener('click',e=>{const el=e.target.closest('[data-tab],[data-day],[data-id]');if(!el)return;const b=el.dataset;
 if(b.tab||b.day){if(b.tab)tab=b.tab;else home.d=+b.day;const y=scrollY;home();scrollTo(0,y)}else toggle(b.id,b.d?+b.d:home.d,+b.p||0)});
m.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('div[data-id]')){e.preventDefault();e.target.click()}});
let stamp='';const tick=()=>{const n=now(),s=n.d+':'+n.night;if(S.ready&&stamp&&s!==stamp&&$('.wrap'))home();stamp=s};setInterval(tick,3e4);document.addEventListener('visibilitychange',tick);
if(S.ready)home();else{setup()}tick();
setTimeout(()=>{$('#sp').remove();if(!S.guide)guide()},800);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
