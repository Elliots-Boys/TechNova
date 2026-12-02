const MODEL='@cf/moondream/moondream3.1-9B-A2B';
const MAX_BODY=6*1024*1024, MAX_IMAGE_CHARS=5_600_000;
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function sameOrigin(request){const origin=request.headers.get('Origin'),url=new URL(request.url);if(origin){try{if(new URL(origin).origin!==url.origin)return false}catch(_){return false}}return request.headers.get('sec-fetch-site')!=='cross-site'}
export async function onRequestPost({request,env}){
 if(!sameOrigin(request))return json({error:'Cross-origin requests are not allowed.'},403);
 if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return json({error:'Send a JSON request.'},415);
 if(!env.AI||typeof env.AI.run!=='function')return json({error:'Workers AI binding AI is not configured for this environment.'},503);
 let body;try{const raw=await request.text();if(raw.length>MAX_BODY)return json({error:'The image request is too large. Use an image smaller than 4 MB.'},413);body=JSON.parse(raw)}catch(_){return json({error:'The request body is not valid JSON.'},400)}
 const image=body?.image,question=typeof body?.question==='string'?body.question.trim():'';
 if(!question||question.length>2000)return json({error:'Enter a question of up to 2,000 characters.'},400);
 if(typeof image!=='string'||image.length>MAX_IMAGE_CHARS)return json({error:'Choose an image smaller than 4 MB.'},413);
 if(!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(image))return json({error:'Supported image formats are JPEG, PNG and WebP.'},400);
 try{
  const result=await env.AI.run(MODEL,{task:'query',image,question});
  const reply=result?.response||result?.answer||result?.description||result?.result;
  if(typeof reply!=='string'||!reply.trim())return json({error:'The image model returned an unexpected response. Please try another image.'},502);
  return json({reply:reply.trim().slice(0,12000)});
 }catch(error){
  const message=String(error?.message||'');
  const safe=/limit|quota|neurons|billing|capacity|rate/i.test(message)?'The image-analysis model has reached a usage limit or is temporarily at capacity. Please try again later.':'Image understanding is temporarily unavailable. Please try again shortly.';
  return json({error:safe},502);
 }
}
export async function onRequest({request}){if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{allow:'POST, OPTIONS'}});return json({error:'Method not allowed.'},405)}
