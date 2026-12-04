(() => {
  "use strict";
  const API_BASE = "https://dchmgbhywyvprnhcjuma.supabase.co/functions/v1/jd-platform-api";
  const SUPABASE_URL = "https://dchmgbhywyvprnhcjuma.supabase.co";
  const SUPABASE_PUBLIC_KEY = "sb_publishable_Z7IAXc3Mcot4omAC6Al5EQ_7FR2vk99";
  const $ = (id) => document.getElementById(id);
  const statusLabels = {new:"New",in_progress:"In progress",responded:"Responded",closed:"Closed",spam:"Spam"};
  const projectStatusLabels = {existing:"Existing",in_development:"In development",upcoming:"Upcoming",paused:"Paused",archived:"Archived"};
  const client = window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY, {
    auth: {persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
  });
  let enquiries = [];
  let projects = [];
  let activeTab = "overview";

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});
  };
  const setNotice = (message, target="globalNotice") => { const el=$(target); if(el) el.textContent=message || ""; };
  const setTab = (tab) => {
    activeTab=tab;
    document.querySelectorAll(".tab").forEach(button=>button.classList.toggle("active",button.dataset.tab===tab));
    document.querySelectorAll(".panel").forEach(panel=>panel.classList.toggle("active",panel.id==="panel-"+tab));
  };
  async function api(path, options={}) {
    const {data:{session}} = await client.auth.getSession();
    if(!session?.access_token) throw new Error("Your session has expired. Please sign in again.");
    const headers = {"apikey":SUPABASE_PUBLIC_KEY,"Authorization":"Bearer "+session.access_token,...(options.body?{"Content-Type":"application/json"}:{}),...(options.headers||{})};
    const response=await fetch(API_BASE+path,{...options,headers});
    const body=await response.json().catch(()=>({}));
    if(!response.ok || body.ok===false) throw new Error(body.error || "The request could not be completed.");
    return body;
  }
  function showDashboard(email, role) {
    $("loginView").hidden=true;
    $("dashboardView").hidden=false;
    $("adminIdentity").textContent=(email || "Administrator")+" · "+(role || "admin");
    loadAll();
  }
  function showLogin(message="") {
    $("dashboardView").hidden=true;
    $("loginView").hidden=false;
    setNotice(message,"loginNotice");
  }
  async function verifyAdmin() {
    try {
      const result=await api("/admin/me");
      if(!result.is_admin) throw new Error("This account is not authorised for Junior Dangote administration.");
      showDashboard($("loginEmail").value || (await client.auth.getUser()).data.user?.email, result.role);
    } catch(error) {
      await client.auth.signOut();
      showLogin(error.message || "Administrator access could not be verified.");
    }
  }
  async function loadAll() {
    setNotice("Loading dashboard data…");
    try {
      const [enquiryResult,projectResult]=await Promise.all([api("/admin/enquiries?limit=100"),api("/admin/projects")]);
      enquiries=enquiryResult.enquiries || [];
      projects=projectResult.projects || [];
      renderEnquiries();
      renderProjects();
      renderStats();
      setNotice("");
    } catch(error) { setNotice(error.message); }
  }
  function renderStats() {
    const fresh=enquiries.filter(item=>item.status==="new").length;
    $("statTotal").textContent=enquiries.length;
    $("statNew").textContent=fresh;
    $("statProjects").textContent=projects.filter(item=>item.status!=="archived").length;
    $("newCount").textContent=fresh;
    $("enquiryTotalCount").textContent=enquiries.length;
    $("projectCount").textContent=projects.length;
    $("projectListCount").textContent=projects.length;
    const counts={new:fresh,in_progress:0,responded:0,closed:0,spam:0};
    enquiries.forEach(item=>{if(Object.prototype.hasOwnProperty.call(counts,item.status))counts[item.status]++;});
    $("countNew").textContent=counts.new;
    $("countInProgress").textContent=counts.in_progress;
    $("countResponded").textContent=counts.responded;
    $("countClosed").textContent=counts.closed;
    $("countSpam").textContent=counts.spam;
    $("recentEnquiries").innerHTML=enquiries.slice(0,4).map(enquiryCard).join("") || '<p class="muted">No enquiries have arrived yet.</p>';
  }
  function enquiryCard(item) {
    const email=escapeHTML(item.email);
    const name=escapeHTML(item.customer_name);
    const service=escapeHTML(item.service || "General enquiry");
    const status=item.status || "new";
    return `<article class="record">
      <div class="record-head"><div><h3>${name}</h3><div class="record-meta">${email} · ${service}<br>${escapeHTML(formatDate(item.created_at))}${item.phone?" · "+escapeHTML(item.phone):""}</div></div><span class="status ${escapeHTML(status)}">${escapeHTML(statusLabels[status]||status)}</span></div>
      <p class="record-message">${escapeHTML(item.message)}</p>
      <div class="record-actions"><button class="view-enquiry" type="button" data-view-enquiry="${escapeHTML(item.id)}">View full details</button><a class="small-link" href="mailto:${email}?subject=${encodeURIComponent("Re: Junior Dangote enquiry")}">Reply by email ↗</a>
      <label class="filter-label">Update status<select data-enquiry-id="${escapeHTML(item.id)}" class="enquiry-status">
        ${Object.entries(statusLabels).map(([value,label])=>`<option value="${value}" ${value===status?"selected":""}>${label}</option>`).join("")}
      </select></label></div>
    </article>`;
  }
  function renderEnquiries() {
    const filter=$("enquiryFilter").value;
    const query=$("enquirySearch").value.trim().toLowerCase();
    const list=enquiries.filter(item=>{
      const matchesStatus=!filter || item.status===filter;
      const matchesSearch=!query || [item.customer_name,item.email].some(value=>String(value||"").toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
    $("enquiryList").innerHTML=list.map(enquiryCard).join("") || '<p class="muted">No enquiries match your search and filter.</p>';
  }
  function openEnquiryDetails(id) {
    const item=enquiries.find(entry=>entry.id===id);
    if(!item)return;
    const fields=[
      ["Customer",item.customer_name],["Email",item.email],["Phone",item.phone || "Not provided"],
      ["Service",item.service || "General enquiry"],["Received",formatDate(item.created_at)],
      ["Status",statusLabels[item.status] || item.status || "New"],["Message",item.message]
    ];
    $("enquiryDetails").innerHTML=fields.map(([label,value])=>'<div class="detail-field"><span>'+escapeHTML(label)+'</span><p>'+escapeHTML(value)+'</p></div>').join("")+
      '<div class="detail-actions"><a class="primary" href="mailto:'+encodeURIComponent(item.email)+'?subject='+encodeURIComponent("Re: Junior Dangote enquiry")+'">Reply by email ↗</a></div>';
    $("enquiryDialog").showModal();
  }
  function renderProjects() {
    const query=$("projectSearch").value.trim().toLowerCase();
    const statusFilter=$("projectStatusFilter").value;
    const visibilityFilter=$("projectVisibilityFilter").value;
    const filtered=projects.filter(project=>{
      const matchesQuery=!query || [project.name,project.slug].some(value=>String(value||"").toLowerCase().includes(query));
      const matchesStatus=!statusFilter || project.status===statusFilter;
      const matchesVisibility=!visibilityFilter || (visibilityFilter==="public"?Boolean(project.is_public):!project.is_public);
      return matchesQuery && matchesStatus && matchesVisibility;
    });
    $("projectListCount").textContent=filtered.length+" / "+projects.length;
    $("projectList").innerHTML=filtered.map(project=>{
      const status=project.status || "upcoming";
      return `<article class="record">
        <div class="record-head"><div><h3>${escapeHTML(project.name)}</h3><div class="record-meta">/${escapeHTML(project.slug)} · Order ${Number(project.display_order)||0} · ${project.is_public?"Visible publicly":"Hidden from public"}</div></div><span class="status ${escapeHTML(status)}">${escapeHTML(projectStatusLabels[status]||status)}</span></div>
        <p class="record-message">${escapeHTML(project.description || "No description added.")}</p>
        <div class="record-actions"><button class="ghost edit-project" data-project-id="${escapeHTML(project.id)}" type="button">Edit project</button>${project.public_url?`<a class="small-link" href="${escapeHTML(project.public_url)}" target="_blank" rel="noopener">Open public URL ↗</a>`:""}</div>
      </article>`;
    }).join("") || '<p class="muted">No projects found.</p>';
  }
  function resetProjectForm() {
    $("projectForm").reset();
    $("projectId").value="";
    $("projectOrder").value="0";
    $("projectPublic").checked=true;
    $("projectFormTitle").textContent="Add a project";
    $("saveProjectButton").textContent="Add project";
    $("cancelEditButton").hidden=true;
    $("editModeNotice").hidden=true;
  }
  function editProject(id) {
    const item=projects.find(project=>project.id===id);
    if(!item)return;
    $("projectId").value=item.id;
    $("projectName").value=item.name || "";
    $("projectSlug").value=item.slug || "";
    $("projectDescription").value=item.description || "";
    $("projectStatus").value=item.status || "upcoming";
    $("projectUrl").value=item.public_url || "";
    $("projectRepo").value=item.repository_url || "";
    $("projectOrder").value=Number(item.display_order)||0;
    $("projectPublic").checked=Boolean(item.is_public);
    $("projectFormTitle").textContent="Edit project";
    $("saveProjectButton").textContent="Save changes";
    $("cancelEditButton").hidden=false;
    $("editModeNotice").hidden=false;
    $("projectForm").scrollIntoView({behavior:"smooth",block:"start"});
  }
  $("loginForm").addEventListener("submit",async event=>{
    event.preventDefault();
    if(!client){setNotice("Authentication library could not load. Refresh the page and try again.","loginNotice");return;}
    const button=$("loginButton");
    button.disabled=true;button.textContent="Signing in…";setNotice("");
    try {
      const {data,error}=await client.auth.signInWithPassword({email:$("loginEmail").value.trim(),password:$("loginPassword").value});
      if(error)throw error;
      const result=await api("/admin/me");
      if(!result.is_admin)throw new Error("This account is not authorised for administration.");
      showDashboard(data.user?.email,result.role);
    } catch(error) {
      await client.auth.signOut();
      setNotice(error.message || "Sign-in failed.","loginNotice");
    } finally {button.disabled=false;button.innerHTML='Sign in <span>↗</span>';}
  });
  $("logoutButton").addEventListener("click",async()=>{await client.auth.signOut();showLogin("You have signed out.");});
  document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>setTab(button.dataset.tab)));
  document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>setTab(button.dataset.go)));
  $("enquiryFilter").addEventListener("change",renderEnquiries);
  $("enquirySearch").addEventListener("input",renderEnquiries);
  $("closeEnquiryDialog").addEventListener("click",()=>$("enquiryDialog").close());
  ["enquiryList","recentEnquiries"].forEach(containerId=>{
    $(containerId).addEventListener("click",event=>{
      const button=event.target.closest("[data-view-enquiry]");
      if(button)openEnquiryDetails(button.dataset.viewEnquiry);
    });
    $(containerId).addEventListener("change",async event=>{
      const select=event.target.closest(".enquiry-status");
      if(!select)return;
      const old=enquiries.find(item=>item.id===select.dataset.enquiryId)?.status;
      select.disabled=true;
      try {
        await api("/admin/enquiries",{method:"PATCH",body:JSON.stringify({id:select.dataset.enquiryId,status:select.value})});
        const item=enquiries.find(entry=>entry.id===select.dataset.enquiryId);
        if(item)item.status=select.value;
        renderEnquiries();renderStats();setNotice("Enquiry status updated.");
      } catch(error) {select.value=old || "new";setNotice(error.message);}
      finally {select.disabled=false;}
    });
  });
  $("projectList").addEventListener("click",event=>{
    const button=event.target.closest(".edit-project");
    if(button)editProject(button.dataset.projectId);
  });
  $("cancelEditButton").addEventListener("click",()=>{
    const editing=Boolean($("projectId").value);
    if(editing && !window.confirm("Cancel editing? Your unsaved changes will be discarded."))return;
    resetProjectForm();
  });
  ["projectSearch","projectStatusFilter","projectVisibilityFilter"].forEach(id=>$(id).addEventListener(id==="projectSearch"?"input":"change",renderProjects));
  $("projectForm").addEventListener("submit",async event=>{
    event.preventDefault();
    const id=$("projectId").value;
    const payload={
      name:$("projectName").value.trim(),slug:$("projectSlug").value.trim(),
      description:$("projectDescription").value.trim() || null,status:$("projectStatus").value,
      public_url:$("projectUrl").value.trim() || null,repository_url:$("projectRepo").value.trim() || null,
      display_order:Number($("projectOrder").value),is_public:$("projectPublic").checked && $("projectStatus").value!=="archived"
    };
    if(!Number.isInteger(payload.display_order)){setNotice("Display order must be a whole number.");return;}
    const button=$("saveProjectButton");button.disabled=true;button.textContent="Saving…";
    try {
      await api("/admin/projects",{method:id?"PATCH":"POST",body:JSON.stringify(id?{...payload,id}:payload)});
      resetProjectForm();await loadAll();setTab("projects");setNotice(id?"Project updated.":"Project added.");
    } catch(error) {setNotice(error.message);}
    finally {button.disabled=false;button.textContent=$("projectId").value?"Save changes":"Add project";}
  });
  if(!client){showLogin("Authentication library did not load. Check your connection and refresh.");return;}
  client.auth.getSession().then(({data})=>{
    if(data.session)verifyAdmin();else showLogin();
  }).catch(()=>showLogin("Unable to restore your session. Please sign in."));
})();