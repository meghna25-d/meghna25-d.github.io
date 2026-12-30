{
// Every <article class="case"> in index.html is one project page.
// The home page list, page switching and "next project" links are built from them.
const $=(s,r=document)=>r.querySelector(s), home=$('#home'), cases=[...document.querySelectorAll('article.case')];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const list=$('#projects-list');
for(const g of [...new Set(cases.map(c=>c.dataset.group))]){
  const items=cases.filter(c=>c.dataset.group===g);
  if(!items.length)continue;
  list.append(el('h3','grp',g));
  for(const c of items){
    const a=el('div','row'),h=el('h3'),k=el('a','',c.dataset.title);k.href='#'+c.id;h.append(k);
    const f=el('div','fig',c.dataset.fig);f.append(el('small','',c.dataset.figlabel));
    const d=el('div');d.append(h,el('p','',c.dataset.blurb));
    if(c.dataset.tags){const u=el('ul','tags');u.setAttribute('aria-label','Tools and methods');u.append(...c.dataset.tags.split(', ').map(x=>el('li','',x)));d.append(u)}
    if(c.dataset.link){const o=el('a','out',c.dataset.linklabel);o.href=c.dataset.link;d.append(o)}
    const i=el('i','','→');i.setAttribute('aria-hidden','true');a.append(f,d,i);list.append(a);
  }
}
cases.forEach((c,i)=>{
  const n=cases[(i+1)%cases.length],w=el('div','next'),b=el('a','btn o','All projects'),x=el('a','btn','Next: '+n.dataset.title);
  b.href='#projects';x.href='#'+n.id;w.append(b,x);$('.body',c).append(w);
});
const base=document.title;
function route(){
  const id=location.hash.slice(1),t=id&&document.getElementById(id),c=t&&t.closest('article.case');
  home.hidden=!!c;cases.forEach(k=>k.hidden=k!==c);
  document.title=c?c.dataset.title+' | Meghna Prakash':base;
  if(c&&t===c||!t||t===home)scrollTo({top:0,behavior:'instant'});else t.scrollIntoView({behavior:'instant'});
}
addEventListener('hashchange',route);route();

// Illustrative readiness tracker on the ISO page. Sample data only.
const today=14, rows=[
 ['Confirm audit scope and session schedule','Management',30,'Closed','Published schedule'],
 ['Procedure matches current practice','Production',21,'Closed','Approved revision'],
 ['Close actions from site inspection','Warehouse',18,'Open','Photos and sign-off'],
 ['Review access to controlled documents','IT',16,'Open','Access list'],
 ['Attach training records for new starters','HR',12,'Evidence needed','Training log'],
 ['Update waste handling procedure','Production',10,'In review','Draft revision'],
 ['Complete internal audit report','Management',9,'In review','Internal audit report'],
 ['Attach emergency drill record','Facilities',7,'Evidence needed','Drill record'],
 ['Rehearse audit session with owners','All functions',4,'Open','Attendance list']
].map(([item,fn,due,s,ev])=>({item,fn,due,ev,s:s!=='Closed'&&due>today?'Overdue':s}));
const tb=$('#trk-rows'),fb=$('#trk-filters'),n=s=>rows.filter(r=>r.s===s).length;
function draw(f){
  tb.replaceChildren(...rows.filter(r=>f==='All'||r.s===f).map(r=>{
    const tr=el('tr'),cell=(l,v,c)=>{const d=el('td',c,v);d.dataset.l=l;return d};
    const st=el('td');st.dataset.l='Status';st.append(el('span','st '+r.s.split(' ')[0],r.s));
    tr.append(el('th','',r.item),cell('Owner',r.fn==='All functions'?'Function leads':r.fn+' lead'),cell('Due',r.due+' days before audit'),cell('Evidence',r.ev),st);return tr}));
  for(const b of fb.children)b.setAttribute('aria-pressed',b.dataset.f===f);
}
for(const f of ['All','Overdue','Evidence needed','In review','Closed']){
  const b=el('button','',f+' ('+(f==='All'?rows.length:n(f))+')');b.type='button';b.dataset.f=f;b.onclick=()=>draw(f);fb.append(b);
}
draw('All');
const mail=$('#trk-mail'),p=(a,t)=>{const e=el('p'),b=el('b','',a+' ');e.append(b,t);mail.append(e)};
const late=rows.filter(r=>r.s==='Overdue'),soon=rows.filter(r=>r.s!=='Closed'&&r.due<=today&&r.due>=today-7),ls=x=>x.map(r=>r.item+' ('+r.fn+' lead)').join('; ')+'.';
p('Subject:','ISO audit readiness: Amber, '+today+' days to audit');
p('Status: Amber.',n('Closed')+' of '+rows.length+' items closed, '+late.length+' overdue, '+soon.length+' due this week.');
p('Needs attention:',ls(late));
p('Due this week:',ls(soon));
p('Risk:','If the site inspection actions stay open, the auditor may see gaps we have already found but not fixed.');
p('Decision needed:','Warehouse and IT leads to confirm new dates by Wednesday. Anything without a date goes to the Country Head.');
}
