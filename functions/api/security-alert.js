const SUPABASE_URL='https://maxlbgiomkdfynnjoghs.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_3amRIAMooV9mO3sFTk4w_abOAuGX4';
const EMAIL_WORKER_URL='https://technova-email.elliotbranwood-7b9.workers.dev/send';
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function sameOrigin(request){const url=new URL(request.url),origin=request.headers.get('Origin');if(origin){try{if(new URL(origin).origin!==url.origin)return false}catch{return false}}return request.headers.get('sec-fetch-site')!=='cross-site'}
export async function onRequestPost({request,env}){
 if(!sameOrigin(request))return json({error:'Cross-origin requests are not allowed.'},403);
 if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return json({error:'Send a JSON request.'},415);
 const token=(request.headers.get('authorization')||'').match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
 if(!token||token.length>10000)return json({error:'A valid TechNova sign-in session is required.'},401);
 if(!env.TECHNOVA_EMAIL_API_KEY)return json({error:'The email service is not configured for this Pages environment.'},503);
 let body;try{body=await request.json()}catch{return json({error:'The security notification request is invalid.'},400)}
 const event=body?.event;if(!['sign_in','password_changed'].includes(event))return json({error:'Unsupported security notification.'},400);
 let auth;try{auth=await fetch(SUPABASE_URL+'/auth/v1/user',{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,authorization:'Bearer '+token},cache:'no-store'})}catch{return json({error:'TechNova could not verify your account.'},502)}
 if(!auth.ok)return json({error:'Your sign-in session could not be verified.'},401);
 const user=await auth.json().catch(()=>null);if(!user?.id||!user.email)return json({error:'No verified account email is available.'},400);
 const key=event==='sign_in'?'technova_security_alert_last_sign_in_at':'technova_security_alert_last_password_change_at';
 const previous=Date.parse(user.user_metadata?.[key]||'');
 if(Number.isFinite(previous)&&Date.now()-previous<30000)return json({success:true,skipped:'recent_notification'});
 const template=event==='sign_in'?'security_alert':'password_changed';
 const detail=event==='sign_in'
  ? 'A new sign-in to your TechNova account was detected on '+new Date().toUTCString()+'. If this was not you, reset your password.'
  : 'Your TechNova account password was changed on '+new Date().toUTCString()+'. If this was not you, reset your password immediately.';
 let delivery;try{delivery=await fetch(EMAIL_WORKER_URL,{method:'POST',headers:{authorization:'Bearer '+env.TECHNOVA_EMAIL_API_KEY,'content-type':'application/json'},body:JSON.stringify({template,to:user.email,name:String(user.user_metadata?.display_name||user.email.split('@')[0]).slice(0,100),details:detail}),cache:'no-store'})}catch{return json({error:'The security email could not be sent.'},502)}
 const result=await delivery.json().catch(()=>({}));if(!delivery.ok||result.success!==true)return json({error:'The security email could not be sent.'},502);
 const metadata=user.user_metadata&&typeof user.user_metadata==='object'?user.user_metadata:{};
 try{await fetch(SUPABASE_URL+'/auth/v1/user',{method:'PUT',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({data:{...metadata,[key]:new Date().toISOString()}}),cache:'no-store'})}catch{}
 return json({success:true,event});
}
export async function onRequest({request}){if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{allow:'POST, OPTIONS'}});return json({error:'Method not allowed.'},405)}
