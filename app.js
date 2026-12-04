const API_BASE = "https://dchmgbhywyvprnhcjuma.supabase.co/functions/v1/jd-platform-api";
const SUPABASE_PUBLIC_KEY = "sb_publishable_Z7IAXc3Mcot4omAC6Al5EQ_7FR2vk99";

const fallbackProjects = [
  {name:"WA-AutoBot",category:"WhatsApp automation",description:"WhatsApp automation project with a dedicated bot interface and pairing workflow.",status:"Existing",url:"https://scanzybwoy123.github.io/WA-AutoBot/"},
  {name:"PulsePrep",category:"Education technology",description:"A nursing and health-sciences learning platform with practice questions and exam preparation.",status:"Existing",url:"https://scanzybwoy123.github.io/PulsePrep/"},
  {name:"Shining and Brighting",category:"Digital platform",description:"A platform in the Junior Dangote project ecosystem.",status:"In Development"},
  {name:"Instagram automation",category:"Social integration",description:"Planned social publishing and workflow integration.",status:"Upcoming"},
  {name:"YouTube automation",category:"Social integration",description:"Planned YouTube workflow and channel integration.",status:"Upcoming"},
  {name:"TikTok automation",category:"Social integration",description:"Planned TikTok workflow and publishing integration.",status:"Upcoming"}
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

function renderProjects(projects){
  const grid=document.getElementById("projectGrid");
  if(!grid)return;
  grid.innerHTML=projects.map(project=>{
    const url=project.public_url || project.url || "";
    const safeUrl = /^https:\/\//i.test(url) ? url : "";
    return `<article class="project-card"><div class="project-top"><span class="project-symbol">${escapeHTML(project.symbol || symbolFor(project.name))}</span><span class="project-status">${escapeHTML(displayStatus(project.status))}</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description || project.category || "Junior Dangote project")}</p>${safeUrl? `<a class="project-link" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener">Explore project ↗</a>` : '<span class="project-link disabled">Details coming soon</span>'}</article>`;
  }).join("");
}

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
    renderProjects(result.projects.length ? result.projects : fallbackProjects);
  }catch(error){
    try{
      const response=await fetch("data/projects.json",{cache:"no-store"});
      if(!response.ok)throw new Error("Project registry unavailable");
      const data=await response.json();
      renderProjects(Array.isArray(data.projects)?data.projects:fallbackProjects);
    }catch(fallbackError){
      renderProjects(fallbackProjects);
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
