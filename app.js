const subjects = [
  {name:"English Language",icon:"📖",desc:"Comprehension, grammar & more",colors:["#244d83","#17264d"]},
  {name:"Mathematics",icon:"➗",desc:"Numbers, logic & problem solving",colors:["#51418b","#242451"]},
  {name:"Biology",icon:"🧬",desc:"Life, cells & living systems",colors:["#176c68","#153c50"]},
  {name:"Chemistry",icon:"⚗️",desc:"Atoms, reactions & matter",colors:["#8b4c8e","#45275f"]},
  {name:"Physics",icon:"⚡",desc:"Energy, motion & the universe",colors:["#245b89","#182d58"]},
  {name:"Economics",icon:"📈",desc:"Choices, markets & resources",colors:["#80602c","#49351f"]},
  {name:"Government",icon:"🏛️",desc:"Power, systems & citizenship",colors:["#52618e","#293452"]},
  {name:"Literature",icon:"✍️",desc:"Texts, poetry & drama",colors:["#8b456b","#4c294e"]}
];
const examSubjects = {JAMB:["English Language","Biology","Chemistry","Physics"],WAEC:subjects.map(s=>s.name),Both:subjects.map(s=>s.name)};
let selectedExam = "JAMB";
let selectedSubjects = [];
let profileName = "New Explorer";
let xp = 0;
const $ = id => document.getElementById(id);
function show(id){["welcomeScreen","setupScreen","dashboardScreen"].forEach(s=>$(s).classList.toggle("hidden",s!==id));}
document.querySelectorAll(".exam-card").forEach(btn=>btn.addEventListener("click",()=>{selectedExam=btn.dataset.exam;selectedSubjects=[];renderSubjects();show("setupScreen");}));
function renderSubjects(){
  $("subjectTitle").textContent=selectedExam==="Both"?"Choose your study subjects":"Select your subjects";
  $("subjectGrid").innerHTML=examSubjects[selectedExam].map(name=>{const item=subjects.find(s=>s.name===name);return `<button class="subject-option ${selectedSubjects.includes(name)?"selected":""}" data-subject="${name}"><span class="subject-emoji">${item?.icon||"📚"}</span><span><b>${name}</b><small>${item?.desc||"Your learning world"}</small></span><span class="check">✓</span></button>`}).join("");
  $("subjectCount").textContent=`${selectedSubjects.length} selected`;
  $("startAdventure").disabled=selectedSubjects.length===0;
  document.querySelectorAll(".subject-option").forEach(btn=>btn.addEventListener("click",()=>{const n=btn.dataset.subject;selectedSubjects=selectedSubjects.includes(n)?selectedSubjects.filter(x=>x!==n):[...selectedSubjects,n];renderSubjects();}));
}
$("backToWelcome").addEventListener("click",()=>show("welcomeScreen"));
$("startAdventure").addEventListener("click",()=>{renderDashboard();show("dashboardScreen");});
function renderDashboard(){
  $("examValue").textContent=selectedExam;$("xpValue").textContent=xp;$("worldCount").textContent=`${selectedSubjects.length} WORLDS`;
  $("worldGrid").innerHTML=selectedSubjects.map(name=>{const s=subjects.find(x=>x.name===name)||{icon:"📚",desc:"Your learning world",colors:["#35517c","#1b2a4d"]};return `<button class="world-card" style="--world-a:${s.colors[0]};--world-b:${s.colors[1]}" data-world="${name}"><span class="world-emoji">${s.icon}</span><h3>${name}</h3><p>${s.desc}</p><span class="world-open">↗</span></button>`}).join("");
  $("playerName").textContent=profileName;$("profileAvatar").textContent=profileName.charAt(0).toUpperCase();$("avatarButton").textContent=profileName.charAt(0).toUpperCase();
  document.querySelectorAll(".world-card").forEach(btn=>btn.addEventListener("click",()=>alert(`${btn.dataset.world} World is part of the next build: short lessons, topic missions and practice challenges are coming in Phase 2.`)));
}
$("editPlan").addEventListener("click",()=>{renderSubjects();show("setupScreen");});
$("avatarButton").addEventListener("click",()=>{$("nameInput").value=profileName==="New Explorer"?"":profileName;$("profileModal").classList.remove("hidden");});
$("closeProfile").addEventListener("click",()=>$("profileModal").classList.add("hidden"));
$("saveProfile").addEventListener("click",()=>{profileName=$("nameInput").value.trim()||"New Explorer";$("profileModal").classList.add("hidden");if(!$("dashboardScreen").classList.contains("hidden"))renderDashboard();});
