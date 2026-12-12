const $ = s => document.querySelector(s);
const form=$("#lookup-form"), input=$("#username"), button=$("#search-btn"), message=$("#message"), result=$("#result");
let latest=null;
const number=n=>n==null?"—":Intl.NumberFormat("pt-BR",{notation:n>=100000?"compact":"standard",maximumFractionDigits:1}).format(n);
const date=v=>v?new Date(v).toLocaleString("pt-BR",{dateStyle:"medium",timeStyle:"short"}):"Não informado";
function set(id,v){const el=document.getElementById(id);el.textContent=v??"—";}
function row(label,value){const d=document.createElement("div");d.className="data-row";const a=document.createElement("span");a.textContent=label;const b=document.createElement("b");b.textContent=value==null||value===""?"Não informado":String(value);d.append(a,b);return d;}
function fillList(id,rows){const el=$("#"+id);el.replaceChildren(...rows.map(x=>row(x[0],x[1])));}
function render(p,checkedAt){
 latest=p; $("#avatar").src=p.avatar||""; $("#avatar").style.visibility=p.avatar?"visible":"hidden";
 set("nickname",p.nickname||p.username);set("verified",p.verified===true?"✓ VERIFICADO":"");
 set("handle","@"+p.username);set("bio",p.bio||"Sem biografia pública.");
 $("#profile-link").href=p.profileUrl;
 set("followers",number(p.followers));set("following",number(p.following));set("likes",number(p.likes));set("videos-count",number(p.videosCount));
 fillList("identity-data",[["Usuário","@"+p.username],["User ID",p.userId],["Short ID",p.shortId],["secUid",p.secUid],["Região da conta",p.region],["Idioma",p.language],["Criada em (se disponível)",date(p.createdAt)]]);
 const privacy=p.privacy||{};
 fillList("privacy-data",[["Conta privada",p.privateAccount===true?"Sim":p.privateAccount===false?"Não":"Não informado"],["Comentários",privacy.commentSetting],["Dueto",privacy.duetSetting],["Costura",privacy.stitchSetting],["Downloads",privacy.downloadSetting]]);
 const a=p.analytics||{};set("engagement",a.engagementRate==null?"—":a.engagementRate+"%");set("avg-views",number(a.averageViews));set("avg-likes",number(a.averageLikes));set("analyzed",a.analyzedVideos??0);
 set("analytics-note",a.analyzedVideos?"Indicadores calculados com "+a.analyzedVideos+" vídeos públicos retornados. Não representam necessariamente todo o histórico.":"Não há dados suficientes de vídeos para calcular engajamento.");
 const videos=$("#videos");videos.replaceChildren();
 if(!p.videos?.length){const empty=document.createElement("p");empty.className="empty";empty.textContent="A página pública não forneceu vídeos nesta consulta.";videos.append(empty)}
 else p.videos.forEach(v=>{const card=document.createElement("article");card.className="video";if(v.cover){const img=document.createElement("img");img.src=v.cover;img.alt="Capa do vídeo";img.loading="lazy";card.append(img)}const body=document.createElement("div");body.className="video-body";const desc=document.createElement("p");desc.textContent=v.description||"Vídeo sem descrição";const stats=document.createElement("small");stats.textContent=`▶ ${number(v.views)}   ♥ ${number(v.likes)}   ▤ ${number(v.comments)}   ↗ ${number(v.shares)}`;body.append(desc,stats);if(v.permalink){const link=document.createElement("a");link.href=v.permalink;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Abrir vídeo ↗";body.append(link)}card.append(body);videos.append(card)});
 set("source","Fonte: "+(p.source||"TikTok público"));set("completeness","Dados: "+(p.dataCompleteness||"parcial"));set("checked-at","Consultado em "+new Date(checkedAt||Date.now()).toLocaleString("pt-BR"));
 result.classList.remove("hidden");result.scrollIntoView({behavior:"smooth",block:"start"});
}
form.addEventListener("submit",async e=>{
 e.preventDefault();message.textContent="";result.classList.add("hidden");button.disabled=true;button.textContent="ANALISANDO...";
 try{
  const base=(window.OSINT_API_BASE||"").replace(/\/$/,"");
  const res=await fetch(`${base}/api/lookup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:input.value.trim()})});
  const data=await res.json();if(!res.ok)throw new Error(data.error||"Consulta não concluída.");
  render(data.profile,data.checkedAt);
 }catch(err){message.textContent=err.message||"Erro de conexão com a API."}
 finally{button.disabled=false;button.innerHTML='ANALISAR CONTA <span>↗</span>'}
});
$("#export-btn").addEventListener("click",()=>{if(!latest)return;const blob=new Blob([JSON.stringify({tool:"TIKTOK OSINT PRO",exportedAt:new Date().toISOString(),profile:latest},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`tiktok-${latest.username}-report.json`;a.click();URL.revokeObjectURL(url)});
$("#share-btn").addEventListener("click",async()=>{if(!latest)return;const payload=btoa(unescape(encodeURIComponent(JSON.stringify(latest))));const url=new URL(location.href);url.hash="report="+payload;try{await navigator.clipboard.writeText(url.href);message.textContent="Link do relatório copiado. O link contém os dados desta consulta."; }catch{message.textContent="Link do relatório: "+url.href}});
if(location.hash.startsWith("#report=")){try{const p=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(8)))));render(p,Date.now());}catch{message.textContent="O link de relatório é inválido ou foi alterado."}}
