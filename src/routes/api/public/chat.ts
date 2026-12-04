import {createFileRoute} from '@tanstack/react-router';
import {createUIMessageStream,createUIMessageStreamResponse} from 'ai';
import {questionSchema,type MilesMessage} from '@/lib/miles/contracts';
export const Route=createFileRoute('/api/public/chat')({server:{handlers:{POST:async({request})=>{
 const {verifiedRequest,groundedAnswer,safeAIError}=await import('@/lib/miles/rag.server');
 try {
  const {client,userId}=await verifiedRequest(request);
  const body=questionSchema.parse(await request.json());
  const thread=await client.from('threads').select('id,title').eq('id',body.threadId).eq('user_id',userId).single();
  if(thread.error)return Response.json({error:'Conversation unavailable'},{status:404});
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const reserve=await supabaseAdmin.rpc('reserve_miles_request',{_user:userId,_thread:body.threadId,_question:body.question,_key:body.requestKey});
  if(reserve.error)return Response.json({error:reserve.error.message},{status:429});
  const history=await client.from('messages').select('role,parts').eq('thread_id',body.threadId).order('created_at',{ascending:false}).limit(8);
  if(history.error)throw new Error('Could not restore conversation context');
  const userMessage=await supabaseAdmin.from('messages').insert({thread_id:body.threadId,user_id:userId,role:'user',parts:[{type:'text',text:body.question}]}).select('id').single();
  if(userMessage.error)throw new Error('Could not save your question');
  const assistantId=crypto.randomUUID();
  const stream=createUIMessageStream<MilesMessage>({
   execute:async({writer})=>{
    writer.write({type:'start',messageId:assistantId,messageMetadata:{sources:[]}});
    writer.write({type:'text-start',id:'answer'});
    try{
     const result=await groundedAnswer(client,body.question,delta=>writer.write({type:'text-delta',id:'answer',delta}),sources=>writer.write({type:'message-metadata',messageMetadata:{sources}}),JSON.stringify(history.data.reverse()));
     const saved=await supabaseAdmin.from('messages').insert({id:assistantId,thread_id:body.threadId,user_id:userId,role:'assistant',parts:[{type:'text',text:result.text}],sources:result.sources,latency_ms:result.latencyMs,unsupported:result.unsupported,citations_valid:result.citationsValid});
     if(saved.error)throw new Error('Answer generated but could not be saved. Do not resend automatically.');
     const updated=await supabaseAdmin.from('ai_requests').update({status:'completed',latency_ms:result.latencyMs,retrieved_sources:result.sources}).eq('id',reserve.data);
     if(updated.error)throw new Error('Could not record request outcome');
     const titleUpdate=await supabaseAdmin.from('threads').update({updated_at:new Date().toISOString(),...(thread.data.title==='New conversation'?{title:body.question.slice(0,65)}:{})}).eq('id',body.threadId).eq('user_id',userId);
     if(titleUpdate.error)throw new Error('Could not update conversation');
     writer.write({type:'text-end',id:'answer'});
     writer.write({type:'message-metadata',messageMetadata:{sources:result.sources,latencyMs:result.latencyMs,unsupported:result.unsupported,citationsValid:result.citationsValid}});
     writer.write({type:'finish',finishReason:'stop'});
    }catch(error){const message=safeAIError(error);await supabaseAdmin.from('ai_requests').update({status:'failed',error_code:message}).eq('id',reserve.data);writer.write({type:'error',errorText:message});}
   },onError:safeAIError,
  });
  return createUIMessageStreamResponse({stream,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
 }catch(error){return Response.json({error:safeAIError(error)},{status:400});}
}}}});
