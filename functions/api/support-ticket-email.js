const SUPABASE_URL='https://maxlbgiomkdfynnjoghs.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_3amRIAMooV9mO3sFTk4w_abOAuGX4';
const EMAIL_WORKER_URL='https://technova-email.elliotbranwood-7b9.workers.dev/send';
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function sameOrigin(request){const url=new URL(request.url),origin=request.headers.get('Origin');if(origin){try{if(new URL(origin).origin!==url.origin)return false}catch{return false}}return request.headers.get('sec-fetch-site')!=='cross-site'}
async function getJson(url,headers){const r=await fetch(url,{headers,cache:'no-store'});if(!r.ok)throw new Error('A required account or ticket record could not be verified.');return r.json()}
export async function onRequestPost({request,env}){
 if(!sameOrigin(request))return json({error:'Cross-origin requests are not allowed.'},403);
 if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return json({error:'Send a JSON request.'},415);
 const token=(request.headers.get('authorization')||'').match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
 if(!token||token.length>10000)return json({error:'A valid TechNova sign-in session is required.'},401);
 const adminKey=env.SUPABASE_SERVICE_ROLE_KEY||env.SUPABASE_SECRET_KEY;
 if(!adminKey||!env.TECHNOVA_EMAIL_API_KEY)return json({error:'Support email is not configured for this Pages environment.'},503);
 let body;try{body=await request.json()}catch{return json({error:'The support notification request is invalid.'},400)}
 const event=body?.event,ticketId=Number(body?.ticket_id);
 if(!['created','reply','status'].includes(event)||!Number.isSafeInteger(ticketId)||ticketId<1)return json({error:'A valid ticket and notification type are required.'},400);
 let user;try{user=await getJson(SUPABASE_URL+'/auth/v1/user',{apikey:SUPABASE_PUBLISHABLE_KEY,authorization:'Bearer '+token})}catch{return json({error:'Your sign-in session could not be verified.'},401)}
 if(!user?.id)return json({error:'Your sign-in session could not be verified.'},401);
 const headers={apikey:adminKey,authorization:'Bearer '+adminKey};
 let rows;try{rows=await getJson(SUPABASE_URL+'/rest/v1/tickets?id=eq.'+ticketId+'&select=id,user_id,subject,status,admin_response,created_at&limit=1',headers)}catch{return json({error:'The support ticket could not be loaded.'},404)}
 const ticket=Array.isArray(rows)?rows[0]:null;if(!ticket)return json({error:'The support ticket could not be found.'},404);
 if(event==='created'){
  if(ticket.user_id!==user.id)return json({error:'You can only request notifications for your own ticket.'},403);
 }else{
  let roles;try{roles=await getJson(SUPABASE_URL+'/rest/v1/user_roles?user_id=eq.'+encodeURIComponent(user.id)+'&select=role&limit=1',headers)}catch{return json({error:'Administrator permissions could not be verified.'},403)}
  if(!Array.isArray(roles)||roles[0]?.role!=='admin')return json({error:'Only administrators can send ticket update notifications.'},403);
 }
 let owner;try{owner=await getJson(SUPABASE_URL+'/auth/v1/admin/users/'+encodeURIComponent(ticket.user_id),headers)}catch{return json({error:'The ticket owner's account could not be verified.'},502)}
 const ownerUser=owner?.user||owner;if(!ownerUser?.email)return json({error:'The ticket owner does not have a verified email address.'},400);
 const template=event==='created'?'support_ticket_created':event==='reply'?'support_ticket_reply':'support_ticket_status';
 const details=[
  'Ticket #'+ticket.id+': '+String(ticket.subject||'Support request').slice(0,160),
  'Current status: '+String(ticket.status||'open'),
  event==='reply'&&ticket.admin_response?'Support reply: '+String(ticket.admin_response).slice(0,260):''
 ].filter(Boolean).join(' | ').slice(0,500);
 let delivery;try{delivery=await fetch(EMAIL_WORKER_URL,{method:'POST',headers:{authorization:'Bearer '+env.TECHNOVA_EMAIL_API_KEY,'content-type':'application/json'},body:JSON.stringify({template,to:ownerUser.email,name:String(ownerUser.user_metadata?.display_name||ownerUser.email.split('@')[0]).slice(0,100),details}),cache:'no-store'})}catch{return json({error:'The support email could not be sent.'},502)}
 const result=await delivery.json().catch(()=>({}));if(!delivery.ok||result.success!==true)return json({error:'The support email could not be sent.'},502);
 return json({success:true,event,ticketId:ticket.id});
}
export async function onRequest({request}){if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{allow:'POST, OPTIONS'}});return json({error:'Method not allowed.'},405)}
