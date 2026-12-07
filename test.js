const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ids=['request','error','originalQuote','confirmedList','unclearList','missingList','confirmedEdit','unclearEdit','missingEdit','deliverables','newDeliverable','questions','finalBrief','results','empty-state','status','generate','example','clear','addDeliverable','rebuild','copy','download'];
function el(id=''){
 return {id,value:'',textContent:'',innerHTML:'',children:[],handlers:{},classList:{add(){},remove(){}},
 addEventListener(n,fn){this.handlers[n]=fn},append(...xs){this.children.push(...xs)},appendChild(x){this.children.push(x)},
 scrollIntoView(){},select(){},click(){if(this.handlers.click)this.handlers.click()},setAttribute(){}};
}
const map={};ids.forEach(id=>map[id]=el(id));
const document={getElementById:id=>map[id]||(map[id]=el(id)),createElement:tag=>el(tag)};
const navigator={clipboard:{writeText:async()=>{}}};
const context={document,navigator,console,Blob:function(){},URL:{createObjectURL(){return 'blob:'},revokeObjectURL(){}},setTimeout};
vm.createContext(context);vm.runInContext(fs.readFileSync(process.argv[2],'utf8'),context);
const sample='Build a modern website quickly for my clothing business. I need a homepage, product page and contact page with online payments and a contact form. It must be responsive. I will provide product photos. Budget is ₹50,000. Deliver within 3 weeks.';
map.request.value=sample;map.generate.click();
const checks={
 originalPreserved:map.originalQuote.textContent===sample,
 confirmedPages:map.confirmedEdit.value.includes('homepage')&&map.confirmedEdit.value.includes('product page'),
 featurePayment:map.confirmedEdit.value.toLowerCase().includes('online payments'),
 featureContact:map.confirmedEdit.value.toLowerCase().includes('contact form'),
 constraintResponsive:map.confirmedEdit.value.toLowerCase().includes('responsive'),
 responsibility:map.confirmedEdit.value.includes('I will provide product photos'),
 unclearModern:map.unclearEdit.value.includes('modern'),
 unclearQuickly:map.unclearEdit.value.includes('quickly'),
 missingRevisions:map.missingEdit.value.includes('Revision'),
 checklistCreated:map.deliverables.children.length>0,
 questionsCreated:map.questions.value.length>0,
 finalBriefCreated:map.finalBrief.value.includes('BRIEFREADY — PROJECT BRIEF')&&map.finalBrief.value.includes(sample)
};
map.confirmedEdit.value += '\\nEDITED BY TEST';
map.confirmedEdit.handlers.input();
checks.editsFlowIntoFinalBrief=map.finalBrief.value.includes('EDITED BY TEST');
map.newDeliverable.value='Client-approved launch checklist';
map.addDeliverable.click();
checks.userCanAddDeliverable=map.finalBrief.value.includes('Client-approved launch checklist — To be confirmed');
console.log(JSON.stringify(checks,null,2));
if(!Object.values(checks).every(Boolean))process.exit(1);
