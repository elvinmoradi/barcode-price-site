
const db={
"6261234567890":{name:"چیپس",price:55000,stock:5},
"6269876543210":{name:"نوشابه",price:48000,stock:2}
};
const res=document.getElementById('result');
document.getElementById('search').oninput=e=>{
 const q=e.target.value;
 const hit=Object.entries(db).find(([k,v])=>k.includes(q)||v.name.includes(q));
 if(hit){const [k,v]=hit;res.textContent=`${v.name} | ${v.price} تومان | موجودی ${v.stock}`;}
};
document.getElementById('start').onclick=async()=>{
 try{
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
  video.srcObject=stream;
  if(!('BarcodeDetector' in window)){res.textContent='BarcodeDetector پشتیبانی نمی‌شود';return;}
  const det=new BarcodeDetector();
  setInterval(async()=>{
    const c=await det.detect(video);
    if(c.length){
      const code=c[0].rawValue,p=db[code];
      res.textContent=p?`${p.name} | ${p.price} تومان | موجودی ${p.stock}${p.stock<3?' ⚠️ کم':''}`:`یافت نشد`;
    }
  },700);
 }catch(err){res.textContent='خطا در دسترسی دوربین';}
};
