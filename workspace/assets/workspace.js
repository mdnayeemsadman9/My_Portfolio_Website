(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let db=null,user=null,demo=false,page="dashboard",data={},query="",authMode="signin",recoveryMode=false,activeCustomSectionId=null;const cfg={projects:{table:"research_projects",title:"Research projects",fields:[["title","Project title","text",1],["research_area","Research area","text"],["summary","Summary","textarea"],["objectives","Objectives","textarea"],["status","Status","select",1,"idea,planning,active,on_hold,completed,archived"],["start_date","Start date","date"],["target_date","Target date","date"],["tags","Tags","text"]]},logs:{table:"research_logs",title:"Daily research log",fields:[["title","Entry title","text",1],["project_id","Project","project"],["log_date","Date","date",1],["category","Category","select",1,"literature,experiment,analysis,writing,meeting,planning,other"],["content","What did you do?","textarea"],["findings","Findings","textarea"],["challenges","Challenges","textarea"],["next_steps","Next steps","textarea"],["duration_minutes","Minutes","number"],["tags","Tags","text"]]},tasks:{table:"tasks",title:"Tasks & deadlines",fields:[["title","Task","text",1],["project_id","Project","project"],["description","Description","textarea"],["status","Status","select",1,"todo,in_progress,done,cancelled"],["priority","Priority","select",1,"low,medium,high,urgent"],["due_date","Due date","date"]]},library:{table:"library_items",title:"Literature & files",fields:[["title","Title","text",1],["project_id","Project","project"],["item_type","Type","select",1,"paper,book,dataset,protocol,report,notes,software,other"],["authors","Authors","text"],["journal","Journal","text"],["publication_year","Year","number"],["doi","DOI","text"],["source_url","URL","url"],["abstract","Abstract","textarea"],["notes","Critical notes","textarea"],["file","Upload PDF / file","file"]]},manuscripts:{table:"manuscripts",title:"Manuscripts",fields:[["title","Manuscript title","text",1],["project_id","Project","project"],["target_journal","Target journal","text"],["status","Status","select",1,"idea,outline,drafting,internal_review,submitted,under_review,revision,accepted,published,rejected,withdrawn"],["version_label","Version","text"],["abstract","Abstract","textarea"],["submission_date","Submission date","date"],["doi","DOI","text"],["notes","Notes / feedback","textarea"],["file","Upload manuscript","file"]]},experiments:{table:"experiments",title:"Experiments",fields:[["title","Experiment","text",1],["project_id","Project","project"],["experiment_date","Date","date"],["status","Status","select",1,"planned,in_progress,completed,analysing,repeated,cancelled"],["hypothesis","Hypothesis","textarea"],["protocol","Protocol","textarea"],["materials","Materials","textarea"],["observations","Observations","textarea"],["results","Results","textarea"],["interpretation","Interpretation","textarea"],["next_steps","Next steps","textarea"],["file","Attach data / protocol","file"]]},gallery:{table:"gallery_items",title:"Research gallery",fields:[["title","Image / figure title","text",1],["project_id","Project","project"],["category","Category","text"],["description","Caption","textarea"],["capture_date","Date","date"],["file","Upload image","file",1]]},certificates:{table:"certificates",title:"Certificates",fields:[["title","Certificate / achievement","text",1],["issuer","Issuer","text"],["issue_date","Issue date","date"],["expiry_date","Expiry date","date"],["credential_id","Credential ID","text"],["credential_url","Verification URL","url"],["notes","Notes","textarea"],["file","Upload certificate","file"]]},roadmap:{table:"roadmap_items",title:"2030 roadmap",fields:[["title","Milestone","text",1],["category","Category","select",1,"research,publication,skills,education,career,networking,funding,other"],["target_year","Year","number",1],["target_date","Target date","date"],["status","Status","select",1,"planned,in_progress,completed,deferred,cancelled"],["priority","Priority","select",1,"low,medium,high"],["notes","Notes","textarea"]]},ideas:{table:"research_ideas",title:"Idea vault",fields:[["title","Idea","text",1],["project_id","Related project","project"],["idea","Research question","textarea"],["rationale","Rationale","textarea"],["status","Status","select",1,"captured,exploring,promising,converted_to_project,parked"],["tags","Tags","text"]]},collaborators:{table:"collaborations",title:"Collaborators",fields:[["name","Name","text",1],["project_id","Project","project"],["institution","Institution","text"],["role","Role","text"],["email","Email","email"],["status","Status","select",1,"active,potential,completed,inactive"],["notes","Notes","textarea"]]}};
const sample={projects:[{id:"p1",title:"Rice F-box Gene Characterization",research_area:"Plant molecular biology · UPS",summary:"Investigating candidate F-box genes and their potential roles in rice growth and stress responses.",status:"active",target_date:"2027-12-31",tags:["rice","F-box","SCF"]},{id:"p2",title:"Rice Combined Abiotic Stress Multi-omics",research_area:"Multi-omics · Systems biology",summary:"Integrative analysis of rice responses under combined abiotic stress.",status:"planning",target_date:"2028-06-30"},{id:"p3",title:"Tea Nitrogen, Quality & Biotic Defence",research_area:"Plant physiology",status:"active"}],logs:[{id:"l1",title:"Literature mapping: SCF substrate recognition",project_id:"p1",log_date:"2026-12-03",category:"literature",content:"Mapped key concepts; distinguish direct substrate evidence from predictions."}],tasks:[{id:"t1",title:"Prepare F-box candidate gene evidence table",project_id:"p1",status:"in_progress",priority:"high",due_date:"2026-12-06"},{id:"t2",title:"Screen combined-stress rice datasets",project_id:"p2",status:"todo",priority:"medium",due_date:"2026-12-10"}],library:[{id:"r1",title:"SCF ubiquitin ligase complex — review notes",item_type:"notes",publication_year:2026}],manuscripts:[{id:"m1",title:"Rice ubiquitin–proteasome regulation under salinity stress",project_id:"p1",status:"drafting",version_label:"Outline v0.2"}],experiments:[],gallery:[],certificates:[],roadmap:[{id:"y26",title:"Consolidate research portfolio and records",target_year:2026,status:"in_progress"},{id:"y27",title:"Strengthen manuscript writing and reproducible analysis",target_year:2027,status:"planned"},{id:"y28",title:"Complete undergraduate research outputs",target_year:2028,status:"planned"},{id:"y29",title:"Prepare competitive MSc/PhD applications",target_year:2029,status:"planned"},{id:"y30",title:"Build international research collaborations",target_year:2030,status:"planned"}],ideas:[],collaborators:[],customSections:[],customRecords:[]};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),arr=k=>data[k]||[],pname=id=>arr("projects").find(x=>x.id===id)?.title||"General",label=s=>(s||"").replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase()),dt=s=>s?new Date(s+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"}):"No date",toast=(s,err)=>{let n=document.createElement("div");n.className="toast"+(err?" error":"");n.textContent=s;$("#toastRegion").append(n);setTimeout(()=>n.remove(),3000)},saveDemo=()=>localStorage.setItem("nayeemResearchDemo",JSON.stringify(data));
async function load(){
 if(demo){
  const saved=JSON.parse(localStorage.getItem("nayeemResearchDemo")||"null");
  data={...structuredClone(sample),...(saved||{})};
  data.customSections=Array.isArray(data.customSections)?data.customSections:[];
  data.customRecords=Array.isArray(data.customRecords)?data.customRecords:[];
  saveDemo();
  return;
 }
 if(!db||!user)throw new Error("Your private database session is not ready.");
 data={};
 for(const [k,c] of Object.entries(cfg)){
  const {data:d,error}=await db.from(c.table).select("*").order("created_at",{ascending:false}).limit(500);
  if(error)throw error;
  data[k]=d||[];
 }
 const [sections,records]=await Promise.all([
  db.from("custom_sections").select("*").order("sort_order",{ascending:true}).limit(200),
  db.from("custom_section_records").select("*").order("created_at",{ascending:false}).limit(1000)
 ]);
 if(sections.error)throw sections.error;
 if(records.error)throw records.error;
 data.customSections=sections.data||[];
 data.customRecords=records.data||[];
}
function heading(k,t,d,button){return '<div class="page-heading"><div><span class="eyebrow">'+esc(k)+'</span><h1>'+esc(t)+'</h1><p>'+esc(d)+'</p></div><div class="heading-actions">'+(button||"")+'</div></div>'}
function addBtn(k,t){return '<button class="btn btn-primary" data-add="'+k+'">＋ '+(t||"Add new")+'</button>'}
function empty(k){return '<div class="empty-state">▧<strong>No records yet</strong><p>Start adding your '+esc(cfg[k].title.toLowerCase())+'.</p>'+addBtn(k)+'</div>'}
function field(f,r){let [n,l,t,req,opts]=f,v=r?.[n]??"";if(n==="tags"&&Array.isArray(v))v=v.join(",");if(t==="project")return '<label class="field">'+l+'<select name="'+n+'"><option value="">General / no project</option>'+arr("projects").map(p=>'<option value="'+p.id+'" '+(v===p.id?"selected":"")+'>'+esc(p.title)+'</option>').join("")+'</select></label>';if(t==="select")return '<label class="field">'+l+'<select name="'+n+'" '+(req?"required":"")+'>'+opts.split(",").map(o=>'<option value="'+o+'" '+(v===o?"selected":"")+'>'+label(o)+'</option>').join("")+'</select></label>';if(t==="textarea")return '<label class="field full">'+l+'<textarea name="'+n+'">'+esc(v)+'</textarea></label>';if(t==="file")return '<label class="field full">'+l+'<input type="file" name="'+n+'" '+(req&&!r?.storage_path?"required":"")+'></label>'+(r?.storage_path?'<small class="field full">A file is already attached. Leave this empty to keep it, or choose a replacement.</small>':demo?'<small class="field full">File storage is disabled in Demo mode; connect the private cloud to upload files.</small>':"");return '<label class="field">'+l+'<input name="'+n+'" type="'+t+'" value="'+esc(v)+'" '+(req?"required":"")+'></label>'}
function form(k,id){
 let c=cfg[k],r=id?arr(k).find(x=>x.id===id):null;
 $("#modalRoot").innerHTML='<div class="modal-backdrop" data-close><div class="modal"><div class="modal-head"><h2>'+(id?"Edit ":"Add ")+c.title.slice(0,-1)+'</h2><button class="icon-button" data-close aria-label="Close">×</button></div><div class="modal-body"><form id="recordForm" class="modal-form">'+c.fields.map(f=>field(f,r)).join("")+'<div class="modal-actions field full"><button type="button" class="btn btn-secondary" data-close>Cancel</button><button class="btn btn-primary">Save record</button></div></form></div></div></div>';
 $("#recordForm").onsubmit=async e=>{
  e.preventDefault();
  const fd=new FormData(e.target),v={};
  let file=null;
  c.fields.forEach(f=>{
   const [n,,t]=f;
   if(t==="file")file=fd.get(n);
   else{
    let x=fd.get(n);
    if(t==="number")x=x===""?null:Number(x);
    if(t==="project")x=x||null;
    if(n==="tags")x=x?x.split(",").map(s=>s.trim()).filter(Boolean):[];
    v[n]=x===""?null:x;
   }
  });
  const oldPath=r?.storage_path||null;
  let uploadedPath=null;
  try{
   if(demo){
    if(file instanceof File&&file.size)throw new Error("File uploads require private cloud storage. Demo mode saves text records only.");
    const a=arr(k);
    if(id)Object.assign(a.find(x=>x.id===id),v);
    else a.unshift({id:crypto.randomUUID(),...v,created_at:new Date().toISOString()});
    saveDemo();
   }else{
    v.user_id=user.id;
    if(file instanceof File&&file.size){
     const path=user.id+"/"+k+"/"+crypto.randomUUID()+"-"+file.name.replace(/[^\w.-]/g,"_");
     const up=await db.storage.from("research-files").upload(path,file,{contentType:file.type});
     if(up.error)throw up.error;
     uploadedPath=path;
     v.storage_path=path;v.original_filename=file.name;v.mime_type=file.type;v.file_size=file.size;
    }
    const res=id?await db.from(c.table).update(v).eq("id",id).eq("user_id",user.id):await db.from(c.table).insert(v);
    if(res.error)throw res.error;
    if(oldPath&&uploadedPath&&oldPath!==uploadedPath){
     const removed=await db.storage.from("research-files").remove([oldPath]);
     if(removed.error)console.warn("Previous file cleanup failed:",removed.error.message);
    }
   }
   $("#modalRoot").innerHTML="";await load();render();toast("Saved successfully");
  }catch(err){
   if(uploadedPath&&!demo)await db.storage.from("research-files").remove([uploadedPath]);
   toast(err.message||"Could not save this record.",true);
  }
 };
}
async function del(k,id){if(!confirm("Delete this record?"))return;try{let r=arr(k).find(x=>x.id===id);if(demo){data[k]=arr(k).filter(x=>x.id!==id);saveDemo()}else{if(r?.storage_path)await db.storage.from("research-files").remove([r.storage_path]);let {error}=await db.from(cfg[k].table).delete().eq("id",id);if(error)throw error}await load();render();toast("Record deleted")}catch(e){toast(e.message,true)}}
function card(k,r){let t=r.title||r.name||"Untitled",desc=r.summary||r.description||r.content||r.notes||r.idea||r.abstract||r.observations||"",date=r.log_date||r.due_date||r.target_date||r.experiment_date||r.issue_date||"",tags=Array.isArray(r.tags)?r.tags:[];return '<article class="content-card"><div class="card-top"><div><h3>'+esc(t)+'</h3><small style="color:#8b97a8">'+esc(pname(r.project_id))+(date?" · "+dt(date):"")+'</small></div><div class="card-actions"><button class="small-icon" data-edit="'+k+'" data-id="'+r.id+'">✎</button><button class="small-icon" data-del="'+k+'" data-id="'+r.id+'">⌫</button></div></div>'+(desc?'<p class="card-description">'+esc(desc)+'</p>':"")+'<div class="card-meta">'+(r.status?'<span class="status-pill status-'+r.status+'">'+label(r.status)+'</span>':"")+(r.priority?'<span class="tag">'+label(r.priority)+'</span>':"")+tags.map(x=>'<span class="tag">'+esc(x)+'</span>').join("")+(r.doi?'<span class="tag">DOI '+esc(r.doi)+'</span>':"")+'</div>'+(r.storage_path?'<button class="file-link" type="button" data-file="'+esc(r.storage_path)+'">Open attached file ↗</button>':"")+'</article>'}
function collection(k){let c=cfg[k],a=arr(k).filter(r=>!query||JSON.stringify(r).toLowerCase().includes(query.toLowerCase()));if(k==="roadmap")return heading("LONG-TERM DEVELOPMENT",c.title,"Plan your research and academic journey through 2030.",addBtn(k,"Add milestone"))+'<div class="roadmap-grid">'+[2026,2027,2028,2029,2030].map(y=>'<div class="year-card"><h3>'+y+'</h3>'+a.filter(r=>+r.target_year===y).map(r=>'<div class="year-item"><div><strong>'+esc(r.title)+'</strong><small>'+label(r.status)+' · '+label(r.priority||"medium")+'</small></div><div class="card-actions"><button class="small-icon" data-edit="roadmap" data-id="'+r.id+'" aria-label="Edit milestone">✎</button><button class="small-icon" data-del="roadmap" data-id="'+r.id+'" aria-label="Delete milestone">⌫</button></div></div>').join("")+'</div>').join("")+'</div>';if(k==="gallery")return heading("VISUAL RESEARCH RECORDS",c.title,"Organize images and figures by project, date and technique.",addBtn(k,"Upload image"))+(a.length?'<div class="gallery-grid">'+a.map(r=>'<div class="gallery-card"><div class="gallery-placeholder">▧</div><div class="gallery-card-body"><strong>'+esc(r.title)+'</strong><small>'+esc(pname(r.project_id))+'</small>'+card(k,r)+'</div></div>').join("")+'</div>':empty(k));return heading("YOUR RESEARCH RECORDS",c.title,({projects:"Track questions, objectives, milestones and outputs.",logs:"Document literature, experiments, analysis and writing every day.",tasks:"Capture priorities, due dates and next actions.",library:"Organize papers, datasets, protocols, DOIs and notes.",manuscripts:"Track versions, journals, submissions and revisions.",experiments:"Record hypotheses, protocols, observations and results.",certificates:"Store training, awards and academic achievements.",ideas:"Capture research questions before they become projects.",collaborators:"Keep a private record of collaborators and research contacts."})[k],addBtn(k))+ '<div class="filter-bar"><input id="filterInput" placeholder="Search records..." value="'+esc(query)+'"></div>'+(a.length?'<div class="data-list">'+a.map(r=>card(k,r)).join("")+'</div>':empty(k))}
function dashboard(){let ps=arr("projects"),ts=arr("tasks").filter(x=>!["done","cancelled"].includes(x.status));return heading("RESEARCH COMMAND CENTRE","Welcome back, "+(user?.user_metadata?.full_name?.split(" ")[0]||"Researcher")+".","A clear view of your research today and the milestones ahead.",'<button class="btn btn-secondary" data-page="logs">Log today</button>'+addBtn("tasks","New task"))+'<div class="stat-grid">'+[['Active projects',ps.filter(x=>x.status==="active").length],['Open tasks',ts.length],['Research entries',arr("logs").length],['Papers & resources',arr("library").length]].map(x=>'<div class="stat-card"><small>'+x[0]+'</small><div class="stat-value">'+x[1]+'</div><div class="stat-foot">Your workspace records</div></div>').join("")+'</div><div class="dashboard-grid"><div><div class="panel"><div class="panel-head"><h3>Research projects</h3><button data-page="projects">View all</button></div>'+(ps.length?ps.map(p=>'<div class="project-row"><div class="row-main"><strong>'+esc(p.title)+'</strong><small>'+esc(p.research_area||"Research project")+'</small></div><span class="status-pill status-'+p.status+'">'+label(p.status)+'</span></div>').join(""):empty("projects"))+'</div><div class="panel"><div class="panel-head"><h3>Recent research activity</h3><button data-page="logs">Open log</button></div>'+arr("logs").slice(0,4).map(l=>'<div class="activity-row"><div class="row-main"><strong>'+esc(l.title)+'</strong><small>'+dt(l.log_date)+' · '+esc(pname(l.project_id))+'</small></div></div>').join("")+'</div></div><div><div class="panel"><div class="panel-head"><h3>Priority tasks</h3><button data-page="tasks">View all</button></div>'+ts.slice(0,5).map(t=>'<div class="task-row"><div class="row-main"><strong>'+esc(t.title)+'</strong><small>Due '+dt(t.due_date)+'</small></div><span class="tag">'+label(t.priority)+'</span></div>').join("")+'</div><div class="panel"><div class="panel-head"><h3>Quick capture</h3></div><div class="quick-grid">'+[['logs','Daily research log'],['library','Add literature'],['experiments','New experiment'],['ideas','Capture an idea']].map(x=>'<button class="quick-action" data-add="'+x[0]+'"><span>＋</span><strong>'+x[1]+'</strong></button>').join("")+'</div></div><div class="panel"><div class="panel-head"><h3>2030 direction</h3><button data-page="roadmap">Open roadmap</button></div>'+arr("roadmap").map(r=>'<div class="activity-row"><div class="row-main"><strong>'+r.target_year+' · '+esc(r.title)+'</strong><small>'+label(r.status)+'</small></div></div>').join("")+'</div></div></div>'}
function settings(){return heading("WORKSPACE PREFERENCES","Settings & backup","Manage your account and export your workspace.")+'<div class="settings-grid"><div class="settings-card"><h3>Account</h3><p>'+esc(user?.email||"Demo mode")+'</p><button class="btn btn-secondary" id="settingsOut">Sign out</button></div><div class="settings-card"><h3>Export workspace data</h3><p>Download a JSON snapshot of workspace records. File binaries are not included; back up files separately.</p><button class="btn btn-primary" id="exportData">Export JSON backup</button></div><div class="settings-card"><h3>Privacy & security</h3><p>Cloud mode uses owner-scoped database policies and private storage. Demo mode is browser-local, not suitable for confidential research.</p></div><div class="settings-card"><h3>Data responsibility</h3><p>Do not upload identifiable human-subject data, clinical records or restricted institutional files without authorization.</p></div></div>'}

function sectionFields(s){return Array.isArray(s?.fields)?s.fields.filter(x=>typeof x==="string"&&x.trim()):[]}
function customInputType(labelText){
 const n=labelText.toLowerCase();
 if(/date|deadline/.test(n))return "date";
 if(/email/.test(n))return "email";
 if(/url|link|website|doi/.test(n))return "url";
 if(/number|count|minutes|hours|year|amount|score/.test(n))return "number";
 if(/notes|description|details|abstract|summary|observation|result|idea|rationale|content|method|protocol|feedback/.test(n))return "textarea";
 return "text";
}
function customPage(){
 const sections=arr("customSections").filter(s=>!query||JSON.stringify(s).toLowerCase().includes(query.toLowerCase())).slice().sort((a,b)=>(a.sort_order||0)-(b.sort_order||0));
 const active=sections.find(s=>s.id===activeCustomSectionId);
 if(active){
  let records=arr("customRecords").filter(r=>r.section_id===active.id);
  if(query)records=records.filter(r=>JSON.stringify(r).toLowerCase().includes(query.toLowerCase()));
  const actions='<button class="btn btn-secondary" data-custom-back>All sections</button><button class="btn btn-primary" data-custom-add-record="'+active.id+'">＋ Add record</button><button class="btn btn-secondary" data-custom-edit-section="'+active.id+'">Edit section</button>';
  return heading("PERSONAL ORGANISATION",active.name,active.description||"Your own structured research section.",actions)
   +(records.length?'<div class="filter-bar"><input id="filterInput" placeholder="Search records in this section..." value="'+esc(query)+'"></div><div class="data-list">'+records.map(r=>customRecordCard(r,active)).join("")+'</div>':'<div class="empty-state">▧<strong>This section is ready</strong><p>Add your first record. You can change the fields whenever you need.</p><button class="btn btn-primary" data-custom-add-record="'+active.id+'">＋ Add first record</button></div>');
 }
 const cards=sections.map((s,i)=>{
  const count=arr("customRecords").filter(r=>r.section_id===s.id).length;
  return '<article class="content-card custom-section-card"><div class="card-top"><div><h3>'+esc(s.name)+'</h3><small>'+esc(s.description||"Personal custom section")+'</small></div><div class="card-actions"><button class="small-icon" data-custom-move="up" data-id="'+s.id+'" '+(i===0?"disabled":"")+' aria-label="Move section up">↑</button><button class="small-icon" data-custom-move="down" data-id="'+s.id+'" '+(i===sections.length-1?"disabled":"")+' aria-label="Move section down">↓</button></div></div><div class="card-meta"><span class="tag">'+count+' records</span><span class="tag">'+sectionFields(s).length+' custom fields</span></div><div class="custom-section-actions"><button class="btn btn-primary" data-custom-open="'+s.id+'">Open section</button><button class="btn btn-secondary" data-custom-edit-section="'+s.id+'">Edit</button><button class="small-icon" data-custom-delete-section="'+s.id+'" aria-label="Delete section">⌫</button></div></article>';
 }).join("");
 return heading("PERSONAL ORGANISATION","My custom sections","Create sections for any part of your academic or personal research workflow.",'<button class="btn btn-primary" data-custom-add-section>＋ Create section</button>')
  +(sections.length?'<div class="custom-section-grid">'+cards+'</div>':'<div class="empty-state"><i data-lucide="layers"></i><strong>Your workspace, your structure</strong><p>Create sections such as Funding Applications, Supervisor Meetings, Conference Plans, Datasets, Reading Lists or anything else you need.</p><button class="btn btn-primary" data-custom-add-section>＋ Create your first section</button></div>');
}
function customRecordCard(r,s){
 const values=r.record_data&&typeof r.record_data==="object"?r.record_data:{};
 const details=sectionFields(s).filter(k=>String(values[k]??"").trim()).map(k=>'<p class="custom-value"><strong>'+esc(k)+':</strong> '+esc(values[k])+'</p>').join("");
 return '<article class="content-card"><div class="card-top"><div><h3>'+esc(r.title)+'</h3><small>'+dt((r.created_at||"").slice(0,10))+'</small></div><div class="card-actions"><button class="small-icon" data-custom-edit-record="'+r.id+'" aria-label="Edit record">✎</button><button class="small-icon" data-custom-delete-record="'+r.id+'" aria-label="Delete record">⌫</button></div></div>'+(details||'<p class="card-description">No additional details.</p>')+'</article>';
}
function customSectionForm(id){
 const s=id?arr("customSections").find(x=>x.id===id):null;
 $("#modalRoot").innerHTML='<div class="modal-backdrop" data-close><div class="modal"><div class="modal-head"><h2>'+(s?"Edit custom section":"Create custom section")+'</h2><button class="icon-button" data-close aria-label="Close">×</button></div><div class="modal-body"><form id="customSectionForm" class="modal-form"><label class="field full">Section name<input name="name" maxlength="70" required value="'+esc(s?.name||"")+'" placeholder="e.g. Funding applications"></label><label class="field full">Purpose / description<textarea name="description" rows="3" placeholder="What will you organise here?">'+esc(s?.description||"")+'</textarea></label><label class="field full">Your custom fields<textarea name="fields" rows="3" required placeholder="Deadline, Status, Institution, Notes">'+esc(sectionFields(s).join(", ")||"Date, Status, Notes")+'</textarea><small>Separate field names with commas or new lines. You can add up to 15 fields. A record title is included automatically.</small></label><div class="modal-actions field full"><button type="button" class="btn btn-secondary" data-close>Cancel</button><button class="btn btn-primary">Save section</button></div></form></div></div></div>';
 $("#customSectionForm").onsubmit=async e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  const name=String(fd.get("name")||"").trim();
  const description=String(fd.get("description")||"").trim();
  const fields=[...new Set(String(fd.get("fields")||"").split(/[,\n]/).map(x=>x.trim()).filter(Boolean))];
  if(!fields.length){toast("Add at least one custom field.",true);return}
  if(fields.length>15){toast("Use no more than 15 custom fields per section.",true);return}
  const payload={name,description,fields};
  try{
   if(demo){
    if(s)Object.assign(s,payload);
    else{const order=sectionsMaxOrder();data.customSections.unshift({id:crypto.randomUUID(),...payload,sort_order:order,created_at:new Date().toISOString()})}
    saveDemo();
   }else{
    if(s){const {error}=await db.from("custom_sections").update(payload).eq("id",id).eq("user_id",user.id);if(error)throw error}
    else{const {error}=await db.from("custom_sections").insert({user_id:user.id,...payload,sort_order:sectionsMaxOrder()});if(error)throw error}
   }
   $("#modalRoot").innerHTML="";await load();render();toast(s?"Section updated.":"Section created.");
  }catch(err){toast(err.message||"Could not save section.",true)}
 };
}
function sectionsMaxOrder(){return arr("customSections").reduce((m,s)=>Math.max(m,Number(s.sort_order)||0),-1)+1}
function customRecordForm(sectionId,recordId){
 const s=arr("customSections").find(x=>x.id===sectionId);
 if(!s){toast("This section could not be found.",true);return}
 const r=recordId?arr("customRecords").find(x=>x.id===recordId):null;
 const values=r?.record_data||{};
 const fields=sectionFields(s).map((name,i)=>{
  const type=customInputType(name),v=values[name]??"";
  if(type==="textarea")return '<label class="field full">'+esc(name)+'<textarea name="field_'+i+'" rows="3">'+esc(v)+'</textarea></label>';
  return '<label class="field">'+esc(name)+'<input name="field_'+i+'" type="'+type+'" value="'+esc(v)+'"></label>';
 }).join("");
 $("#modalRoot").innerHTML='<div class="modal-backdrop" data-close><div class="modal"><div class="modal-head"><h2>'+(r?"Edit record":"Add record")+' · '+esc(s.name)+'</h2><button class="icon-button" data-close aria-label="Close">×</button></div><div class="modal-body"><form id="customRecordForm" class="modal-form"><label class="field full">Record title<input name="title" maxlength="180" required value="'+esc(r?.title||"")+'" placeholder="Give this record a clear title"></label>'+fields+'<div class="modal-actions field full"><button type="button" class="btn btn-secondary" data-close>Cancel</button><button class="btn btn-primary">Save record</button></div></form></div></div></div>';
 $("#customRecordForm").onsubmit=async e=>{
  e.preventDefault();
  const fd=new FormData(e.target),title=String(fd.get("title")||"").trim(),record_data={};
  sectionFields(s).forEach((name,i)=>{record_data[name]=String(fd.get("field_"+i)||"").trim()});
  try{
   if(demo){
    if(r)Object.assign(r,{title,record_data});
    else data.customRecords.unshift({id:crypto.randomUUID(),section_id:sectionId,title,record_data,created_at:new Date().toISOString()});
    saveDemo();
   }else{
    const payload={title,record_data};
    if(r){const {error}=await db.from("custom_section_records").update(payload).eq("id",recordId).eq("user_id",user.id);if(error)throw error}
    else{const {error}=await db.from("custom_section_records").insert({user_id:user.id,section_id:sectionId,...payload});if(error)throw error}
   }
   $("#modalRoot").innerHTML="";await load();render();toast(r?"Record updated.":"Record added.");
  }catch(err){toast(err.message||"Could not save record.",true)}
 };
}
async function deleteCustomSection(id){
 const s=arr("customSections").find(x=>x.id===id);
 if(!s||!confirm('Delete "'+s.name+'" and all records inside it? This cannot be undone.'))return;
 try{
  if(demo){data.customSections=arr("customSections").filter(x=>x.id!==id);data.customRecords=arr("customRecords").filter(x=>x.section_id!==id);saveDemo()}
  else{const {error}=await db.from("custom_sections").delete().eq("id",id).eq("user_id",user.id);if(error)throw error}
  if(activeCustomSectionId===id)activeCustomSectionId=null;
  await load();render();toast("Section and its records deleted.");
 }catch(err){toast(err.message||"Could not delete section.",true)}
}
async function deleteCustomRecord(id){
 const r=arr("customRecords").find(x=>x.id===id);
 if(!r||!confirm('Delete "'+r.title+'" ? This cannot be undone.'))return;
 try{
  if(demo){data.customRecords=arr("customRecords").filter(x=>x.id!==id);saveDemo()}
  else{const {error}=await db.from("custom_section_records").delete().eq("id",id).eq("user_id",user.id);if(error)throw error}
  await load();render();toast("Record deleted.");
 }catch(err){toast(err.message||"Could not delete record.",true)}
}
async function moveCustomSection(id,direction){
 const ordered=arr("customSections").slice().sort((a,b)=>(a.sort_order||0)-(b.sort_order||0));
 const i=ordered.findIndex(x=>x.id===id),j=i+(direction==="up"?-1:1);
 if(i<0||j<0||j>=ordered.length)return;
 const a=ordered[i],b=ordered[j],av=a.sort_order||i,bv=b.sort_order||j;
 try{
  if(demo){a.sort_order=bv;b.sort_order=av;saveDemo()}
  else{
   const first=await db.from("custom_sections").update({sort_order:bv}).eq("id",a.id).eq("user_id",user.id);if(first.error)throw first.error;
   const second=await db.from("custom_sections").update({sort_order:av}).eq("id",b.id).eq("user_id",user.id);if(second.error)throw second.error;
  }
  await load();render();
 }catch(err){toast(err.message||"Could not reorder sections.",true)}
}
async function openStoredFile(path){
 if(demo||!db){toast("Private file downloads become available after cloud setup. Demo mode does not store uploaded files.",true);return}
 const tab=window.open("about:blank","_blank");
 try{
  const {data:d,error}=await db.storage.from("research-files").createSignedUrl(path,120);
  if(error)throw error;
  if(tab)tab.location=d.signedUrl;else window.location.href=d.signedUrl;
 }catch(err){if(tab)tab.close();toast(err.message||"Could not open the file.",true)}
}

function render(){
 const c=cfg[page];
 $("#breadcrumbCurrent").textContent=page==="dashboard"?"Overview":page==="settings"?"Settings & backup":page==="custom"?"My custom sections":(c?.title||"Workspace");
 $("#pageContent").innerHTML=page==="dashboard"?dashboard():page==="settings"?settings():page==="custom"?customPage():c?collection(page):'<div class="empty-state"><strong>Section not found</strong><p>Choose a section from the navigation.</p></div>';
 $("#sideNav").querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 const customCount=$("#countCustom");if(customCount)customCount.textContent=arr("customSections").length;
 $$("#pageContent [data-page]").forEach(b=>b.onclick=()=>go(b.dataset.page));
 $$("[data-add]").forEach(b=>b.onclick=()=>form(b.dataset.add));
 $$("[data-edit]").forEach(b=>b.onclick=()=>form(b.dataset.edit,b.dataset.id));
 $$("[data-del]").forEach(b=>b.onclick=()=>del(b.dataset.del,b.dataset.id));
 $$("[data-close]").forEach(b=>b.onclick=e=>{if(e.target===b||b.tagName==="BUTTON")$("#modalRoot").innerHTML=""});
 const f=$("#filterInput");if(f)f.oninput=()=>{query=f.value;render()};
 const out=$("#settingsOut");if(out)out.onclick=logout;
 const ex=$("#exportData");if(ex)ex.onclick=()=>{const a=document.createElement("a"),u=URL.createObjectURL(new Blob([JSON.stringify({exported_at:new Date().toISOString(),data},null,2)],{type:"application/json"}));a.href=u;a.download="nayeem-research-backup.json";a.click();URL.revokeObjectURL(u)};
 $$("[data-custom-add-section]").forEach(b=>b.onclick=()=>customSectionForm());
 $$("[data-custom-edit-section]").forEach(b=>b.onclick=()=>customSectionForm(b.dataset.customEditSection));
 $$("[data-custom-open]").forEach(b=>b.onclick=()=>{activeCustomSectionId=b.dataset.customOpen;query="";render()});
 $$("[data-custom-back]").forEach(b=>b.onclick=()=>{activeCustomSectionId=null;query="";render()});
 $$("[data-custom-delete-section]").forEach(b=>b.onclick=()=>deleteCustomSection(b.dataset.customDeleteSection));
 $$("[data-custom-move]").forEach(b=>b.onclick=()=>moveCustomSection(b.dataset.id,b.dataset.customMove));
 $$("[data-custom-add-record]").forEach(b=>b.onclick=()=>customRecordForm(b.dataset.customAddRecord));
 $$("[data-custom-edit-record]").forEach(b=>b.onclick=()=>{const r=arr("customRecords").find(x=>x.id===b.dataset.customEditRecord);if(r)customRecordForm(r.section_id,r.id)});
 $$("[data-custom-delete-record]").forEach(b=>b.onclick=()=>deleteCustomRecord(b.dataset.customDeleteRecord));
 $$("[data-file]").forEach(b=>b.onclick=()=>openStoredFile(b.dataset.file));
 if(window.lucide)lucide.createIcons();
}
function go(p){page=p;query="";$("#sidebar").classList.remove("open");render();scrollTo(0,0)}
function show(){ $("#authView").classList.add("hidden");$("#appShell").classList.remove("hidden");$("#demoBanner").classList.toggle("hidden",!demo);let n=user?.user_metadata?.full_name||user?.email?.split("@")[0]||"Researcher";$("#sidebarUserName").textContent=n;$("#sidebarUserEmail").textContent=demo?"Browser demo":user?.email;$("#userAvatar").textContent=n.split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();$("#topAvatar").textContent=$("#userAvatar").textContent;$("#topbarDate").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"});render()}
async function logout(skipRemote=false){
 if(!demo&&!skipRemote&&db){try{await db.auth.signOut()}catch(e){console.error("Sign-out error:",e)}}
 user=null;demo=false;recoveryMode=false;activeCustomSectionId=null;
 $("#appShell").classList.add("hidden");$("#authView").classList.remove("hidden");
 setAuthMode("signin");
}
function setAuthMode(mode){
 authMode=mode;recoveryMode=mode==="recovery";
 const signup=mode==="signup",recovery=mode==="recovery";
 $("#authTitle").textContent=signup?"Create your account":recovery?"Choose a new password":"Welcome back";
 $("#authSubtitle").textContent=signup?"Create your private research workspace account.":recovery?"Enter a new password for your account.":"Sign in to continue to your private research workspace.";
 $("#authPasswordLabel").childNodes[0].nodeValue=recovery?"New password": "Password";
 $("#authPassword").autocomplete=signup||recovery?"new-password":"current-password";
 $("#authPassword").placeholder=recovery?"Enter a new password":"Enter your password";
 $("#authNameWrap").classList.toggle("hidden",!signup);
 $("#authName").required=signup;
 $("#authPassword").required=true;
 $("#authSubmit").textContent=signup?"Create account":recovery?"Update password":"Sign in";
 $("#toggleAuthMode").classList.toggle("hidden",recovery);
 $("#resetPassword").classList.toggle("hidden",signup||recovery);
 $("#toggleAuthMode").textContent=signup?"Back to sign in":"Create account";
}
async function init(){
 setAuthMode("signin");
 const c=window.RESEARCH_CONFIG||{};
 const key=String(c.SUPABASE_ANON_KEY||"").trim();
 const url=String(c.SUPABASE_URL||"").trim();
 const ready=url.startsWith("https://")&&!url.includes("YOUR-PROJECT")&&key.length>20&&!key.includes("YOUR_")&&!key.includes("PASTE_");
 if(ready&&window.supabase){
  try{
   db=window.supabase.createClient(url,key);
   db.auth.onAuthStateChange((ev,s)=>{
    if(ev==="PASSWORD_RECOVERY"){
     setAuthMode("recovery");
     $("#authMessage").textContent="Choose a new password to finish account recovery.";
     $("#appShell").classList.add("hidden");$("#authView").classList.remove("hidden");
    }
    if(ev==="SIGNED_OUT"&&!demo)setTimeout(()=>logout(true),0);
   });
   const {data:sessionData,error:sessionError}=await db.auth.getSession();
   if(sessionError)throw sessionError;
   if(sessionData?.session&&!recoveryMode){
    user=sessionData.session.user;
    try{await load();show()}catch(err){$("#authMessage").textContent="You are signed in, but the workspace database is not ready: "+err.message}
   }
   $("#configNotice").textContent="Private cloud connection detected. Create your account or sign in to open your personal research data.";
  }catch(err){
   db=null;
   $("#configNotice").textContent="Supabase connection could not be initialized. Check the project URL and publishable key in workspace/config.js.";
   $("#authMessage").textContent=err.message||"Could not connect to the private workspace.";
  }
 }else{
  $("#configNotice").textContent="Private account creation, sign-in, password recovery and cloud uploads are not active yet. Add the Supabase publishable key in workspace/config.js and run database/setup.sql. Demo mode is available for testing only.";
 }
 $("#authForm").onsubmit=async e=>{
  e.preventDefault();
  const email=$("#authEmail").value.trim(),password=$("#authPassword").value;
  $("#authMessage").textContent="";
  if(!db){
   $("#authMessage").textContent="Private accounts cannot be created until the Supabase publishable key is configured in workspace/config.js. You can explore Demo mode, but it is stored only in this browser.";
   return;
  }
  $("#authSubmit").disabled=true;
  try{
   if(authMode==="recovery"){
    const {error}=await db.auth.updateUser({password});
    if(error)throw error;
    $("#authPassword").value="";
    setAuthMode("signin");
    $("#authMessage").textContent="Your password has been updated. Sign in with your new password.";
    return;
   }
   if(authMode==="signup"){
    const {data:r,error}=await db.auth.signUp({email,password,options:{data:{full_name:$("#authName").value.trim()},emailRedirectTo:window.location.href.split("#")[0]}});
    if(error)throw error;
    if(!r.session){
     $("#authMessage").textContent="Your account registration was received. Check your email and confirm the verification link before signing in.";
     return;
    }
    user=r.user;await load();show();
   }else{
    const {data:r,error}=await db.auth.signInWithPassword({email,password});
    if(error)throw error;
    if(!r.session)throw new Error("Sign-in did not create a session. Check your email confirmation.");
    user=r.user;await load();show();
   }
  }catch(err){$("#authMessage").textContent=err.message||"Authentication failed."}
  finally{$("#authSubmit").disabled=false}
 };
 $("#toggleAuthMode").onclick=()=>setAuthMode(authMode==="signin"?"signup":"signin");
 $("#resetPassword").onclick=async()=>{
  if(!db){$("#authMessage").textContent="Password recovery becomes available after Supabase is configured.";return}
  const email=$("#authEmail").value.trim();
  if(!email){$("#authMessage").textContent="Enter your account email address first.";$("#authEmail").focus();return}
  const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:window.location.href.split("#")[0]});
  $("#authMessage").textContent=error?"Could not send reset email: "+error.message:"Password recovery email sent. Open the link in your email to choose a new password.";
 };
 $("#demoButton").onclick=()=>{
  demo=true;user={email:"demo@local.workspace",user_metadata:{full_name:"Researcher"}};
  data={...structuredClone(sample),...(JSON.parse(localStorage.getItem("nayeemResearchDemo")||"null")||{})};
  data.customSections=Array.isArray(data.customSections)?data.customSections:[];
  data.customRecords=Array.isArray(data.customRecords)?data.customRecords:[];
  saveDemo();show();
 };
 $("#sideNav").onclick=e=>{const b=e.target.closest("[data-page]");if(b)go(b.dataset.page)};
 $("#mobileMenuButton").onclick=()=>$("#sidebar").classList.toggle("open");
 $("#signOutButton").onclick=logout;
 $("#globalSearch").oninput=e=>{query=e.target.value;render()};
 $("#demoBannerDismiss").onclick=()=>$("#demoBanner").classList.add("hidden");
 document.addEventListener("click",e=>{const close=e.target.closest("[data-close]");if(close&&(e.target===close||close.tagName==="BUTTON"))$("#modalRoot").innerHTML="";});
 if(window.lucide)lucide.createIcons();
}
document.addEventListener("DOMContentLoaded",init)})();