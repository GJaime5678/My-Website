const username="GJaime5678";
const repoGrid=document.getElementById("repoGrid");
const repoStatus=document.getElementById("repoStatus");
document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function loadRepos(){try{
 const res=await fetch(`https://api.github.com/users/${username}/repos?type=owner&sort=updated&per_page=100`);
 if(!res.ok)throw new Error(res.status===403?"GitHub rate limit reached. Open the GitHub profile to see all repositories.":"Unable to retrieve repositories right now.");
 const repos=(await res.json()).filter(r=>!r.private&&!r.fork);
 if(!repos.length){repoStatus.textContent="No public repositories found yet. Visit GitHub for updates.";return;}
 repoGrid.innerHTML=repos.map(r=>`<article class="repo-card"><h3>${esc(r.name)}</h3><p>${esc(r.description||"A public GitHub repository.")}</p><div class="repo-meta"><span>${esc(r.language||"Code")}</span><span>★ ${r.stargazers_count}</span><span>Forks ${r.forks_count}</span></div><a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">EXPLORE PROJECT ↗</a></article>`).join("");
 repoStatus.textContent=`Showing ${repos.length} public repositories from GitHub.`;
 }catch(e){repoStatus.textContent=e.message+" The GitHub profile link is available below.";}}
loadRepos();