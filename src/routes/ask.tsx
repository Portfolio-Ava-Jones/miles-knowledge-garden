import {createFileRoute,Link} from '@tanstack/react-router';
import {useMilesAuth} from '@/lib/miles/auth-context';
import {ChatWorkspace} from '@/components/miles/chat-workspace';
import {PageHeader} from '@/components/miles/common';
import {Button} from '@/components/ui/button';
import {pageHead} from '@/lib/miles/metadata';
import {MilesMark} from '@/components/miles/brand';
export const Route=createFileRoute('/ask')({head:()=>pageHead('Ask MILES','Ask MILES questions grounded in approved nonprofit knowledge and save separate conversations to your account.'),component:Ask});
function Ask(){const {user,ready}=useMilesAuth();if(!ready)return <main className="page text-muted-foreground">Loading your workspace…</main>;if(user)return <ChatWorkspace/>;return <main className="page"><PageHeader title="Ask MILES" description="Reliable answers begin with reliable sources."/><div className="configuration"><MilesMark className="size-14 text-primary mx-auto mb-6"/><h2 className="text-xl font-semibold">Your knowledge, one question away.</h2><p className="text-sm text-muted-foreground leading-7 my-5">Sign in to ask MILES, keep separate conversations, and review source excerpts from the approved synthetic library.</p><Button asChild><Link to="/auth">Sign in to Ask MILES</Link></Button></div></main>;}
