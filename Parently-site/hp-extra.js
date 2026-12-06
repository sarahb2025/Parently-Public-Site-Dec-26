/* Hey Parently pre-launch: floating star, pre-launch answers, message the team, share Parently.
   Messages and waitlist go to GHL: workflow "Parently | Waitlist inbound webhook (website)" (form=question for messages). */
(()=>{
const HOOK='https://services.leadconnectorhq.com/hooks/0G1q3az6pgxch6abG2iE/webhook-trigger/94350aa8-36d3-4238-bc03-d5734486cb20';
const r=document.getElementById('hp');if(!r)return;
const BIZ=!!document.getElementById('bwl');
const ORIGIN=location.origin.startsWith('http')?location.origin:'https://parently.ai';
const URL_PARENTS=ORIGIN+'/families.html#join',URL_BIZ=ORIGIN+'/index.html#claim';
const SHARE={
 parents:{title:'Parently for parents',text:'Parently brings school emails, group chats, invites and the family calendar into one place. It’s free for parents. Join the waitlist:',url:URL_PARENTS},
 biz:{title:'Parently Business',text:'Parently Business puts your page, bookings, payments and parent messages in one place, and connects you with local families. Join the waitlist:',url:URL_BIZ}
};

/* pre-launch answers */
const A_BIZ=[
 ['How is it different?','Most businesses juggle WhatsApp groups, Messenger, email, spreadsheets and a booking app. Parently puts your page, bookings, payments and parent messages in one place, and it connects you with parents already using Parently, so new families can find you.',['different','difference','compare','versus','vs']],
 ['Why is it better?','One login instead of five apps, one inbox for every parent, payments that chase themselves, and a free page that local parents can find. Less admin for you, and an easier experience for your families.',['better','why should','worth it','benefit','benefits']],
 ['Who is it for?','Any business, club or organisation families rely on: swim schools, coaches, tutors, dance studios, sports clubs, camps, kids’ shops and early learning. One location or several.',['who is it for','who is parently for','for me','suit','type of business','is it for']],
 ['What can it do?','Your business page, classes and bookings, attendance, payments and invoices, one inbox for parent messages, team access and a shop. Hey Parently, the built-in assistant, drafts updates and keeps you on track. Nothing sends until you approve it.',['what can','what does it do','features','feature','what is parently']],
 ['What does it cost?','Your business page is free. Paid plans are $25, $49 and $99 a month. Payments through Parently have a fee of 5%, 3% or 1% based on what you bill each month (1% once you bill $5,000+). Your payment provider’s own fees still apply.',['cost','costs','price','pricing','fee','fees','how much','free','plans']],
 ['Is there a commitment?','No. Joining the waitlist is free and doesn’t commit you to anything. Your business page stays free, you only choose a paid plan if and when you want payments or bookings, and you can cancel a paid plan any time.',['commit','commitment','contract','lock','cancel','tie']],
 ['How long is setup?','About two minutes to set up your page. Then send us what you have, like family lists, timetables, prices and your logo, as a spreadsheet, a photo or an export, and we’ll set it up for you.',['setup','set up','onboard','onboarding','how long','get started']],
 ['When do you launch?','Parently Business opens to businesses early in 2027. Join the waitlist now and we’ll let you know as soon as it’s ready.',['when','launch','go live','available','release','launch date']],
 ['Can I keep what I use now?','Yes. Bring your families in from a spreadsheet, a photo of a list or your old system, connect your existing calendar, and take payments through Stripe, Square or PayPal.',['keep','current','existing','already use','import','migrate','stripe','square','paypal','calendar','my tools']],
 ['What about my data?','Parently is an Australian company. You only see a family’s details once they enrol, book or connect with you, and hearts and saves on your page show as a count, never as names.',['data','privacy','private','secure','security','australian']],
 ['How much time will it save?','The time you spend chasing payments, answering the same questions and keeping group chats and spreadsheets in sync. Reminders, payment chasing and updates happen in one place, so you get that time back. Any figures in our calculator are estimates only, and your results will vary.',['time','save','saving','hours','admin time']]
];
const A_PAR=[
 ['How is it different?','Parently isn’t another app to check. It pulls school emails, group chats, invites and club apps into one place, and turns them into one family calendar and to-do list.',['different','difference','compare','versus','vs']],
 ['Why is it better?','Forward an email or snap a note and Parently pulls out the dates and to-dos for you. One calendar, one inbox, and everyone in the family on the same page.',['better','why should','worth it','benefit','benefits']],
 ['Who is it for?','Busy parents and carers, and the people who help them, like a partner, grandparent or nanny you add as a Copilot.',['who is it for','who is parently for','for me','suit','is it for']],
 ['What can it do?','Keep the family calendar, catch up on what changed, plan parties and play dates with RSVPs, chip in for gifts, find and follow local classes, and message in one inbox.',['what can','what does it do','features','feature','what is parently']],
 ['What does it cost?','Parently is free for parents.',['cost','costs','price','pricing','fee','how much','free']],
 ['Is there a commitment?','None. Joining the waitlist is free and Parently is free for parents.',['commit','commitment','contract','lock','cancel','tie']],
 ['How long is setup?','A couple of minutes. Sign up with your mobile, add your family, then add your first thing.',['setup','set up','how long','sign up','get started']],
 ['When do you launch?','Parently launches early in 2027 on iPhone, Android and the web. Join the waitlist and we’ll let you know as soon as you can start.',['when','launch','go live','available','release','launch date']],
 ['Can I keep what I use now?','Yes. Parently syncs with Google, Outlook and Apple calendars, and you can forward emails or snap invites and notes from wherever they arrive.',['keep','current','existing','already use','google','outlook','apple calendar','calendar','whatsapp','sync']],
 ['What about my data?','Parently is an Australian company. Businesses only see your family’s details once you enrol, book or connect with them, and nothing saves from an email or photo until you check it and tap.',['data','privacy','private','secure','security','australian']],
 ['How much time will it save?','The time spent digging through emails, group chats and notes for dates and to-dos. Parently does the sorting, so you check and tap instead.',['time','save','saving','hours']]
];
const ANS=BIZ?A_BIZ:A_PAR;

/* styles */
const css=`.hp.hp-float{position:fixed;right:22px;bottom:22px;z-index:80;margin:0}
.hp.hp-float .hp-panel{top:auto;bottom:66px;right:0;width:360px}
.hp.hp-float .hp-log{max-height:min(46vh,360px)}
.hp.hp-float .hp-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-top:4px;padding-bottom:12px}.hp.hp-float .hp-chips::-webkit-scrollbar{display:none}.hp.hp-float .hp-chips button{flex:none;white-space:nowrap}
.hp-more{display:block;margin-top:6px;border:0;background:none;padding:0;font:500 12.5px 'Poppins',sans-serif;color:#4f59d6;cursor:pointer;text-decoration:underline}
.hp-chips button.alt{background:#4f59d6;color:#fff;border-color:#4f59d6}
.hp-msg .hp-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hp-msg .hp-acts button{border:1px solid #e2e3ef;background:#fff;border-radius:999px;padding:5px 11px;font:500 13px 'Poppins',sans-serif;color:#4f59d6;cursor:pointer}
.hp-mf{display:grid;gap:8px;margin-top:8px}
.hp-mf input,.hp-mf textarea{width:100%;min-height:40px;border:1.5px solid #e2e3ef;border-radius:10px;padding:8px 10px;font:14px 'Poppins',sans-serif;color:#1a1a2e;background:#fff;resize:vertical}
.hp-mf textarea{min-height:72px}
.hp-mf button{min-height:40px;border:0;border-radius:10px;background:#4f59d6;color:#fff;font:600 14px 'Poppins',sans-serif;cursor:pointer}
.hp-mf .hp-err{font-size:12px;color:#b91c1c;margin:0}
.hp-share{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;margin:22px auto 0;font-size:15px;color:#4a4b57}
.hp-share button{border:1.5px solid #c9ccf3;background:#fff;border-radius:999px;padding:9px 16px;font:600 14px 'Poppins',sans-serif;color:#4f59d6;cursor:pointer}
.hp-share button:hover{background:#eef0fd}
.hp-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#1a1a2e;color:#fff;font:500 14px 'Poppins',sans-serif;padding:10px 16px;border-radius:999px;z-index:90}
@media(max-width:820px){.hp.hp-float{right:14px;bottom:${BIZ?'88px':'18px'}}}
@media(max-width:560px){.hp.hp-float .hp-panel{position:fixed;left:12px;right:12px;bottom:${BIZ?'154px':'84px'};width:auto;max-width:none}.hp.hp-float .hp-fab,.hp.hp-float .hp-fab .hp-star{width:48px;height:48px}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* float the star */
document.body.appendChild(r);r.classList.add('hp-float');

const log=r.querySelector('.hp-log'),inp=r.querySelector('#hp-in'),chips=r.querySelector('.hp-chips');
const first=log.querySelector('.hp-msg.bot');if(first)first.textContent=BIZ?'Hi! Ask me anything about Parently Business before we launch, or send the team a message.':'Hi! Ask me anything about Parently before we launch, or send the team a message.';
const add=(txt,who)=>{const p=document.createElement('p');p.className='hp-msg '+who;p.dataset.mine=1;p.textContent=txt;log.appendChild(p);log.scrollTop=log.scrollHeight;return p;};
const acts=(p,list)=>{const d=document.createElement('div');d.className='hp-acts';list.forEach(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;d.appendChild(b)});p.appendChild(d);log.scrollTop=log.scrollHeight;};
const close=()=>{r.querySelector('.hp-panel').hidden=true;r.querySelector('.hp-fab').setAttribute('aria-expanded','false');};
const toast=t=>{const d=document.createElement('div');d.className='hp-toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600);};

/* share */
const share=async k=>{const s=SHARE[k];try{if(navigator.share){await navigator.share({title:s.title,text:s.text,url:s.url});return;}}catch(e){if(e&&e.name==='AbortError')return;}
 try{await navigator.clipboard.writeText(s.text+' '+s.url);toast('Link copied. Paste it anywhere to share.');}catch(_){window.open('mailto:?subject='+encodeURIComponent(s.title)+'&body='+encodeURIComponent(s.text+' '+s.url));}};
const shareActs=()=>BIZ?[['Share with your families',()=>share('parents')],['Share with another business',()=>share('biz')]]:[['Share with a business you use',()=>share('biz')],['Share with a parent',()=>share('parents')]];

/* message the team */
let lastQ='';
const msgForm=()=>{const p=add('Leave your details and the team will reply by email.','bot');const f=document.createElement('form');f.className='hp-mf';f.noValidate=true;
 f.innerHTML='<input name="first_name" placeholder="First name" autocomplete="given-name" aria-label="First name"><input name="email" type="email" placeholder="Email" autocomplete="email" aria-label="Email"><textarea name="message" placeholder="Your message" aria-label="Your message"></textarea><p class="hp-err" hidden></p><button type="submit">Send to the team</button>';
 f.message.value=lastQ;const tr=addTrap(f);p.appendChild(f);log.scrollTop=log.scrollHeight;f.first_name.focus();
 f.addEventListener('submit',async e=>{e.preventDefault();if(tr&&tr.value){f.remove();add('Thanks, your message is with the team.','bot');return;}const d=Object.fromEntries(new FormData(f));const er=f.querySelector('.hp-err');
  if(!d.first_name.trim()||!/^\S+@\S+\.\S+$/.test(d.email)||!d.message.trim()){er.hidden=false;er.textContent='Add your name, a valid email and a message.';return;}
  d.form='question';d.source=BIZ?'business-page':'parents-page';d.page=location.pathname;
  f.querySelector('button').disabled=true;
  try{await fetch(HOOK,{method:'POST',mode:'no-cors',body:new URLSearchParams(d)});f.remove();add('Thanks '+d.first_name.trim()+', your message is with the team. We’ll reply by email.','bot');}
  catch(_){er.hidden=false;er.textContent='Something went wrong. Please try again, or email hello@parently.ai.';f.querySelector('button').disabled=false;}
 });};

const answer=(q,a)=>{add(q,'me');setTimeout(()=>{add(a,'bot');},300);};
const joinWl=()=>{close();const t=document.getElementById(BIZ?'claim':'join');if(t)t.scrollIntoView({behavior:'smooth'});};

/* chips */
chips.innerHTML='';
const chip=(t,f,alt)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(alt)b.className='alt';b.addEventListener('click',f);chips.appendChild(b);};
chip('Message the team',()=>{lastQ='';add('I’d like to message the team','me');setTimeout(msgForm,300);},true);
ANS.forEach(([q,a])=>chip(q,()=>answer(q,a)));
chip('Join the waitlist',joinWl);
chip('Share Parently',()=>{add('Share Parently','me');setTimeout(()=>acts(add('Thanks for spreading the word! Who would you like to share it with?','bot'),shareActs()),300);});

/* typed questions: pre-launch topics first, then the original answers */
const norm=s=>' '+s.toLowerCase().replace(/[^a-z0-9$ ]/g,' ').replace(/\s+/g,' ')+' ';
const match=q=>{const n=norm(q);let best=null,bs=0;ANS.forEach(([,a,kw])=>{const s=kw.filter(k=>n.includes(' '+k+' ')||(k.includes(' ')&&n.includes(k))).length;if(s>bs){bs=s;best=a}});return best;};
r.querySelector('.hp-form').addEventListener('submit',e=>{const q=inp.value.trim();lastQ=q;if(!q)return;
 if(/message|contact|talk to|speak to|human|someone|email you|call/i.test(q)){e.preventDefault();e.stopImmediatePropagation();inp.value='';add(q,'me');setTimeout(msgForm,300);return;}
 if(/share|invite|tell (a|my)/i.test(q)){e.preventDefault();e.stopImmediatePropagation();inp.value='';add(q,'me');setTimeout(()=>acts(add('Who would you like to share Parently with?','bot'),shareActs()),300);return;}
 const a=match(q);if(a){e.preventDefault();e.stopImmediatePropagation();inp.value='';answer(q,a);}
},true);

/* when the original assistant doesn't know, offer to message the team */
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1||!n.classList.contains('bot')||n.dataset.mine||n.dataset.done)return;n.dataset.done=1;if(/not sure about that one/i.test(n.textContent)){n.textContent='I’m not sure about that one yet. Send it to the team and we’ll reply by email.';acts(n,[['Message the team',msgForm]]);}else{const b=document.createElement('button');b.type='button';b.className='hp-more';b.textContent='Not what you asked? Message the team';b.onclick=msgForm;n.appendChild(b);}}))).observe(log,{childList:true});

/* spam trap: a hidden field people never see; bots fill it in and get a fake success */
const trapCss=document.createElement('style');trapCss.textContent='.hp-trap{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}';document.head.appendChild(trapCss);
const addTrap=f=>{if(!f||f.querySelector('.hp-trap'))return null;const i=document.createElement('input');i.className='hp-trap';i.type='text';i.tabIndex=-1;i.autocomplete='off';i.setAttribute('aria-hidden','true');i.placeholder='Company website';f.appendChild(i);return i;};
['bwl','pwl'].forEach(id=>{const f=document.getElementById(id);const i=addTrap(f);if(!i)return;
 f.addEventListener('submit',e=>{if(i.value){e.preventDefault();e.stopImmediatePropagation();f.querySelectorAll('.fld,button,.wl-legal').forEach(x=>x.hidden=true);const m=f.querySelector('.wl-msg');if(m)m.textContent='You’re on the list. We’ll be in touch before launch.';}},true);});
/* share CTA under the waitlist */
const wl=document.getElementById(BIZ?'bwl':'pwl');
if(wl){const d=document.createElement('div');d.className='hp-share';const s=document.createElement('span');s.textContent=BIZ?'Know someone who’d use Parently?':'Help us bring your family’s businesses on board.';d.appendChild(s);
 shareActs().forEach(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;d.appendChild(b)});wl.after(d);}
})();
