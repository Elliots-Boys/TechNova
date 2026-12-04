const SUPABASE_URL='https://maxlbgiomkdfynnjoghs.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_3amRIAMooV9mO3sFTk4w_abOAuGX4';
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function sameOrigin(request){const url=new URL(request.url),origin=request.headers.get('Origin');if(origin){try{if(new URL(origin).origin!==url.origin)return false}catch{return false}}return request.headers.get('sec-fetch-site')!=='cross-site'}
function hex(bytes){return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function randomToken(){const bytes=crypto.getRandomValues(new Uint8Array(32));return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function hashToken(token){return hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))}
export async function onRequestPost({request,env}){
 if(!sameOrigin(request))return json({error:'Cross-origin requests are not allowed.'},403);
 if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return json({error:'Send a JSON request.'},415);
 const sessionToken=(request.headers.get('authorization')||'').match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
 if(!sessionToken||sessionToken.length>10000)return json({error:'Sign in again before requesting account deletion.'},401);
 const adminKey=env.SUPABASE_SERVICE_ROLE_KEY||env.SUPABASE_SECRET_KEY;
 if(!adminKey)return json({error:'Account deletion is not configured for this environment yet.'},503);
 let body;try{body=await request.json()}catch{return json({error:'The confirmation details are invalid.'},400)}
 if(!body||typeof body.email!=='string'||body.confirmation!=='DELETE'||typeof body.captchaToken!=='string'||!body.captchaToken||body.captchaToken.length>10000)return json({error:'Enter your account email, type DELETE and complete human verification.'},400);
 let authResponse;try{authResponse=await fetch(SUPABASE_URL+'/auth/v1/user',{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,authorization:'Bearer '+sessionToken},cache:'no-store'})}catch{return json({error:'TechNova could not verify your sign-in.'},502)}
 if(!authResponse.ok)return json({error:'Your sign-in session is invalid. Please sign in again.'},401);
 const user=await authResponse.json().catch(()=>null);
 if(!user?.id||!user.email||body.email.trim().toLowerCase()!==user.email.toLowerCase())return json({error:'The email address does not match your signed-in account.'},403);
 const requestToken=randomToken(),expiresAt=new Date(Date.now()+10*60*1000).toISOString(),digest=await hashToken(requestToken);
 let adminUserResponse;try{adminUserResponse=await fetch(SUPABASE_URL+'/auth/v1/admin/users/'+encodeURIComponent(user.id),{headers:{apikey:adminKey,authorization:'Bearer '+adminKey},cache:'no-store'})}catch{return json({error:'TechNova could not prepare the secure confirmation request.'},502)}
 if(!adminUserResponse.ok)return json({error:'TechNova could not prepare the secure confirmation request.'},502);
 const existing=await adminUserResponse.json().catch(()=>null),current=existing?.user||existing,metadata=current?.app_metadata&&typeof current.app_metadata==='object'?current.app_metadata:{};
 let saved;try{saved=await fetch(SUPABASE_URL+'/auth/v1/admin/users/'+encodeURIComponent(user.id),{method:'PUT',headers:{apikey:adminKey,authorization:'Bearer '+adminKey,'content-type':'application/json'},body:JSON.stringify({app_metadata:{...metadata,technova_account_deletion_request_hash:digest,technova_account_deletion_request_expires_at:expiresAt}}),cache:'no-store'})}catch{return json({error:'TechNova could not save the secure confirmation request.'},502)}
 if(!saved.ok)return json({error:'TechNova could not save the secure confirmation request.'},502);
 return json({success:true,requestToken});
}
export async function onRequest({request}){if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{allow:'POST, OPTIONS'}});return json({error:'Method not allowed.'},405)}
