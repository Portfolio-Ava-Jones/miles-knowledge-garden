import {createFileRoute} from '@tanstack/react-router';
import {getThread} from '@/lib/miles/knowledge.functions';
import {ChatWorkspace} from '@/components/miles/chat-workspace';
import {pageHead} from '@/lib/miles/metadata';
export const Route=createFileRoute('/_authenticated/chat/$threadId')({loader:({params})=>getThread({data:{id:params.threadId}}),head:()=>pageHead('Conversation','A private, source-grounded MILES conversation saved to your account.'),component:Thread});
function Thread(){const data=Route.useLoaderData();return <ChatWorkspace key={data.thread.id} threadId={data.thread.id} title={data.thread.title} initialMessages={data.messages}/>;}
