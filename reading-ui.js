function readingLayout(text){
 return text.replace(/\r\n?/g,"\n").trim()
  .replace(/\n(?:[ \t　]*\n)*[ \t　]*/g,"\n")
  .replace(/\n(?=(?:\*\*)?(?:【|[1-3][.．]\s|[①②③]))/g,"\n\n");
}
function setupBirthday(field,lo,hi,err){
 const choices=document.createElement("div");
 err.after(choices);
 field.placeholder="例 197634（1976年3月4日）";
 const pad=x=>String(x).padStart(2,"0");
 function format(){
  const raw=field.value.normalize("NFKC").trim();
  const parts=raw.match(/^(\d{4})[-.\/年\s](\d{1,2})[-.\/月\s](\d{1,2})日?$/);
  const y=Number(raw.slice(0,4)),dates=[];
  function add(m,d){
   if(y>=lo&&y<=hi&&m>=1&&m<=12&&d>=1&&d<=new Date(y,m,0).getDate())
    dates.push(y+"-"+pad(m)+"-"+pad(d));
  }
  if(parts)add(+parts[2],+parts[3]);
  else if(/^\d{6,8}$/.test(raw)){
   for(const k of [5,6]){
    const m=raw.slice(4,k),d=raw.slice(k);
    if(d.length>=1&&d.length<=2)add(+m,+d);
   }
  }
  const editing=document.activeElement===field;
  if(dates.length===1&&(!editing||parts||raw.length===8))field.value=dates[0];
  const msg=dates.length>1?"月日を選んでください":raw&&!dates.length?"正しい生年月日を入力してください（"+lo+"〜"+hi+"年）":"";
  field.setCustomValidity(msg);
  err.textContent=editing&&raw.length<8&&!dates.length?"":msg;
  if(choices.dataset.raw===raw)return;
  choices.dataset.raw=raw;
  choices.replaceChildren();
  if(dates.length>1)for(const iso of dates){
   const b=document.createElement("button");
   b.type="button";b.textContent=Number(iso.slice(5,7))+"月"+Number(iso.slice(8))+"日";
   b.onclick=()=>{field.value=iso;field.dispatchEvent(new Event("input",{bubbles:true}));};
   choices.append(b);
  }
 }
 field.addEventListener("input",e=>{if(!e.isComposing)format()});
 field.addEventListener("blur",format);
 field.addEventListener("invalid",format);
 field.form?.addEventListener("submit",format,true);
}
