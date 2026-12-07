const $=id=>document.getElementById(id);
let deliverables=[];
const vagueTerms={
 "modern":"What visual style, examples or design references define “modern”?",
 "simple":"Which exact features should be included, and what can be excluded?",
 "quickly":"What exact delivery date or turnaround time do you expect?",
 "asap":"What calendar date and time does “ASAP” mean?",
 "soon":"What specific date does “soon” mean?",
 "user-friendly":"Which user tasks should be easy to complete?",
 "professional":"What does “professional” mean for your brand and audience?",
 "attractive":"Can you share design references or brand guidelines?",
 "responsive":"Which devices and screen sizes must be supported?",
 "secure":"Are there specific security or compliance requirements?",
 "best":"What measurable criteria define “best”?"
};
const missingChecks=[
 ["Page count and final page list",/\b(home\s?page|homepage|about\s?page|contact\s?page|product\s?page|service\s?page|pricing\s?page|landing\s?page)\b/i],
 ["Required features and functionality",/\b(feature|function|booking|payment|checkout|login|register|cart|dashboard|search|filter|form)\b/i],
 ["Target audience and user needs",/\b(audience|customer|user|visitor|target market)\b/i],
 ["Content and asset ownership",/\b(content|copy|text|photo|image|provide|supply|supplied)\b/i],
 ["Brand assets and design references",/\b(brand|logo|colour|color|design reference|style guide)\b/i],
 ["Budget and payment milestones",/\b(budget|₹|rs\.?|\$|payment|cost|price)\b/i],
 ["Start date, deadline and milestones",/\b(deadline|by \w+|within \d+|days|weeks|months|quickly|soon|urgent|asap)\b/i],
 ["Revision rounds and change requests",/\b(revision|feedback|changes|amendments)\b/i],
 ["Hosting, domain and deployment responsibility",/\b(hosting|domain|deploy|server|publish|launch)\b/i],
 ["Definition of done and acceptance criteria",/\b(complete|completion|acceptance|approved|success criteria|definition of done)\b/i]
];
function unique(a){return [...new Set(a)]}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function makePoint(label,phrase){return {label,phrase}}
function generate(){
 const raw=$('request').value.trim();$('error').textContent='';
 if(!raw){$('error').textContent='Paste a client request before generating a brief.';return}
 const confirmed=[],unclear=[],missing=[];
 const add=(a,x)=>{if(!a.some(y=>y.label===x.label))a.push(x)};
 const rules=[
  [/(\b(?:website|web site|webpage|web page)\b)/i,"A website is requested."],
  [/(\b(?:mobile app|application|app)\b)/i,"An application is requested."],
  [/(\b(?:e-commerce|online store|shopping cart)\b)/i,"An online store or e-commerce solution is requested."],
  [/(\b(?:logo)\b)/i,"Logo work is requested."],
  [/(\b(?:portfolio)\b)/i,"A portfolio is requested."],
  [/(\b(?:blog)\b)/i,"A blog is requested."]
 ];
 rules.forEach(([re,label])=>{let m=raw.match(re);if(m)add(confirmed,makePoint(label,m[0]))});
 const pageRe=/\b(?:home\s?page|homepage|about\s?page|contact\s?page|product\s?page|service\s?page|pricing\s?page|landing\s?page|login\s?page)\b/gi;
 const pages=unique([...raw.matchAll(pageRe)].map(m=>m[0]));
 if(pages.length)add(confirmed,makePoint("Pages explicitly named: "+pages.join(", "),pages.join(", ")));
 // Extract named functionality only when it appears explicitly in the request.
 const featurePatterns=[
  ["Online payments",/\b(?:online payment|payments?|payment gateway|checkout)\b/ig],
  ["User accounts / login",/\b(?:user accounts?|login|log in|sign ?up|registration)\b/ig],
  ["Booking functionality",/\b(?:booking|appointment scheduling|reservations?)\b/ig],
  ["Shopping cart",/\b(?:shopping cart|cart)\b/ig],
  ["Product search / filtering",/\b(?:search|filter|sorting)\b/ig],
  ["Contact form",/\b(?:contact form|enquiry form|inquiry form)\b/ig],
  ["Dashboard",/\b(?:dashboard|admin panel)\b/ig],
  ["Blog / articles",/\b(?:blog|articles?)\b/ig],
  ["Gallery / portfolio",/\b(?:gallery|portfolio)\b/ig],
  ["Notifications",/\b(?:notifications?|email alerts?)\b/ig]
 ];
 featurePatterns.forEach(([label,re])=>{
  const matches=unique([...raw.matchAll(re)].map(m=>m[0]));
  if(matches.length)add(confirmed,makePoint(label+" explicitly requested.",matches.join(", ")));
 });
 const constraintPatterns=[
  ["Device support",/\b(?:mobile|desktop|tablet|mobile-friendly|responsive)\b/ig],
  ["Platform / technology constraint",/\b(?:WordPress|Shopify|React|Angular|Vue|HTML|CSS|Python|Flask|iOS|Android)\b/ig],
  ["Language requirement",/\b(?:English|Telugu|Hindi|Spanish|French|German)\s+(?:language|content|version)?\b/ig],
  ["Browser requirement",/\b(?:Chrome|Safari|Firefox|Edge)\b/ig]
 ];
 constraintPatterns.forEach(([label,re])=>{
  const matches=unique([...raw.matchAll(re)].map(m=>m[0]));
  if(matches.length)add(confirmed,makePoint(label+" stated: "+matches.join(", "),matches.join(", ")));
 });
 const responsibilityRe=/\b(?:I|we|client)\s+will\s+(?:provide|supply)\s+[^.!?\n]+/i;
 const responsibility=raw.match(responsibilityRe);
 if(responsibility)add(confirmed,makePoint("Client responsibility stated: "+responsibility[0],responsibility[0]));
 const dateRe=/\b(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|(?:by|before|on)\s+\w+(?:\s+\d{1,2}(?:st|nd|rd|th)?)?|within\s+\d+\s+(?:days?|weeks?|months?))\b/gi;
 const dates=unique([...raw.matchAll(dateRe)].map(m=>m[0]));
 if(dates.length)add(confirmed,makePoint("Date or timeframe stated: "+dates.join(", "),dates.join(", ")));
 const money=raw.match(/(?:₹|rs\.?|inr|\$)\s?[\d,]+(?:\.\d+)?/i);
 if(money)add(confirmed,makePoint("Budget or amount stated: "+money[0],money[0]));
 const tech=raw.match(/\b(?:WordPress|Shopify|React|Angular|Vue|HTML|CSS|Python|Flask)\b/ig);
 if(tech)add(confirmed,makePoint("Technology/platform mentioned: "+unique(tech).join(", "),unique(tech).join(", ")));
 Object.entries(vagueTerms).forEach(([term,prompt])=>{
  const re=new RegExp("\\b"+term+"\\b","i"),m=raw.match(re);
  if(m)add(unclear,makePoint("“"+m[0]+"” — "+prompt,m[0]));
 });
 if(/\b(urgent|fast|quickly|asap|soon)\b/i.test(raw)&&!unclear.some(x=>/delivery date/.test(x.label))) {
  const m=raw.match(/\b(urgent|fast|quickly|asap|soon)\b/i);add(unclear,makePoint("Timing is not measurable — request a specific date.",m[0]));
 }
 missingChecks.forEach(([label,re])=>{if(!re.test(raw))missing.push(makePoint(label,"Not stated in the request"))});
 if(!confirmed.length)confirmed.push(makePoint("No specific deliverable or constraint could be safely extracted.","No explicit matching phrase found"));
 $('originalQuote').textContent=raw;
 renderPoints('confirmedList',confirmed,'confirmed');renderPoints('unclearList',unclear,'unclear');renderPoints('missingList',missing,'missing');
 $('confirmedEdit').value=confirmed.map(x=>`[CONFIRMED] ${x.label}\nSource: “${x.phrase}”`).join('\n\n');
 $('unclearEdit').value=unclear.length?unclear.map(x=>`[UNCLEAR] ${x.label}\nSource: “${x.phrase}”`).join('\n\n'):"No obvious vague terms detected. Review with the client.";
 $('missingEdit').value=missing.length?missing.map(x=>`[MISSING] ${x.label} — ${x.phrase}`).join('\n'):"No standard scope gaps detected by this basic check; verify all details with the client.";
 deliverables=confirmed.filter(x=>!x.label.startsWith("No specific")).map(x=>({text:x.label,checked:false,source:x.phrase}));
 if(!deliverables.length)deliverables.push({text:"Confirm project deliverables with client — To be confirmed",checked:false,source:""});
 missing.forEach(x=>deliverables.push({text:x.label+" — To be confirmed",checked:false,source:""}));
 renderDeliverables();
 const questions=[];
 if(missing.length)questions.push("P1 — Scope: "+missing.slice(0,4).map(x=>"Could you confirm "+x.label.toLowerCase()+"?").join(" "));
 if(missing.length>4)questions.push("P2 — Delivery details: "+missing.slice(4).map(x=>"Could you confirm "+x.label.toLowerCase()+"?").join(" "));
 unclear.forEach(x=>questions.push("P1 — What exactly do you mean by "+x.phrase+"?"));
 $('questions').value=questions.length?questions.join("\n\n"):"Please confirm that the requirements above are complete and agree on the acceptance criteria.";
 $('results').classList.add('show');$('empty-state').classList.add('hidden');buildFinal();$('status').textContent="Draft generated. Rule-based extraction can miss context; review every item with the client.";
 $('results').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderPoints(id,arr,kind){
 const el=$(id);el.innerHTML='';
 if(!arr.length){el.innerHTML='<p class="small">No items detected by the basic text checks.</p>';return}
 arr.forEach(x=>{const d=document.createElement('div');d.className='item';const p=document.createElement('p');p.innerHTML='<b>'+esc(x.label)+'</b><br><span class="small">Source: “'+esc(x.phrase)+'”</span>';const dot=document.createElement('span');dot.textContent=kind==='confirmed'?'✓':kind==='unclear'?'?':'!';d.append(dot,p);el.append(d)})
}
function renderDeliverables(){
 const el=$('deliverables');el.innerHTML='';
 deliverables.forEach((x,i)=>{const row=document.createElement('label');row.className='checkrow';const cb=document.createElement('input');cb.type='checkbox';cb.checked=x.checked;cb.addEventListener('change',()=>{x.checked=cb.checked;buildFinal()});const span=document.createElement('span');span.textContent=x.text;row.append(cb,span);el.append(row)})
}
function buildFinal(){
 const content=[
 "BRIEFREADY — PROJECT BRIEF","Status: DRAFT — unresolved items require client confirmation.","",
 "1. ORIGINAL CLIENT REQUEST",$('originalQuote').textContent,"",
 "2. CONFIRMED REQUIREMENTS",$('confirmedEdit').value,"",
 "3. UNCLEAR WORDING",$('unclearEdit').value,"",
 "4. MISSING DECISIONS",$('missingEdit').value,"",
 "5. DELIVERABLES CHECKLIST",...deliverables.map(x=>(x.checked?"[x] ":"[ ] ")+x.text),"",
 "6. QUESTIONS FOR THE CLIENT",$('questions').value,"",
 "Approval note: This is a draft, not an agreed scope. Confirm all To be confirmed items with the client before estimating or starting work."
 ];
 $('finalBrief').value=content.join("\n");
}
$('generate').addEventListener('click',generate);
$('example').addEventListener('click',()=>$('request').value="Build a modern website quickly for my clothing business. I need a homepage, product page and contact page. I will provide product photos.");
$('clear').addEventListener('click',()=>{$('request').value='';$('error').textContent='';$('results').classList.remove('show');$('empty-state').classList.remove('hidden')});
$('addDeliverable').addEventListener('click',()=>{const v=$('newDeliverable').value.trim();if(!v)return;deliverables.push({text:v+" — To be confirmed",checked:false,source:""});$('newDeliverable').value='';renderDeliverables();buildFinal()});
['confirmedEdit','unclearEdit','missingEdit','questions'].forEach(id=>$(id).addEventListener('input',buildFinal));
$('rebuild').addEventListener('click',()=>{buildFinal();$('status').textContent="Final brief refreshed from the edited sections."});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('finalBrief').value);$('status').textContent="Final brief copied to clipboard."}catch(e){$('finalBrief').select();$('status').textContent="Clipboard access unavailable. Select the brief and copy it manually."}});
$('download').addEventListener('click',()=>{const blob=new Blob([$('finalBrief').value],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download='BriefReady-project-brief.txt';a.click();URL.revokeObjectURL(url);$('status').textContent="Text brief downloaded."});
