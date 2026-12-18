export const TRAIN = {"veterinary care":["vet examination and medicine","vaccines and checkup","x ray for an injured paw","surgery and pain relief","antibiotics prescribed by the vet","clinic treatment and follow up"],"food":["kibble for the dogs","wet food for cats","puppy formula and feeding bottles","replenish the pet food pantry","bags of dry food","kitten meals for a week"],"shelter supplies":["warm blankets and towels","replace damaged crates","bedding for the kennels","litter trays and scoops","washable mats for sleeping","disinfectant and cleaning supplies"]};
const tokens = s => s.toLowerCase().match(/[a-z]+/g) || [];
const counts = Object.fromEntries(Object.entries(TRAIN).map(([k,rows])=>{
 const c=new Map(); for(const t of tokens(rows.join(' '))) c.set(t,(c.get(t)||0)+1); return [k,c];
}));
const vocab=new Set(Object.values(counts).flatMap(c=>[...c.keys()]));
const totals=Object.fromEntries(Object.entries(counts).map(([k,c])=>[k,[...c.values()].reduce((a,b)=>a+b,0)]));
export function predict(notes){
 const known=tokens(notes).filter(t=>vocab.has(t));
 if(!known.length) return null;
 const scores=Object.entries(counts).map(([k,c])=>[k,known.reduce((n,t)=>n+Math.log(((c.get(t)||0)+1)/(totals[k]+vocab.size)),0)]);
 scores.sort((a,b)=>b[1]-a[1]); return scores[0][1]-scores[1][1]>=.55?scores[0][0]:null;
}
export function makeDraft({name,notes,goal,currency}){
 name=name.trim(); notes=notes.trim(); goal=Number(goal);
 if(!name||!notes||!Number.isFinite(goal)||goal<.01||goal>1e7||name.length>60||notes.length>400) throw Error('Enter an animal name, confirmed needs, and a goal between 0.01 and 10 million.');
 if(!['CAD','MYR','USD'].includes(currency)) throw Error('Choose MYR, CAD or USD.');
 const category=predict(notes);
 if(!category) return {category:null,appeal:null,message:'No clear category. Add a specific confirmed need, such as vaccines, wet food, or kennel bedding, and try again.'};
 const headline={'veterinary care':'Help cover veterinary care for ','food':'Help put food in the bowl for ','shelter supplies':'Help provide shelter supplies for '}[category]+name;
 const amount=goal.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 return {category,appeal:[headline,'Confirmed needs: '+notes,'Fundraising goal: '+currency+' '+amount+'. If you’re able, please share this appeal.','Thank you for helping us care for animals in need.'].join('\n\n'),message:'Draft only. Review the facts before sharing.'};
}
