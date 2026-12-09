// تحديث تلقائي للتطبيق من غير APK جديد (Capgo - وضع يدوي). شغّال جوه التطبيق بس وبيحتاج نت وقت الفحص.
// الملفات بتتحمل في الخلفية وبتتفعّل لما تقفل التطبيق وتفتحه تاني (من غير ريفريش مفاجئ).
(async()=>{ try{
  const C=window.Capacitor; if(!(C&&C.isNativePlatform&&C.isNativePlatform())) return;
  const U=C.Plugins&&C.Plugins.CapacitorUpdater; if(!U) return;
  await U.notifyAppReady();
  if(!navigator.onLine) return;
  const cur=((await (await fetch("build.json",{cache:"no-store"})).json()).build)|0;
  const v=await (await fetch("https://waqt-elmozakra.pages.dev/version.json?t="+Date.now(),{cache:"no-store"})).json();
  if(!(v.version>cur) || localStorage.wmOta==String(v.version)) return;
  const b=await U.download({url:v.url,version:String(v.version)});
  await U.next({id:b.id});
  localStorage.wmOta=String(v.version);
  try{ toast("فيه تحديث جديد ✨ هيشتغل لما تقفل التطبيق وتفتحه") }catch{}
}catch(e){} })();
