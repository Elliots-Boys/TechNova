const SUPABASE='https://maxlbgiomkdfynnjoghs.supabase.co';
const WORKER='https://technova-email.elliotbranwood-7b9.workers.dev/send';
const json=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}});
export async function onRequestPost({request,env}){
 const url=new URL(request.url),origin=request.headers.get('Origin');
 if(origin&&new URL(origin).origin!==url.origin)return json({error:'Invalid origin.'},403);
 const token=(request.headers.get('authorization')||'').replace(/^Bearer\s+/i,'').trim();
 const key=request.headers.get('apikey');
 if(!token||!key||!env.TECHNOVA_EMAIL_API_KEY)return json({error:'Email service is not configured.'},503);
 const auth=await fetch(SUPABASE+'/auth/v1/user',{headers:{apikey:key,authorization:'Bearer '+token},cache:'no-store'});
 if(!auth.ok)return json({error:'Please sign in again.'},401);
 const user=await auth.json();
 if(!user.email||!(user.email_confirmed_at||user.confirmed_at))return json({error:'Confirm your TechNova account email first.'},403);
 const meta=user.user_metadata||{};
 if(meta.technova_loyalty_confirmation_status==='sent')return json({success:true,alreadySent:true});
 const started=Date.parse(meta.technova_loyalty_confirmation_started_at||'');if(meta.technova_loyalty_confirmation_status==='sending'&&Number.isFinite(started)&&Date.now()-started<600000)return json({success:true,alreadyInProgress:true});
 const claim={...meta,technova_loyalty_confirmation_status:'sending',technova_loyalty_confirmation_started_at:new Date().toISOString()};
 const saved=await fetch(SUPABASE+'/auth/v1/user',{method:'PUT',headers:{apikey:key,authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({data:claim}),cache:'no-store'}).catch(()=>null);if(!saved?.ok)return json({error:'Could not prepare the confirmation email.'},502);
 const body=await request.json().catch(()=>({}));
 const name=String(meta.display_name||meta.full_name||meta.name||user.email.split('@')[0]).slice(0,100);
 const send=await fetch(WORKER,{method:'POST',headers:{authorization:'Bearer '+env.TECHNOVA_EMAIL_API_KEY,'content-type':'application/json'},body:JSON.stringify({template:'loyalty_welcome',to:user.email,name})});
 const result=await send.json().catch(()=>({}));
 if(!send.ok||result.success!==true){await fetch(SUPABASE+'/auth/v1/user',{method:'PUT',headers:{apikey:key,authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({data:{...claim,technova_loyalty_confirmation_status:'failed'}})});return json({error:'Brevo could not send the confirmation email.'},502)}
 await fetch(SUPABASE+'/auth/v1/user',{method:'PUT',headers:{apikey:key,authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({data:{...claim,technova_loyalty_confirmation_status:'sent',technova_loyalty_confirmation_sent_at:new Date().toISOString()}})});
 return json({success:true,sent:true});
}
export async function onRequest({request}){if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{allow:'POST, OPTIONS'}});return json({error:'Method not allowed.'},405)}
