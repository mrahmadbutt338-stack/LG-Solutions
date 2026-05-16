"use strict";(()=>{var e={};e.id=386,e.ids=[386],e.modules={3524:e=>{e.exports=require("@prisma/client")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},2081:e=>{e.exports=require("child_process")},6113:e=>{e.exports=require("crypto")},9523:e=>{e.exports=require("dns")},2361:e=>{e.exports=require("events")},7147:e=>{e.exports=require("fs")},3685:e=>{e.exports=require("http")},5687:e=>{e.exports=require("https")},1808:e=>{e.exports=require("net")},2037:e=>{e.exports=require("os")},1017:e=>{e.exports=require("path")},2781:e=>{e.exports=require("stream")},4404:e=>{e.exports=require("tls")},7310:e=>{e.exports=require("url")},3837:e=>{e.exports=require("util")},9796:e=>{e.exports=require("zlib")},3957:(e,a,s)=>{s.r(a),s.d(a,{headerHooks:()=>b,originalPathname:()=>v,patchFetch:()=>y,requestAsyncStorage:()=>g,routeModule:()=>u,serverHooks:()=>x,staticGenerationAsyncStorage:()=>f,staticGenerationBailout:()=>h});var t={};s.r(t),s.d(t,{GET:()=>m,POST:()=>c});var o=s(5419),i=s(9108),r=s(9678),l=s(8984),n=s(3214),d=s(4418),p=s(1896);async function c(e){try{let a=await e.json(),s=d.OD.safeParse(a);if(!s.success)return l.NextResponse.json({error:"Validation failed",issues:s.error.issues},{status:400});let t=s.data,o=await n._.lead.create({data:{name:t.name,email:t.email,phone:t.phone,company:t.company,service:t.service,budget:t.budget,timeline:t.timeline,message:t.message,source:"website",status:"NEW"}});try{await Promise.all([(0,p.Lf)(t),(0,p.GB)(t)])}catch(e){console.error("Email send failed:",e)}return l.NextResponse.json({success:!0,id:o.id},{status:201})}catch(e){return console.error("Contact API error:",e),l.NextResponse.json({error:"Internal server error"},{status:500})}}async function m(e){try{let{searchParams:a}=new URL(e.url),s=a.get("status"),t=parseInt(a.get("page")||"1"),o=parseInt(a.get("limit")||"20"),i=s&&"ALL"!==s?{status:s}:{},[r,d]=await Promise.all([n._.lead.findMany({where:i,orderBy:{createdAt:"desc"},skip:(t-1)*o,take:o}),n._.lead.count({where:i})]);return l.NextResponse.json({leads:r,total:d,page:t,pages:Math.ceil(d/o)})}catch(e){return l.NextResponse.json({error:"Failed to fetch leads"},{status:500})}}let u=new o.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/contact/route",pathname:"/api/contact",filename:"route",bundlePath:"app/api/contact/route"},resolvedPagePath:"/Users/madhaarif/Desktop/Logitrix_Solutions_ANTIGRAVITY/logitrix-solutions/app/api/contact/route.ts",nextConfigOutput:"",userland:t}),{requestAsyncStorage:g,staticGenerationAsyncStorage:f,serverHooks:x,headerHooks:b,staticGenerationBailout:h}=u,v="/api/contact/route";function y(){return(0,r.patchFetch)({serverHooks:x,staticGenerationAsyncStorage:f})}},1896:(e,a,s)=>{s.d(a,{GB:()=>i,Lf:()=>o,QO:()=>r});let t=s(8140).createTransport({host:process.env.EMAIL_HOST||"smtp.gmail.com",port:Number(process.env.EMAIL_PORT)||587,secure:!1,auth:{user:process.env.EMAIL_USER,pass:process.env.EMAIL_PASS}});async function o(e){let a=process.env.EMAIL_USER||"logitrixsolutions@gmail.com";await t.sendMail({from:`"Logitrix Solutions" <${a}>`,to:a,subject:`🔥 New Lead: ${e.name} — ${e.service}`,html:`
      <!DOCTYPE html>
      <html>
      <head><style>
        body { font-family: Arial, sans-serif; background: #1a1a18; color: #fff; margin: 0; padding: 20px; }
        .card { background: #232322; border: 1px solid #b8860b; border-radius: 12px; padding: 30px; max-width: 600px; margin: 0 auto; }
        .header { border-bottom: 2px solid #ffd700; padding-bottom: 20px; margin-bottom: 20px; }
        .logo { color: #ffd700; font-size: 24px; font-weight: bold; }
        .badge { background: #ffd700; color: #000; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; display: inline-block; margin-bottom: 10px; }
        .row { display: flex; margin-bottom: 12px; }
        .label { color: #a4a4a4; width: 120px; flex-shrink: 0; }
        .value { color: #fff; }
        .message-box { background: #1a1a18; border-left: 3px solid #ffd700; padding: 15px; border-radius: 4px; margin-top: 15px; }
        .cta { background: linear-gradient(135deg, #b8860b, #ffd700); color: #000; padding: 12px 30px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: bold; margin-top: 20px; }
      </style></head>
      <body>
        <div class="card">
          <div class="header">
            <div class="logo">⚡ LOGITRIX SOLUTIONS</div>
            <div class="badge">NEW LEAD</div>
            <h2 style="margin:0;color:#ffd700">New Contact Form Submission</h2>
          </div>
          <div class="row"><span class="label">👤 Name:</span><span class="value">${e.name}</span></div>
          <div class="row"><span class="label">📧 Email:</span><span class="value"><a href="mailto:${e.email}" style="color:#ffd700">${e.email}</a></span></div>
          ${e.phone?`<div class="row"><span class="label">📞 Phone:</span><span class="value"><a href="tel:${e.phone}" style="color:#ffd700">${e.phone}</a></span></div>`:""}
          ${e.company?`<div class="row"><span class="label">🏢 Company:</span><span class="value">${e.company}</span></div>`:""}
          <div class="row"><span class="label">🛠 Service:</span><span class="value">${e.service}</span></div>
          ${e.budget?`<div class="row"><span class="label">💰 Budget:</span><span class="value">${e.budget}</span></div>`:""}
          ${e.timeline?`<div class="row"><span class="label">📅 Timeline:</span><span class="value">${e.timeline}</span></div>`:""}
          <div class="message-box">
            <strong style="color:#ffd700">Message:</strong>
            <p style="margin:10px 0 0">${e.message}</p>
          </div>
          <a href="mailto:${e.email}" class="cta">Reply to ${e.name}</a>
        </div>
      </body>
      </html>
    `})}async function i(e){await t.sendMail({from:`"Logitrix Solutions" <${process.env.EMAIL_USER}>`,to:e.email,subject:`✅ We received your message — Logitrix Solutions`,html:`
      <!DOCTYPE html>
      <html>
      <head><style>
        body { font-family: Arial, sans-serif; background: #1a1a18; color: #fff; margin: 0; padding: 20px; }
        .card { background: #232322; border: 1px solid #b8860b; border-radius: 12px; padding: 30px; max-width: 600px; margin: 0 auto; }
        .logo { color: #ffd700; font-size: 24px; font-weight: bold; margin-bottom: 20px; }
        h2 { color: #ffd700; }
        .highlight { background: linear-gradient(135deg, #b8860b22, #ffd70011); border: 1px solid #b8860b44; border-radius: 8px; padding: 15px; margin: 20px 0; }
        .contact-item { margin: 8px 0; color: #c0c0c0; }
        .contact-item a { color: #ffd700; text-decoration: none; }
        .cta { background: linear-gradient(135deg, #b8860b, #ffd700); color: #000; padding: 12px 30px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: bold; margin-top: 20px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #333; color: #666; font-size: 12px; }
      </style></head>
      <body>
        <div class="card">
          <div class="logo">⚡ LOGITRIX SOLUTIONS</div>
          <h2>Thank you, ${e.name}! 🎉</h2>
          <p>We've received your inquiry and our team will get back to you within <strong style="color:#ffd700">2 business hours</strong>.</p>
          <div class="highlight">
            <strong style="color:#ffd700">Your Inquiry Summary:</strong>
            <p style="margin:8px 0">Service: ${e.service}</p>
            ${e.budget?`<p style="margin:4px 0">Budget: ${e.budget}</p>`:""}
            ${e.timeline?`<p style="margin:4px 0">Timeline: ${e.timeline}</p>`:""}
          </div>
          <p>In the meantime, feel free to reach us directly:</p>
          <div class="contact-item">📞 <a href="tel:+923061610701">+92 306 161 0701</a></div>
          <div class="contact-item">💬 <a href="https://wa.me/923061610701">WhatsApp Us</a></div>
          <div class="contact-item">🌐 <a href="https://logitrixsolutions.com">logitrixsolutions.com</a></div>
          <a href="https://wa.me/923061610701" class="cta">Chat on WhatsApp</a>
          <div class="footer">
            <p>Logitrix Solutions — We Build. We Automate. We Scale.</p>
            <p>Pakistan | logitrixsolutions@gmail.com</p>
          </div>
        </div>
      </body>
      </html>
    `})}async function r(e){await t.sendMail({from:`"Logitrix Solutions" <${process.env.EMAIL_USER}>`,to:e,subject:`🌟 Welcome to Logitrix Insider — You're In!`,html:`
      <!DOCTYPE html>
      <html>
      <body style="font-family:Arial,sans-serif;background:#1a1a18;color:#fff;padding:20px;">
        <div style="background:#232322;border:1px solid #b8860b;border-radius:12px;padding:30px;max-width:600px;margin:0 auto;">
          <h1 style="color:#ffd700;">⚡ Welcome to the Logitrix Insider!</h1>
          <p>You're now subscribed to our newsletter. Get ready for:</p>
          <ul style="color:#c0c0c0;">
            <li>🚀 Latest web & AI development insights</li>
            <li>💡 SAAS building strategies</li>
            <li>📊 Digital marketing tips</li>
            <li>🎯 Exclusive agency updates</li>
          </ul>
          <p style="color:#ffd700;font-weight:bold;">We Build. We Automate. We Scale.</p>
          <p style="color:#666;font-size:12px;">Logitrix Solutions — Pakistan</p>
        </div>
      </body>
      </html>
    `})}},3214:(e,a,s)=>{s.d(a,{_:()=>o});var t=s(3524);let o=globalThis.prisma??new t.PrismaClient({log:["error"]})},4418:(e,a,s)=>{s.d(a,{OD:()=>o,XB:()=>i});var t=s(5256);let o=t.Ry({name:t.Z_().min(2,"Name must be at least 2 characters"),email:t.Z_().email("Invalid email address"),phone:t.Z_().optional(),company:t.Z_().optional(),service:t.Z_().min(1,"Please select a service"),budget:t.Z_().optional(),timeline:t.Z_().optional(),message:t.Z_().min(10,"Message must be at least 10 characters")}),i=t.Ry({email:t.Z_().email("Invalid email address")});t.Ry({careerId:t.Z_().min(1),name:t.Z_().min(2,"Name must be at least 2 characters"),email:t.Z_().email("Invalid email address"),phone:t.Z_().optional(),portfolioUrl:t.Z_().url("Invalid URL").optional().or(t.i0("")),message:t.Z_().min(20,"Please write at least 20 characters")}),t.Ry({email:t.Z_().email("Invalid email address"),password:t.Z_().min(8,"Password must be at least 8 characters")})}};var a=require("../../../webpack-runtime.js");a.C(e);var s=e=>a(a.s=e),t=a.X(0,[1638,8984,7369],()=>s(3957));module.exports=t})();