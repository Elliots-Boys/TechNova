const SUPABASE_URL='https://maxlbgiomkdfynnjoghs.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_3amRIAMooV9mO3sFTk4w_abOAuGX4';
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function sameOrigin(request){const url=new URL(request.url),origin=request.headers.get('Origin');if(origin){try{if(new URL(origin).origin!==url.origin)return false}catch{return false}}return request.headers.get('sec-fetch-site')!=='cross-site'}
function hex(bytes){return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function hashToken(token){return hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))}
function constantTimeEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
export async function onRequestPost({request,env}){
 if(!sameOrigin(request))return json({error:'Cross-origin requests are not allowed.'},403);
 if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return json({error:'Send a JSON request.'},415);
 const sessionToken=(request.headers.get('authorization')||'').match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
 if(!sessionToken||sessionToken.length>10000)return json({error:'Open the secure link from your email again.'},401);
 const adminKey=env.SUPABASE_SERVICE_ROLE_KEY||env.SUPABASE_SECRET_KEY;if(!adminKey)return json({error:'Account deletion is not configured for this environment yet.'},503);
 let body;try{body=await request.json()}catch{return json({error:'The confirmation details are invalid.'},400)}
 if(!body||body.confirmation!=='DELETE'||typeof body.requestToken!=='string'||body.requestToken.length>200)return json({error:'Type DELETE and use the secure confirmation link from your email.'},400);
 let authResponse;try{authResponse=await fetch(SUPABASE_URL+'/auth/v1/user',{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,authorization:'Bearer '+sessionToken},cache:'no-store'})}catch{return json({error:'TechNova could not verify the secure sign-in.'},502)}
 if(!authResponse.ok)return json({error:'Your secure email sign-in has expired. Request a new deletion email.'},401);
 const user=await authResponse.json().catch(()=>null);if(!user?.id||!user.email)return json({error:'TechNova could not identify the account.'},401);
 let adminResponse;try{adminResponse=await fetch(SUPABASE_URL+'/auth/v1/admin/users/'+encodeURIComponent(user.id),{headers:{apikey:adminKey,authorization:'Bearer '+adminKey},cache:'no-store'})}catch{return json({error:'TechNova could not verify the deletion request.'},502)}
 if(!adminResponse.ok)return json({error:'TechNova could not verify the deletion request.'},502);
 const data=await adminResponse.json().catch(()=>null),account=data?.user||data,metadata=account?.app_metadata||{},expiresAt=Date.parse(metadata.technova_account_deletion_request_expires_at||''),expected=metadata.technova_account_deletion_request_hash,supplied=await hashToken(body.requestToken);
 if(!Number.isFinite(expiresAt)||expiresAt<Date.now()||!constantTimeEqual(expected,supplied))return json({error:'This deletion confirmation link is invalid or expired. Request a new one.'},403);
 let deletion;try{deletion=await fetch(SUPABASE_URL+'/auth/v1/admin/users/'+encodeURIComponent(user.id),{method:'DELETE',headers:{apikey:adminKey,authorization:'Bearer '+adminKey},cache:'no-store'})}catch{return json({error:'TechNova could not reach the account service. No deletion was confirmed.'},502)}
 if(!deletion.ok)return json({error:'Supabase could not complete deletion. Related records or uploaded files may need attention.'},409);
 return json({success:true});
}
export async function onRequest({request}){if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{allow:'POST, OPTIONS'}});return json({error:'Method not allowed.'},405)}
