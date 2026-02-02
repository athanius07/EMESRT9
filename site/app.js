
async function loadData(toCSV){
  const p = new URLSearchParams();
  p.set('mandates', document.getElementById('mandates').checked ? '1':'0');
  p.set('subnational', document.getElementById('subnational').checked ? '1':'0');
  p.set('frameworks', document.getElementById('frameworks').checked ? '1':'0');
  p.set('cached', document.getElementById('cached').checked ? '1':'0');
  if(toCSV){ p.set('format','csv'); window.location='/.netlify/functions/emesrt?'+p.toString(); return; }
  const res = await fetch('/.netlify/functions/emesrt?'+p.toString());
  const data = await res.json();
  const tbody = document.getElementById('tbody');
  tbody.innerHTML='';
  document.getElementById('generated').textContent = data.generated || '—';
  document.getElementById('rows').textContent = data.rows || (data.items?data.items.length:0);
  if(!data.items || !data.items.length){ tbody.innerHTML='<tr><td colspan="7" class="nodata">No data</td></tr>'; return; }
  for(const r of data.items){
    const tr=document.createElement('tr');
    tr.innerHTML = '<td>'+r.jurisdiction+'</td><td>'+r.country+'</td><td>'+r.category+'</td><td>'+r.level+'</td><td>'+r.vehicles+'</td><td>'+r.year+'</td><td><a target="_blank" rel="noopener" href="'+r.source+'">'+r.doc+'</a></td>';
    tbody.appendChild(tr);
  }
  document.getElementById('notes').innerHTML=(data.items||[]).map(r=>'<p><b>'+r.jurisdiction+'</b>: '+(r.notes||'')+' (<a target="_blank" rel="noopener" href="'+r.source+'">source</a>)</p>').join('');
  document.getElementById('changelog').textContent=data.changelog||'';
}
document.getElementById('loadBtn').addEventListener('click',()=>loadData(false));
document.getElementById('csvBtn').addEventListener('click',()=>loadData(true));
window.addEventListener('DOMContentLoaded',()=>loadData(false));
