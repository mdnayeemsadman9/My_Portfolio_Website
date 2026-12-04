(()=> {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const initial=window.CV_INITIAL_DATA;
const allowedEmails=["mdnayeemsadman@gmail.com","iec.sadman24@gzu.edu.cn"];
let db=null,user=null,row=null,owner=false,authMode="signin",content=structuredClone(initial);
const sectionDefs={
 profile:{title:"Research profile & contact",kind:"object",fields:[["name","Full name"],["role","Professional title"],["institution","Institution"],["location","Location"],["nationality","Nationality"],["phone","Phone"],["whatsapp","WhatsApp number"],["institutionalEmail","Institutional email","email"],["personalEmail","Personal email","email"],["linkedin","LinkedIn URL","url"],["facebook","Facebook profile URL","url"],["x","X profile URL","url"],["portfolio","Portfolio URL","url"],["researchProfile","Research profile summary","textarea"]]},
 researchInterests:{title:"Research interests",kind:"strings"},
 publications:{title:"Peer-reviewed publications",kind:"list",fields:[["title","Publication title","textarea"],["authors","Authors","textarea"],["journal","Journal"],["year","Year"],["volume","Volume / issue"],["article","Article number / pages"],["doi","DOI"],["contribution","Author contribution"],["publicationDate","Publication date"],["type","Publication type"]]},
 submittedManuscripts:{title:"Manuscripts submitted",kind:"list",fields:[["title","Manuscript title","textarea"],["journal","Submitted journal"],["status","Status"],["notes","Notes","textarea"]]},
 ongoingReviewProjects:{title:"Ongoing review projects",kind:"list",fields:[["title","Project title","textarea"],["status","Current status"],["details","Work completed / status details","textarea"]]},
 experiences:{title:"Research experience",kind:"list",fields:[["role","Position / role"],["organization","Research group / institution","textarea"],["location","Location"],["period","Dates / duration"],["supervisor","Supervisor"],["bullets","Responsibilities and contributions (one per line)","lines"]]},
 education:{title:"Education",kind:"list",fields:[["degree","Degree / qualification"],["institution","Institution"],["location","Location"],["period","Dates"],["details","Additional details","textarea"],["gpa","GPA"]]},
 skills:{title:"Technical and research skills",kind:"list",fields:[["category","Skill category"],["details","Skills and proficiency description","textarea"]]},
 training:{title:"Courses and training",kind:"list",fields:[["title","Course / training title","textarea"],["provider","Provider / institution"],["period","Date / duration"],["grade","Grade / score"],["details","Topics / additional details","textarea"]]},
 conferences:{title:"Conferences and academic activities",kind:"list",fields:[["title","Event title"],["date","Date"],["location","Venue / institution"],["details","Participation / details","textarea"]]},
 languages:{title:"Languages",kind:"strings"},
 references:{title:"Academic references",kind:"list",fields:[["name","Name"],["affiliation","Position / affiliation","textarea"],["contact","Contact details"]]}
};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg,error=false){const el=document.createElement("div");el.className="toast"+(error?" error":"");el.textContent=msg;$("#toastRegion").append(el);setTimeout(()=>el.remove(),3500)}
function configured(){const c=window.RESEARCH_CONFIG;return !!(c&&c.SUPABASE_URL?.startsWith("https://")&&!c.SUPABASE_URL.includes("YOUR-PROJECT")&&c.SUPABASE_ANON_KEY&&!c.SUPABASE_ANON_KEY.includes("YOUR_"))}
function render(){
 const p=content.profile||initial.profile;
 $("#sideName").textContent=p.name||"";$("#sideRole").textContent=p.role||"";$("#sideLocation").textContent=p.location||"";$("#sideNationality").textContent=p.nationality||"";
 $("#heroName").textContent=p.name||"";$("#heroRole").textContent=p.role||"";$("#heroSummary").textContent=p.researchProfile||"";
 $("#profileText").textContent=p.researchProfile||"";
 $("#footerName").textContent=p.name||"";$("#updatedLabel").textContent=content.lastUpdatedLabel||"Academic CV";
 $("#sideSocial").innerHTML=[p.linkedin?'<a href="'+esc(p.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>':"",p.facebook?'<a href="'+esc(p.facebook)+'" target="_blank" rel="noopener noreferrer">Facebook ↗</a>':"",p.x?'<a href="'+esc(p.x)+'" target="_blank" rel="noopener noreferrer">X ↗</a>':"",p.whatsapp?'<a href="https://wa.me/'+esc(p.whatsapp.replace(/\D/g,""))+'" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>':"",p.portfolio?'<a href="'+esc(p.portfolio)+'" target="_blank" rel="noopener noreferrer">Portfolio ↗</a>':""].join("");
 $("#contact").innerHTML=[
 p.institutionalEmail?'<a href="mailto:'+esc(p.institutionalEmail)+'"><span class="contact-icon">✉</span>'+esc(p.institutionalEmail)+'</a>':"",
 p.personalEmail?'<a href="mailto:'+esc(p.personalEmail)+'"><span class="contact-icon">✉</span>'+esc(p.personalEmail)+'</a>':"",
 p.phone?'<a href="tel:'+esc(p.phone.replace(/\s/g,""))+'"><span class="contact-icon">⌕</span>'+esc(p.phone)+'</a>':"",
 p.whatsapp?'<a href="https://wa.me/'+esc(p.whatsapp.replace(/\D/g,""))+'" target="_blank" rel="noopener noreferrer"><span class="contact-icon">◉</span>WhatsApp</a>':"",
 p.location?'<span><span class="contact-icon">⌖</span>'+esc(p.location)+'</span>':""
 ].join("");
 renderStrings("researchInterests","interestsList","interest-item");
 renderPublications();renderManuscripts();renderReviews();renderExperiences();renderEducation();renderSkills();renderTraining();renderConferences();renderStrings("languages","languagesList","language-pill");renderReferences();
 $("#downloadCv").href=content.cvPdfUrl||"#";$("#heroDownload").href=content.cvPdfUrl||"#";
 const hasPdf=!!content.cvPdfUrl;
 $("#downloadCv").innerHTML=hasPdf?'Download CV <span>↗</span>':'Print / Save as PDF <span>↗</span>';
 $("#heroDownload").textContent=hasPdf?"Download academic CV ↗":"Print / Save as PDF ↗";
 document.body.classList.toggle("is-owner",owner);
 $$(".edit-section").forEach(b=>b.classList.toggle("hidden",!owner));
 $("#ownerBar").classList.toggle("hidden",!owner);
 $("#ownerLogin").textContent=owner?"Owner active":"Owner login";
}
function renderStrings(key,target,cls){const arr=content[key]||[];$("#"+target).innerHTML=arr.length?arr.map(x=>'<span class="'+cls+'">'+esc(x)+'</span>').join(""):'<p class="empty-public">This section will be updated soon.</p>'}
function renderPublications(){const a=content.publications||[];$("#publicationsList").innerHTML=a.length?a.map(x=>'<article class="publication-card"><div class="pub-top"><span class="pub-type">'+esc(x.type||"Publication")+'</span><span class="pub-year">'+esc(x.year||"")+'</span></div><h3>'+esc(x.title)+'</h3><p class="authors">'+esc(x.authors||"")+'</p><div class="journal-line"><i>'+esc(x.journal||"")+'</i>'+(x.volume?", "+esc(x.volume):"")+(x.article?", "+esc(x.article):"")+'</div><div class="pub-meta">'+(x.contribution?'<span class="contribution">'+esc(x.contribution)+'</span>':"")+(x.publicationDate?'<span>'+esc(x.publicationDate)+'</span>':"")+(x.doi?'<a href="https://doi.org/'+esc(x.doi)+'" target="_blank" rel="noopener">DOI: '+esc(x.doi)+' ↗</a>':"")+'</div></article>').join(""):'<p class="empty-public">No publications listed yet.</p>'}
function renderManuscripts(){const a=content.submittedManuscripts||[];$("#manuscriptsList").innerHTML=a.length?a.map(x=>'<article class="entry-card"><div class="entry-head"><div><h3>'+esc(x.title)+'</h3><div class="entry-subtitle">'+esc(x.journal||"")+'</div></div><span class="entry-date">'+esc(x.status||"")+'</span></div>'+(x.notes?'<p class="entry-details">'+esc(x.notes)+'</p>':"")+'</article>').join(""):'<p class="empty-public">No submitted manuscripts listed.</p>'}
function renderReviews(){const a=content.ongoingReviewProjects||[];$("#reviewProjectsList").innerHTML=a.length?a.map(x=>'<article class="entry-card"><div class="entry-head"><h3>'+esc(x.title)+'</h3><span class="entry-date">'+esc(x.status||"")+'</span></div><p class="entry-details">'+esc(x.details||"")+'</p></article>').join(""):'<p class="empty-public">No ongoing review projects listed.</p>'}
function renderExperiences(){const a=content.experiences||[];$("#experienceList").innerHTML=a.length?a.map(x=>'<article class="entry-card"><div class="entry-head"><div><h3>'+esc(x.role)+'</h3><div class="entry-subtitle">'+esc(x.organization||"")+'</div></div><span class="entry-date">'+esc(x.period||"")+'</span></div><p class="entry-details">'+[x.supervisor?"Supervisor: "+x.supervisor:"",x.location].filter(Boolean).map(esc).join(" · ")+'</p>'+(x.bullets?.length?'<ul class="bullet-list">'+x.bullets.map(b=>'<li>'+esc(b)+'</li>').join("")+'</ul>':"")+'</article>').join(""):'<p class="empty-public">No research experience listed.</p>'}
function renderEducation(){const a=content.education||[];$("#educationList").innerHTML=a.length?a.map(x=>'<article class="education-card"><div class="education-period">'+esc(x.period||"")+'</div><div><h3>'+esc(x.degree)+'</h3><div class="entry-subtitle">'+esc(x.institution||"")+(x.location?" · "+esc(x.location):"")+'</div><p>'+esc(x.details||"")+'</p>'+(x.gpa?'<span class="gpa">GPA: '+esc(x.gpa)+'</span>':"")+'</div></article>').join(""):'<p class="empty-public">No education details listed.</p>'}
function renderSkills(){const a=content.skills||[];$("#skillsList").innerHTML=a.length?a.map(x=>'<article class="skill-card"><h3>'+esc(x.category)+'</h3><p>'+esc(x.details||"")+'</p></article>').join(""):'<p class="empty-public">No skills listed.</p>'}
function renderTraining(){const a=content.training||[];$("#trainingList").innerHTML=a.length?a.map(x=>'<article class="training-item"><div><h3>'+esc(x.title)+'</h3><p>'+esc(x.provider||"")+(x.details?" · "+esc(x.details):"")+'</p>'+(x.grade?'<span class="grade">Grade / score: '+esc(x.grade)+'</span>':"")+'</div><time>'+esc(x.period||"")+'</time></article>').join(""):'<p class="empty-public">No courses or training listed.</p>'}
function renderConferences(){const a=content.conferences||[];$("#conferencesList").innerHTML=a.length?a.map(x=>'<article class="entry-card"><div class="entry-head"><h3>'+esc(x.title)+'</h3><span class="entry-date">'+esc(x.date||"")+'</span></div><div class="entry-subtitle">'+esc(x.location||"")+'</div><p class="entry-details">'+esc(x.details||"")+'</p></article>').join(""):'<p class="empty-public">No academic activities listed.</p>'}
function renderReferences(){const a=content.references||[];$("#referencesList").innerHTML=a.length?a.map(x=>'<article class="reference-card"><h3>'+esc(x.name)+'</h3><p>'+esc(x.affiliation||"")+'</p><p>'+esc(x.contact||"")+'</p></article>').join(""):'<p class="empty-public">References available on request.</p>'}
function ownerAllowed(){return !!user&&allowedEmails.includes((user.email||"").toLowerCase())}
function updateOwnerState(){owner=!!user&&ownerAllowed()&&(!row||row.owner_id===user.id);render()}
async function loadContent(){
 content=structuredClone(initial);row=null;
 if(db){const {data,error}=await db.from("cv_site_content").select("id,owner_id,content,is_published,updated_at").eq("id",1).maybeSingle();if(error&&error.code!=="PGRST116")throw error;if(data){row=data;if(data.is_published&&data.content)content={...structuredClone(initial),...data.content}}}
 updateOwnerState();
}
async function saveContent(){
 if(!db)throw new Error("Cloud database is not configured. Follow cv/cv-schema.sql and workspace/README.md first.");
 if(!user||!ownerAllowed())throw new Error("Only the verified CV owner account can save changes.");
 const payload={id:1,owner_id:user.id,content,is_published:true};
 let result;
 if(row){result=await db.from("cv_site_content").update({content,is_published:true}).eq("id",1).eq("owner_id",user.id)}
 else{result=await db.from("cv_site_content").insert(payload)}
 if(result.error)throw result.error;
 const {data,error}=await db.from("cv_site_content").select("id,owner_id,content,is_published,updated_at").eq("id",1).single();if(error)throw error;row=data;content={...structuredClone(initial),...data.content};updateOwnerState();
}
function fieldHtml(field,value,name){const [key,label,type]=field;const v=type==="lines"?(Array.isArray(value)?value.join("\n"):value||""):value??"";const full=type==="textarea"||type==="lines";return '<label class="form-field '+(full?"full":"")+'">'+esc(label)+(full?'<textarea data-field="'+esc(key)+'" name="'+esc(name)+'">'+esc(v)+'</textarea>':'<input data-field="'+esc(key)+'" name="'+esc(name)+'" type="'+(type==="url"?"url":type==="email"?"email":"text")+'" value="'+esc(v)+'">')+'</label>'}
function emptyItem(fields){const o={};fields.forEach(f=>o[f[0]]=f[2]==="lines"?[]:"");return o}
function openEditor(key){
 if(!owner)return;const def=sectionDefs[key];if(!def)return;
 let draft=structuredClone(content[key]??(def.kind==="object"?{}:[]));
 const renderFields=()=>def.fields.map(f=>fieldHtml(f,draft[f[0]],f[0])).join("");
 const renderItems=()=>draft.map((item,i)=>'<div class="editor-item"><div class="editor-item-head"><b>Entry '+(i+1)+'</b><button type="button" class="remove-item" data-remove="'+i+'">Remove</button></div><div class="modal-form">'+def.fields.map(f=>fieldHtml(f,item[f[0]],i+"__"+f[0])).join("")+'</div></div>').join("");
 const renderModal=()=>{
  let body="";
  if(def.kind==="object")body='<form id="sectionForm" class="modal-form">'+renderFields()+'</form>';
  else if(def.kind==="strings")body='<p class="modal-note">Enter one item per line. Keep each item short and clear.</p><form id="sectionForm"><label class="form-field">One item per line<textarea name="strings" style="min-height:180px">'+esc(draft.join("\n"))+'</textarea></label></form>';
  else body='<p class="modal-note">Edit each record below. Use “Add entry” to include another item. Changes are saved to the public CV only after you press Save changes.</p><form id="sectionForm">'+renderItems()+'<button type="button" class="add-item" id="addEditorItem">＋ Add entry</button></form>';
  $("#modalRoot").innerHTML='<div class="modal-backdrop" id="editorBackdrop"><div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h2>Edit '+esc(def.title)+'</h2><button class="modal-close" id="closeEditor">Close ✕</button></div><div class="modal-body">'+body+'<div class="modal-actions"><button class="btn btn-quiet" id="cancelEditor">Cancel</button><button class="btn btn-dark" id="saveEditor">Save changes</button></div></div></div></div>';
  $("#closeEditor").onclick=closeEditor;$("#cancelEditor").onclick=closeEditor;$("#editorBackdrop").onclick=e=>{if(e.target.id==="editorBackdrop")closeEditor()};
  if(def.kind==="list"){
   $("#addEditorItem").onclick=()=>{readArrayDraft();draft.push(emptyItem(def.fields));renderModal()};
   $$("[data-remove]").forEach(b=>b.onclick=()=>{readArrayDraft();draft.splice(Number(b.dataset.remove),1);renderModal()});
  }
  $("#saveEditor").onclick=async()=>{
   try{
    const form=$("#sectionForm");
    if(def.kind==="object"){def.fields.forEach(f=>{let el=form.querySelector('[data-field="'+f[0]+'"]');draft[f[0]]=el?.value?.trim()||""})}
    else if(def.kind==="strings"){draft=form.elements.strings.value.split("\n").map(x=>x.trim()).filter(Boolean)}
    else{readArrayDraft();draft=draft.map(item=>{const next={...item};def.fields.forEach(f=>{if(f[2]==="lines")next[f[0]]=String(next[f[0]]||"").split("\n").map(x=>x.trim()).filter(Boolean);else next[f[0]]=String(next[f[0]]??"").trim()});return next}).filter(item=>Object.values(item).some(v=>Array.isArray(v)?v.length:String(v||"").length))}
    content[key]=draft;content.lastUpdatedLabel="Last updated "+new Date().toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
    await saveContent();closeEditor();render();toast("Section saved and published.");
   }catch(e){toast(e.message||"Could not save changes.",true)}
  };
 };
 function readArrayDraft(){const form=$("#sectionForm");if(!form)return;draft=$$(".editor-item").map(card=>{const obj={};def.fields.forEach(f=>{const el=card.querySelector('[data-field="'+f[0]+'"]');obj[f[0]]=el?.value??""});return obj})}
 function closeEditor(){$("#modalRoot").innerHTML=""}
 renderModal();
}
function openLogin(){
 if(!configured()){toast("Supabase is not configured yet. Follow the setup instructions in the workspace README.",true);return}
 authMode="signin";
 $("#modalRoot").innerHTML='<div class="modal-backdrop" id="loginBackdrop"><div class="modal" style="max-width:430px"><div class="modal-head"><h2>Owner access</h2><button class="modal-close" id="closeLogin">Close ✕</button></div><div class="modal-body"><p class="modal-note">Sign in using one of the owner email addresses authorized in cv/cv-schema.sql. Only the owner can edit and publish this CV.</p><form id="loginForm" class="login-form"><label>Email address<input name="email" type="email" required autocomplete="email"></label><label>Password<input name="password" type="password" required minlength="8" autocomplete="current-password"></label><label id="nameWrap" class="hidden">Full name<input name="name" type="text"></label><button class="btn btn-dark" id="loginSubmit">Sign in</button><div id="loginMessage" class="modal-note"></div></form><div class="login-switch"><button class="link-button" id="switchAuth">Create owner account</button><button class="link-button" id="forgotPassword">Forgot password?</button></div></div></div></div>';
 const close=()=>$("#modalRoot").innerHTML="";$("#closeLogin").onclick=close;$("#loginBackdrop").onclick=e=>{if(e.target.id==="loginBackdrop")close()};
 $("#switchAuth").onclick=()=>{authMode=authMode==="signin"?"signup":"signin";$("#loginSubmit").textContent=authMode==="signup"?"Create owner account":"Sign in";$("#nameWrap").classList.toggle("hidden",authMode!=="signup");$("#switchAuth").textContent=authMode==="signup"?"Back to sign in":"Create owner account"};
 $("#forgotPassword").onclick=async()=>{const email=$("#loginForm").elements.email.value;if(!email){$("#loginMessage").textContent="Enter your email address first.";return}const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:location.href});$("#loginMessage").textContent=error?.message||"Password reset email sent."};
 $("#loginForm").onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),email=String(fd.get("email")).toLowerCase(),password=fd.get("password");if(!allowedEmails.includes(email)){$("#loginMessage").textContent="This email is not on the CV owner allowlist.";return}try{let res;if(authMode==="signup")res=await db.auth.signUp({email,password,options:{data:{full_name:fd.get("name")||"Md Nayeem Sadman"}}});else res=await db.auth.signInWithPassword({email,password});if(res.error)throw res.error;if(authMode==="signup"&&!res.data.session){$("#loginMessage").textContent="Account created. Confirm your email, then sign in.";return}user=res.data.user;await loadContent();if(!owner){$("#loginMessage").textContent="This account is not the registered owner of this CV. Contact the site administrator.";await db.auth.signOut();user=null;owner=false;return}close();toast("Owner access granted.");}catch(err){$("#loginMessage").textContent=err.message}}
}
async function uploadPdf(file){
 if(!owner||!db)throw new Error("Owner cloud access is required.");
 if(!file||file.type!=="application/pdf")throw new Error("Please select a PDF file.");
 if(file.size>15*1024*1024)throw new Error("PDF must be smaller than 15 MB.");
 const path="cv/"+crypto.randomUUID()+"-"+file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
 const {error}=await db.storage.from("cv-public").upload(path,file,{contentType:"application/pdf",upsert:false});if(error)throw error;
 const {data}=db.storage.from("cv-public").getPublicUrl(path);
 const old=content.cvPdfPath;content.cvPdfPath=path;content.cvPdfUrl=data.publicUrl;
 try{await saveContent();if(old)await db.storage.from("cv-public").remove([old]);render();toast("CV PDF uploaded and published.")}catch(e){await db.storage.from("cv-public").remove([path]);throw e}
}
function downloadClick(e){if(!content.cvPdfUrl){e.preventDefault();window.print()}}
async function init(){
 render();
 $("#downloadCv").addEventListener("click",downloadClick);$("#heroDownload").addEventListener("click",downloadClick);
 $("#ownerLogin").onclick=()=>{if(owner){$("#ownerBar").scrollIntoView({behavior:"smooth"});return}openLogin()};
 $("#ownerLogout").onclick=async()=>{if(db)await db.auth.signOut();user=null;owner=false;await loadContent();toast("Signed out.")};
 $("#uploadPdf").onclick=()=>$("#pdfFile").click();
 $("#pdfFile").onchange=async e=>{try{await uploadPdf(e.target.files[0])}catch(err){toast(err.message,true)}finally{e.target.value=""}};
 $$("[data-edit-section]").forEach(b=>b.onclick=()=>openEditor(b.dataset.editSection));
 $("#menuToggle").onclick=()=>$("#mobileNav").classList.toggle("hidden");
 $$("#mobileNav a").forEach(a=>a.onclick=()=>$("#mobileNav").classList.add("hidden"));
 $$("#sectionNav a").forEach(a=>a.addEventListener("click",()=>{$$("#sectionNav a").forEach(x=>x.classList.remove("active"));a.classList.add("active")}));
 if(configured()&&window.supabase){const c=window.RESEARCH_CONFIG;db=window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);const {data:{session}}=await db.auth.getSession();if(session)user=session.user;try{await loadContent()}catch(e){toast("Could not load saved CV: "+e.message,true)}db.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_IN"&&session){user=session.user;setTimeout(()=>loadContent().catch(e=>toast(e.message,true)),0)}if(event==="SIGNED_OUT"){user=null;owner=false;setTimeout(()=>loadContent().catch(()=>render()),0)}})}
 else{content=structuredClone(initial);owner=false;render()}
}
document.addEventListener("DOMContentLoaded",init);
})();