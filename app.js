const fallbackProjects = [
  {name:"WA-AutoBot",category:"WhatsApp automation",description:"WhatsApp automation project with a dedicated bot interface and pairing workflow.",status:"Existing",url:"https://scanzybwoy123.github.io/WA-AutoBot/".replace("scanzybw123","scanzybw123")},
  {name:"PulsePrep",category:"Education technology",description:"A nursing and health-sciences learning platform with practice questions and exam preparation.",status:"Existing",url:"https://scanzybwoy123.github.io/PulsePrep/".replace("scanzybw123","scanzybw123")},
  {name:"Shining and Brighting",category:"Digital platform",description:"A platform in the Junior Dangote project ecosystem.",status:"In Development"},
  {name:"Instagram automation",category:"Social integration",description:"Planned social publishing and workflow integration.",status:"Upcoming"},
  {name:"YouTube automation",category:"Social integration",description:"Planned YouTube workflow and channel integration.",status:"Upcoming"},
  {name:"TikTok automation",category:"Social integration",description:"Planned TikTok workflow and publishing integration.",status:"Upcoming"}
];
const symbolFor = name => name.split(/[^a-z0-9]/i).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase() || "JD";
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderProjects(projects){
  const grid=document.getElementById("projectGrid");
  if(!grid)return;
  grid.innerHTML=projects.map(project=>{
    const url=project.url && /^https:\/\//i.test(project.url) ? project.url : "";
    return `<article class="project-card"><div class="project-top"><span class="project-symbol">${escapeHTML(project.symbol || symbolFor(project.name))}</span><span class="project-status">${escapeHTML(project.status || "Existing")}</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description || project.category || "Junior Dangote project")}</p>${url? `<a class="project-link" href="${escapeHTML(url)}" target="_blank" rel="noopener">Explore project ↗</a>` : '<span class="project-link disabled">Details coming soon</span>'}</article>`;
  }).join("");
}
async function loadProjects(){
  try{
    const response=await fetch("data/projects.json",{cache:"no-store"});
    if(!response.ok)throw new Error("Project registry unavailable");
    const data=await response.json();
    renderProjects(Array.isArray(data.projects)?data.projects:fallbackProjects);
  }catch(error){renderProjects(fallbackProjects);}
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
document.getElementById("enquiryForm")?.addEventListener("submit",event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const subject=encodeURIComponent("Junior Dangote project enquiry — "+form.get("service"));
  const body=encodeURIComponent("Name: "+form.get("name")+"\nContact: "+form.get("contact")+"\nService: "+form.get("service")+"\n\nProject details:\n"+(form.get("details")||"Not provided"));
  document.getElementById("formStatus").textContent="Opening your email app to send this enquiry…";
  window.location.href="mailto:scanzybwoy8@gmail.com?subject="+subject+"&body="+body;
});
loadProjects();