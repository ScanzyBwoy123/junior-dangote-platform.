const API_BASE = "https://dchmgbhywyvprnhcjuma.supabase.co/functions/v1/jd-platform-api";
const SUPABASE_PUBLIC_KEY = "sb_publishable_Z7IAXc3Mcot4omAC6Al5EQ_7FR2vk99";

const fallbackProjects = [
  {name:"WA-AutoBot",category:"WhatsApp automation",description:"A WhatsApp automation bot with a dedicated interface for pairing a session and using its supported commands and workflows.",status:"Existing",url:"https://scanzybwoy123.github.io/WA-AutoBot/"},
  {name:"PulsePrep",category:"Education technology",description:"A nursing and health-sciences learning platform for topic-based revision, practice questions, exam preparation and guided study support.",status:"Existing",url:"https://scanzybwoy123.github.io/PulsePrep/"},
  {name:"Shining and Brighting",category:"Digital platform",description:"A platform in the Junior Dangote project ecosystem.",status:"In Development"},
  {name:"Instagram automation",category:"Social integration",description:"Planned social publishing and workflow integration.",status:"Upcoming"},
  {name:"YouTube automation",category:"Social integration",description:"Planned YouTube workflow and channel integration.",status:"Upcoming"},
  {name:"TikTok automation",category:"Social integration",description:"Planned TikTok workflow and publishing integration.",status:"Upcoming"}
,
  {"name":"DevTools API","category":"Developer tools","description":"A lightweight, rule-based developer API for generating practice multiple-choice questions and structured educational content without relying on a paid AI service.","status":"In Development","url":"https://github.com/ScanzyBwoy123/devtools-api"},
  {"name":"AI Science Cartoon Studio","category":"Education technology","description":"An educational science-content project with a browser video-renderer module for illustrated scenes, timed subtitles, transitions and video export in browser-supported formats. The renderer requires integration with the main app.","status":"In Development","url":"https://github.com/ScanzyBwoy123/-ai-science-cartoon-studio"},
  {"name":"Junior Dangote Assistant","category":"AI assistant","description":"A digital assistant project in the Junior Dangote ecosystem.","status":"In Development","url":"https://github.com/ScanzyBwoy123/dangote-junior-assistant"},
  {"name":"Junior Dangote Twin","category":"AI assistant","description":"The AI digital twin of Junior Dangote, designed to represent the Junior Dangote identity through conversational interaction, memory and voice capabilities.","status":"In Development","url":"https://github.com/ScanzyBwoy123/junior-dangote-twin"},
  {"name":"TokBoost GH","category":"Digital platform","description":"A digital platform currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/TokBoost-GH"},
  {"name":"PulsePrep Shareable Exams","category":"Education technology","description":"A standalone, mobile-friendly nursing exam builder for creating and editing questions, previewing and marking practice tests, and sharing exams through links or downloadable HTML files. AI question generation is optional and requires a separately configured endpoint.","status":"In Development","url":"https://github.com/ScanzyBwoy123/-PulsePrep-Shareable-Exams"},
  {"name":"GoalMind AI","category":"Sports analytics","description":"An AI-powered football analysis project that uses historical match data to estimate match outcomes, goal patterns and other football statistics.","status":"In Development","url":"https://github.com/ScanzyBwoy123/GoalMind-AI"},
  {"name":"SnapShare","category":"Photo sharing","description":"An event photo-sharing platform designed to let organisers upload photo collections and give visitors a place to browse and download shared images.","status":"In Development","url":"https://github.com/ScanzyBwoy123/snapshare"},
  {"name":"LectureNote AI","category":"Education technology","description":"An education-focused project currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/LectureNote-AI"},
  {"name":"ArtifyGH","category":"Creative platform","description":"A creative digital project currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/ArtifyGH"},
  {"name":"JD IQ","category":"Research and intelligence","description":"A long-term scientific intelligence and discovery system for multidisciplinary research, hypothesis evaluation, computational experiments and evidence-based verification, developed through controlled and traceable stages.","status":"In Development","url":"https://github.com/ScanzyBwoy123/jd-iq"},
  {"name":"ResearchMate AI","category":"Research technology","description":"An AI-powered academic research and innovation platform intended to support literature discovery, research writing, data analysis, source verification and the development of research ideas.","status":"In Development","url":"https://github.com/ScanzyBwoy123/researchmate-ai-"},
  {"name":"JU LIVE","category":"Digital platform","description":"A digital platform currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/JU_LIVE"},
  {"name":"Junior Notepad","category":"Productivity","description":"A lightweight note-taking and text-editing application being developed with local note saving, search, pinned notes, folders, themes and import/export tools.","status":"In Development","url":"https://github.com/ScanzyBwoy123/junior-notepad"},
  {"name":"Brain Battle: Science Edition","category":"Education technology","description":"A science-themed learning and challenge project currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/-brain-battle-science-edition"},
  {"name":"Mini Task Tracker","category":"Productivity","description":"A lightweight task-tracking project currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/mini-task-tracker"},
  {"name":"Hacker Pro CS","category":"Computing education","description":"An educational computing and cybersecurity project.","status":"In Development","url":"https://github.com/ScanzyBwoy123/Hacker-Pro-CS"},
  {"name":"MayGad","category":"Digital platform","description":"A digital project currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/MayGad"},
  {"name":"Pro","category":"Digital platform","description":"A digital project currently under development.","status":"In Development","url":"https://github.com/ScanzyBwoy123/Pro"}
];
const symbolFor = name => name.split(/[^a-z0-9]/i).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase() || "JD";
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const displayStatus = value => ({
  existing:"Existing",
  in_development:"In Development",
  upcoming:"Upcoming",
  paused:"Paused",
  archived:"Archived"
}[String(value || "").toLowerCase()] || String(value || "Existing"));

const projectCategoryByName = {
  "WA-AutoBot":"Automation",
  "PulsePrep":"Education",
  "Shining and Brighting":"Digital Platforms",
  "Instagram automation":"Automation",
  "YouTube automation":"Automation",
  "TikTok automation":"Automation",
  "DevTools API":"Developer Tools",
  "AI Science Cartoon Studio":"Education",
  "Junior Dangote Assistant":"AI & Assistants",
  "Junior Dangote Twin":"AI & Assistants",
  "TokBoost GH":"Digital Platforms",
  "PulsePrep Shareable Exams":"Education",
  "GoalMind AI":"Sports & Analytics",
  "SnapShare":"Photography",
  "LectureNote AI":"Education",
  "ArtifyGH":"Creative & Media",
  "JD IQ":"Research & Intelligence",
  "ResearchMate AI":"Research & Intelligence",
  "JU LIVE":"Digital Platforms",
  "Junior Notepad":"Productivity",
  "Brain Battle: Science Edition":"Education",
  "Mini Task Tracker":"Productivity",
  "Hacker Pro CS":"Computing Education",
  "MayGad":"Digital Platforms",
  "Pro":"Digital Platforms"
};

let allProjects = [];

function categoryFor(project){
  return project.category || projectCategoryByName[project.name] || "Digital Platforms";
}

function normalizedStatus(project){
  return String(project.status || "Existing").toLowerCase().replace(/\s+/g,"_");
}

function updateProjectFilters(projects){
  const categorySelect = document.getElementById("projectCategoryFilter");
  if(!categorySelect)return;
  const current = categorySelect.value || "all";
  const categories = [...new Set(projects.map(categoryFor))].sort((a,b)=>a.localeCompare(b));
  categorySelect.innerHTML = '<option value="all">All categories</option>' +
    categories.map(category=>`<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  categorySelect.value = categories.includes(current) ? current : "all";
}

function renderProjects(projects){
  const grid=document.getElementById("projectGrid");
  if(!grid)return;
  const categoryFilter = document.getElementById("projectCategoryFilter")?.value || "all";
  const statusFilter = document.getElementById("projectStatusFilter")?.value || "all";
  const filtered = projects.filter(project =>
    (categoryFilter === "all" || categoryFor(project) === categoryFilter) &&
    (statusFilter === "all" || normalizedStatus(project) === statusFilter)
  );
  const count = document.getElementById("projectCount");
  if(count){
    count.textContent = `Showing ${filtered.length} of ${projects.length} projects`;
  }
  if(!filtered.length){
    grid.innerHTML = '<div class="project-empty">No projects match these filters. Try another category or status.</div>';
    return;
  }
  grid.innerHTML=filtered.map(project=>{
    const url=project.public_url || project.url || project.repository_url || "";
    const safeUrl = /^https:\/\//i.test(url) ? url : "";
    const category = categoryFor(project);
    const status = normalizedStatus(project);
    return `<article class="project-card">
      <div class="project-top">
        <span class="project-symbol">${escapeHTML(project.symbol || symbolFor(project.name))}</span>
        <span class="project-status status-${escapeHTML(status)}">${escapeHTML(displayStatus(project.status))}</span>
      </div>
      <span class="project-category">${escapeHTML(category)}</span>
      <h3>${escapeHTML(project.name)}</h3>
      <p>${escapeHTML(project.description || "Junior Dangote digital project.")}</p>
      ${safeUrl? `<a class="project-link" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener">Explore project <span aria-hidden="true">↗</span></a>` : '<span class="project-link disabled">Details coming soon</span>'}
    </article>`;
  }).join("");
}

function setProjects(projects){
  allProjects = Array.isArray(projects) ? projects : [];
  updateProjectFilters(allProjects);
  renderProjects(allProjects);
}

document.getElementById("projectCategoryFilter")?.addEventListener("change",()=>renderProjects(allProjects));
document.getElementById("projectStatusFilter")?.addEventListener("change",()=>renderProjects(allProjects));

async function loadProjects(){
  try{
    const response=await fetch(API_BASE+"/projects",{
      method:"GET",
      headers:{"apikey":SUPABASE_PUBLIC_KEY},
      cache:"no-store"
    });
    if(!response.ok)throw new Error("Live project service unavailable");
    const result=await response.json();
    if(!result.ok || !Array.isArray(result.projects))throw new Error("Invalid project response");
    setProjects(result.projects.length ? result.projects : fallbackProjects);
  }catch(error){
    try{
      const response=await fetch("data/projects.json",{cache:"no-store"});
      if(!response.ok)throw new Error("Project registry unavailable");
      const data=await response.json();
      setProjects(Array.isArray(data.projects)?data.projects:fallbackProjects);
    }catch(fallbackError){
      setProjects(fallbackProjects);
    }
  }
}

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle?.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mainNav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle?.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();

const enquiryForm=document.getElementById("enquiryForm");
const formStatus=document.getElementById("formStatus");
enquiryForm?.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity())return;
  const submitButton=enquiryForm.querySelector('button[type="submit"]');
  const form=new FormData(enquiryForm);
  const payload={
    customer_name:String(form.get("customer_name") || "").trim(),
    email:String(form.get("email") || "").trim(),
    service:String(form.get("service") || "").trim(),
    message:String(form.get("message") || "").trim(),
    website:String(form.get("website") || "").trim()
  };
  submitButton.disabled=true;
  submitButton.textContent="Sending enquiry…";
  formStatus.textContent="Submitting your enquiry securely…";
  formStatus.setAttribute("aria-live","polite");
  try{
    const response=await fetch(API_BASE+"/enquiries",{
      method:"POST",
      headers:{
        "apikey":SUPABASE_PUBLIC_KEY,
        "Content-Type":"application/json"
      },
      body:JSON.stringify(payload)
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok || !result.ok){
      throw new Error(result.error || "Your enquiry could not be submitted. Please try again.");
    }
    enquiryForm.reset();
    formStatus.textContent="Your enquiry has been received. Junior Dangote will follow up using your email address.";
  }catch(error){
    formStatus.textContent=error.message || "Unable to submit your enquiry right now. Please contact us through WhatsApp.";
  }finally{
    submitButton.disabled=false;
    submitButton.innerHTML='Send project enquiry <span>↗</span>';
  }
});

loadProjects();
