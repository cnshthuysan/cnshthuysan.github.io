{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const CD={benh:'Vắc-xin và bệnh trên cá',nrf2:'Cá ngựa vằn và Keap1–Nrf2',tom:'Sức khỏe tôm',visinh:'Vi sinh có lợi',giong:'Cá cảnh, giống và thức ăn sống',moitruong:'Môi trường nước',khac:'Hợp tác khác'};
const LOAI=['Hội nghị','Hội thảo','Nghiên cứu','Đào tạo','Giải thưởng, bằng cấp','Hoạt động khác'];
const LA=/\b(Edwardsiella (?:ictaluri|tarda)|Aeromonas (?:hydrophila|dhakensis|schubertii)|Aeromonas|Flavobacterium psychrophilum|Onco?rhynchus mykiss|Onchorynchus mykiss|Pangasi(?:us|anodon) hypophthalmus|Pangasius|Danio rerio|Oreochromis niloticus|Oreochromis|Vibrio (?:harveyi|parahaemolyticus)|Vibrio|Streptococcus agalactiae|Bacillus (?:amyloliquefaciens|subtilis)|Bacillus|Lactobacillus plantarum|Lactobacillus|Litopenaeus vannamei|Palinuridae homarus|Moina (?:micrura|macrocopa)|Moina|Daphnia magna|Pterophyllum (?:altum|scalare)|Melanotaenia parkinsoni|Oryzias curvinotus|Enterobacter cloacae|Enterococcus faecalis|Escherichia coli|Helicteres hirsuta|Ehretia acuminata|Wolffia globosa|Phyllanthus amarus|Smilax glabra|Panax vietnamensis|Rosa rusoga|Kaempferia parviflora|Pleurotus|Chlorella|Microcystis|Azadirachta indica|Bouea macrophylla|Spirulina platensis|Lates calcarifer|Cucumis sativus|Aloe vera|Channa|Streptomyces|Tilapia tilapinevirus|in vitro|in silico|wzz|aroA|purA|keap1[ab]?)(?![\w-])/g;
const ten=t=>esc(t).replace(LA,'<em>$1</em>'),nam=p=>p.n.slice(0,4),so2=n=>n.length>4?n.slice(5,7)+'/'+n.slice(0,4):n;
const bo=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const chuan=s=>bo(s).replace(/[^a-z0-9]+/g,' ').trim();
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt())>>>0;return'goc-'+h.toString(36)};
const tacGia=a=>a.length>7?a.slice(0,6).join(', ')+' và cộng sự':a.join(', ');
const lien=p=>/^https:\/\//.test(p.u)?`<a href="${esc(p.u)}" target="_blank" rel="noopener">${ten(p.t)}</a>`:ten(p.t);
const anhOk=a=>(Array.isArray(a)?a:[]).filter(x=>typeof x=='string'&&/^(anh\/[\w-]+\.(jpg|png)|[\w-]+)$/.test(x)),anhUrl=x=>x.startsWith('anh/')?x:'/_blob/'+x;

/* Dữ liệu = danh sách gốc trong tệp + phần mọi người cập nhật trong kho chung (cùng mã thì bản trong kho thay bản gốc) */
const goc=(ds,f)=>(ds||[]).map(p=>f({...p,id:hash(p.n+p.t)}));
const chuanBai=p=>({id:p.id,n:/^\d{4}(-\d\d)?$/.test(p.n)?p.n:'0000',t:String(p.t||''),tg:(Array.isArray(p.tg)?p.tg:[]).map(String),o:String(p.o||''),cd:CD[p.cd]?p.cd:'khac',l:p.l=='qt'?'qt':'vn',u:String(p.u||''),at:+p.at||0});
const chuanHd=p=>({id:p.id,n:/^\d{4}(-\d\d)?$/.test(p.n)?p.n:'0000',loai:LOAI.includes(p.loai)?p.loai:'',t:String(p.t||''),m:String(p.m||''),u:String(p.u||''),anh:anhOk(p.anh),at:+p.at||0});
const chuanQt=p=>({id:p.id,n:'0000',t:String(p.t||''),m:String(p.m||''),ai:String(p.ai||''),u:'',at:+p.at||0});
const G={congBo:goc(window.CONG_BO,chuanBai),hoatDong:goc(window.HOAT_DONG,chuanHd),quyTrinh:goc(window.QUY_TRINH,chuanQt)},F={congBo:chuanBai,hoatDong:chuanHd,quyTrinh:chuanQt},kho={congBo:new Map,hoatDong:new Map,quyTrinh:new Map};
const khoa=p=>(p.n.length==4?p.n+'-00':p.n)+String(p.at).padStart(14,'0');
const gop=c=>{const m=new Map(G[c].map(p=>[p.id,p]));kho[c].forEach((d,id)=>d.xoa?m.delete(id):m.set(id,F[c]({...d,id})));return[...m.values()].sort((a,b)=>khoa(a)<khoa(b)?1:khoa(a)>khoa(b)?-1:0)};

let P=[],H=[],Q=[],chon='',so=12,soHd=8,db=null,assets=null,duocGhi=false;
const nutSua=(c,id)=>duocGhi?`<button class="sua" type="button" data-sua="${c}" data-id="${esc(id)}">Sửa</button>`:'';
function veBai(){
  P=gop('congBo');P.forEach(p=>p.k=bo([p.t,p.tg.join(' '),p.o,p.n].join(' ')));
  $('moi').innerHTML=P.filter(p=>p.u&&p.cd!='khac').slice(0,3).map(p=>`<li><a href="${esc(/^https:/.test(p.u)?p.u:'#cong-bo')}" target="_blank" rel="noopener"><time>${p.n.length>4?'Tháng '+ +p.n.slice(5)+'/'+nam(p):nam(p)}</time><h3>${ten(p.t)}</h3><p class="mo">${esc(p.o)}</p></a></li>`).join('');
  $('tong').textContent=P.length+' công bố khoa học';
  document.querySelectorAll('[data-cd]').forEach(b=>b.textContent=`Xem ${P.filter(p=>p.cd==b.dataset.cd).length} bài`);
  const ys=P.map(p=>+nam(p)).filter(y=>y>1980),d=(y,l)=>P.filter(p=>nam(p)==y&&p.l==l).length,y0=Math.min(...ys),y1=Math.max(...ys),max=Math.max(1,...ys.map(y=>d(y,'qt')+d(y,'vn')));
  let s='';for(let y=y0;y<=y1;y++){const q=d(y,'qt'),v=d(y,'vn');s+=`<button type="button" data-y="${y}" ${q+v?'':'disabled'} aria-label="Năm ${y}: ${q+v} bài, ${q} quốc tế, ${v} trong nước">${q+v?`<span>${q+v}</span>`:''}<i class="q" style="height:${q/max*72}%"></i><i style="height:${v/max*72}%${q?'':';border-radius:5px 5px 0 0'}"></i><span>${y}</span></button>`}
  $('nam').innerHTML=s;veDs();
}
function xoaLoc(){chon='';so=12;$('tim').value=$('cd').value=$('loai').value=''}
function veDs(){
  const k=bo($('tim').value.trim()).split(/\s+/),r=P.filter(p=>(!chon||nam(p)==chon)&&(!$('cd').value||p.cd==$('cd').value)&&(!$('loai').value||p.l==$('loai').value)&&k.every(x=>p.k.includes(x)));
  $('nam').classList.toggle('loc',!!chon);$('nam').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y==chon));
  $('dem').textContent=r.length?`${r.length} bài${chon?' năm '+chon:''}`:'Không có bài nào khớp. Thử từ khác hoặc bấm Bỏ lọc.';
  $('ds').innerHTML=r.slice(0,so).map(p=>`<li><time>${so2(p.n)}</time><div><h3>${lien(p)}</h3><p>${esc(tacGia(p.tg))}</p><p class="mo">${esc(p.o)}</p>${nutSua('congBo',p.id)}</div></li>`).join('');
  $('them').hidden=r.length<=so;$('them').textContent=`Xem thêm ${Math.min(20,r.length-so)} bài`;
}
const TINH=[['anh/long-be.jpg','Bè nuôi cá rô phi đỏ, An Giang'],['anh/he-be-thi-nghiem.jpg','Hệ bể thử nghiệm trên cá'],['anh/ke-lo-nuoi.jpg','Kệ lọ nuôi thí nghiệm']];
function veHd(){
  H=gop('hoatDong');
  $('hd').innerHTML=H.slice(0,soHd).map(h=>`<li><b>${so2(h.n)}</b><div>${h.loai?`<small>${esc(h.loai)}</small>`:''}<h3>${lien(h)}</h3><p class="mo">${ten(h.m)}</p>${h.anh.length?`<div class="nho">${h.anh.map((a,i)=>`<button type="button" data-xem="${anhUrl(a)}" data-chu="${esc(h.t)}" aria-label="Xem ảnh ${i+1}"><img src="${anhUrl(a)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}${nutSua('hoatDong',h.id)}</div></li>`).join('');
  $('hd-them').hidden=H.length<=soHd;
  const a=H.flatMap(h=>h.anh.filter(x=>!x.startsWith('anh/cn-')).slice(0,2).map(x=>[anhUrl(x),h.t])).concat(TINH).slice(0,9);
  $('anh').innerHTML=a.map(([u,c])=>`<figure><button type="button" data-xem="${u}" data-chu="${esc(c)}"><img src="${u}" alt="${esc(c)}" loading="lazy"></button><figcaption>${esc(c)}</figcaption></figure>`).join('');
}

function veQt(){
  Q=gop('quyTrinh');$('qt').innerHTML=Q.map(q=>`<li><h3>${ten(q.t)}</h3><p>${ten(q.m)}</p><p class="mo">${q.ai?'Phụ trách: '+esc(q.ai):''}</p>${nutSua('quyTrinh',q.id)}</li>`).join('');
}

document.addEventListener('click',e=>{
  let b;if(b=e.target.closest('[data-xem]')){$('to').src=b.dataset.xem;$('to').alt=$('to-chu').textContent=b.dataset.chu;$('xem').showModal()}
  else if(b=e.target.closest('[data-y]')){chon=chon==b.dataset.y?'':b.dataset.y;so=12;veDs()}
  else if(b=e.target.closest('[data-cd]')){xoaLoc();$('cd').value=b.dataset.cd;veDs();$('cong-bo').scrollIntoView()}
});
$('xem').onclick=()=>$('xem').close();
$('cd').innerHTML='<option value="">Tất cả chủ đề</option>'+Object.entries(CD).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('them').onclick=()=>{so+=20;veDs()};$('hd-them').onclick=()=>{soHd+=12;veHd()};$('xoa').onclick=()=>{xoaLoc();veDs()};$('tim').oninput=$('cd').onchange=$('loai').onchange=()=>{so=12;veDs()};
veBai();veHd();veQt();

}
