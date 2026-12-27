const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.getElementById('year').textContent=new Date().getFullYear();
const search=document.getElementById('treeSearch');
search?.addEventListener('input',()=>{
  const term=search.value.trim().toLowerCase();
  document.querySelectorAll('#studyTree .tree-node').forEach(node=>{
    const own=node.querySelector(':scope > summary')?.innerText.toLowerCase()||'';
    const descendants=[...node.querySelectorAll('a')].some(a=>a.innerText.toLowerCase().includes(term));
    const childMatch=[...node.querySelectorAll('details')].some(d=>(d.querySelector(':scope > summary')?.innerText||'').toLowerCase().includes(term));
    const match=!term||own.includes(term)||descendants||childMatch;
    node.hidden=!match;
    if(term&&match) node.open=true;
  });
});