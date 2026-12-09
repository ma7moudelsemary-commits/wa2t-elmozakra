// بيجهّز مجلد www من ملفات الموقع (web/) + نسخة supabase محلية للتطبيق
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), web = path.join(root, "web"), www = path.join(root, "www");
fs.rmSync(www, { recursive: true, force: true });
fs.cpSync(web, www, { recursive: true });
const sb = path.join(root, "node_modules/@supabase/supabase-js/dist/umd/supabase.js");
if (!fs.existsSync(sb)) { console.error("supabase.js مش موجود - شغّل npm install الأول"); process.exit(1); }
fs.copyFileSync(sb, path.join(www, "supabase.js"));
// رابط الخصوصية جوه التطبيق لازم يبقى باللاحقة
for (const f of ["js/welcome.js", "js/chat.js"]) {
  const p = path.join(www, f);
  fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/href="privacy"/g, 'href="privacy.html"').replace(/open\("privacy"/g, 'open("privacy.html"'));
}
// رقم النسخة (بيتحدد من GitHub وقت البناء) - بيستخدمه نظام التحديث التلقائي
const build = parseInt(process.env.BUILD_NUMBER || "1", 10) || 1;
fs.writeFileSync(path.join(www, "build.json"), JSON.stringify({ build }));
console.log("www جاهز ✔ (build " + build + ")");
