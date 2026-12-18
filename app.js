import {makeDraft} from './model.js';
const get=id=>document.getElementById(id);
const form=get('campaign'), status=get('status'), category=get('category'), appeal=get('appeal'), copy=get('copy'), cs=get('copy-status');
function clearResult(){category.hidden=appeal.hidden=copy.hidden=true;category.textContent=appeal.textContent=cs.textContent='';}
get('example').addEventListener('click',()=>{
 get('animal').value='Milo';get('notes').value='Vet examination and prescribed medicine';get('goal').value='180';get('currency').value='MYR';
 clearResult();status.textContent='Example loaded. Select Draft an appeal to see the result.';
});
form.addEventListener('input',()=>{clearResult();status.textContent='Select Draft an appeal to preview these details.';});
form.addEventListener('submit',event=>{
 event.preventDefault();clearResult();
 try{
  const draft=makeDraft(Object.fromEntries(new FormData(form)));
  status.textContent=draft.message;
  if(draft.appeal){category.textContent='Suggested category: '+draft.category;appeal.textContent=draft.appeal;category.hidden=appeal.hidden=copy.hidden=false;}
 }catch(e){status.textContent=e.message;}
 get('result-title').focus();
});
copy.addEventListener('click',async ()=>{
 try{await navigator.clipboard.writeText(appeal.textContent);cs.textContent='Draft copied.';}
 catch{cs.textContent='Copy isn’t available here. Select and copy the draft text above.';}
});
