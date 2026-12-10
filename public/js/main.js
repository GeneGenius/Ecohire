{
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
// Business contact details used by the quotation form
const WHATSAPP='26879933223',EMAIL='kaeloinvestments@gmail.com';
let qty=3,region='Manzini';
const s=$('scene'),plural=(n,w)=>n+' '+w+(n===1?'':'s');
const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight;if(!W)return;
  const small=W<600,g=H*.74,hill=(y,a,f,p)=>{let d=`M0 ${H}`;for(let i=0;i<=40;i++){const x=i/40;d+=`L${x*W} ${y-a*Math.sin(x*5.2+p)-a*.45*Math.sin(x*11+p*2)}`}return `<path d="${d}L${W} ${H}Z" fill="${f}"/>`};
  let o=`<circle cx="${W*.8}" cy="${H*.34}" r="${H*.19}" fill="var(--sun)"/>`+hill(H*.56,H*.09,'var(--h1)',.6);
  const ch=H*(small?.62:.66),th=H*.27;
  o+=`<use href="#crane" x="${W*.97-ch*.73}" y="${H*.68-ch}" width="${ch*.73}" height="${ch}"/>`;
  o+=hill(H*.67,H*.05,'var(--h2)',2.4);
  o+=`<use href="#tent" x="${W*(small?.02:.06)}" y="${H*.72-th}" width="${th*1.83}" height="${th}"/>`;
  o+=`<path d="M0 ${g-H*.02}Q${W/2} ${g-H*.07} ${W} ${g-H*.02}V${H}H0Z" fill="var(--h3)"/>`;
  const rows=qty<=(small?5:12)?1:qty<=(small?16:30)?2:3,per=Math.ceil(qty/rows);
  const uw=Math.min(H*.31,W*.9/(per*1.14)),uh=uw*2,base=H*.93;
  for(let r=rows-1;r>=0;r--){
    const n=r===rows-1?qty-per*(rows-1):per,y=base-r*Math.min(uh*.42,H*.15),k=uw*1.14,x0=(W-n*k)/2+(k-uw)/2;
    for(let i=0;i<n;i++){const x=x0+i*k;o+=`<path d="M${x+uw*.1} ${y}h${uw*.85}l${uw*.28} ${-uw*.1}h${-uw*.8}z" fill="#06261c" opacity=".45"/><use href="#unit" x="${x}" y="${y-uh}" width="${uw}" height="${uh}"/>`}
  }
  s.innerHTML=o;
};
const ro=new ResizeObserver(draw);ro.observe(s);
const now=new Date(),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
$('date').min=iso(now);
const v=id=>$(id).value.trim();
const nice=d=>{if(!d)return'';const[a,b,c]=d.split('-').map(Number);return new Date(a,b-1,c).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})};
const rowsOf=()=>[['Toilets',plural(qty,'unit')],['Location',[v('place'),region].filter(Boolean).join(', ')],['Project',v('type')],['Delivery date',nice(v('date'))],['Rental period',+v('len')>0?plural(+v('len'),v('per')):''],['People',v('people')],['Servicing',v('serv')]];
const message=()=>['Hello Eco-Hire Solutions, I would like a quotation.','',...[['Name',v('name')],['Company',v('company')],['Phone',v('phone')],['Email',v('email')],...rowsOf()].filter(r=>r[1]).map(r=>r[0]+': '+r[1])].join('\n');
const update=()=>{
  all('[data-units]').forEach(e=>e.textContent=plural(qty,'unit'));
  $('sum').replaceChildren(...rowsOf().filter((r,i)=>r[1]||i===3).map(([a,b])=>{const d=document.createElement('div'),t=document.createElement('dt'),e=document.createElement('dd');t.textContent=a;e.textContent=b||'Not chosen yet';d.append(t,e);return d}));
  const m=encodeURIComponent(message());
  $('wa').href=`https://wa.me/${WHATSAPP}?text=${m}`;
  $('em').href=`mailto:${EMAIL}?subject=${encodeURIComponent('Quotation request: '+plural(qty,'unit')+', '+region)}&body=${m.replace(/%0A/g,'%0D%0A')}`;
};
const setQty=(n,from)=>{qty=Math.max(1,Math.min(50,Math.round(n)||1));all('[data-qty]').forEach(i=>{if(i!==from)i.value=qty});draw();update()};
all('.step button').forEach(b=>b.addEventListener('click',()=>setQty(qty+ +b.dataset.d)));
all('[data-qty]').forEach(i=>{i.addEventListener('input',()=>{if(i.value)setQty(+i.value,i)});i.addEventListener('change',()=>setQty(+i.value))});
all('[data-region]').forEach(e=>e.addEventListener('change',()=>{region=e.value;all('[data-region]').forEach(x=>x.value=region);update()}));
const rules={name:x=>x?'':'Enter your name',phone:x=>x.replace(/\D/g,'').length>=8?'':'Enter a phone number with at least 8 digits',email:x=>!x||/^\S+@\S+\.\S+$/.test(x)?'':'Check the email address',place:x=>x?'':'Enter the town, area or venue',date:x=>!x?'Choose a delivery date':x<iso(new Date())?'Choose today or a later date':'',len:x=>+x>=1?'':'Enter 1 or more',people:x=>+x>=1&&Number.isInteger(+x)?'':'Enter how many people will use the units'};
const check=id=>{const e=rules[id](v(id));$('e-'+id).textContent=e;$(id).setAttribute('aria-invalid',!!e);$(id).setAttribute('aria-describedby','e-'+id);return !e};
const valid=()=>{const bad=Object.keys(rules).filter(id=>!check(id));if(bad.length){$('done').textContent='A few details are missing. They are marked in the form.';$(bad[0]).focus()}return !bad.length};
$('form').addEventListener('input',e=>{if(rules[e.target.id]&&e.target.getAttribute('aria-invalid')==='true')check(e.target.id);$('done').textContent='';update()});
$('form').addEventListener('submit',e=>{e.preventDefault();valid()});
$('wa').addEventListener('click',e=>{if(!valid())return e.preventDefault();$('done').textContent='Your request is ready in WhatsApp. Press send there so it reaches us.'});
$('em').addEventListener('click',e=>{if(!valid())return e.preventDefault();$('done').textContent='Your request is ready in your email app. Press send there so it reaches us. If nothing opened, copy the request and email it to '+EMAIL+'.'});
$('cp').addEventListener('click',async()=>{if(!valid())return;try{await navigator.clipboard.writeText(message());$('done').textContent='Copied. Paste it into a message to +268 7993 3223 or '+EMAIL+'.'}catch{$('done').textContent='Copying is blocked in this browser. Use WhatsApp or email instead.'}});
update();
}
