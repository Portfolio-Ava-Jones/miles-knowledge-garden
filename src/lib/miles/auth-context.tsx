import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQueryClient} from '@tanstack/react-query';
import {useRouter} from '@tanstack/react-router';
import type {User} from '@supabase/supabase-js';
import {supabase} from '@/integrations/supabase/client';
import type {Database} from '@/integrations/supabase/types';
type Profile=Database['public']['Tables']['profiles']['Row'];
const AuthContext=createContext<{user:User|null;profile:Profile|null;admin:boolean;ready:boolean;refresh:()=>Promise<void>}>({user:null,profile:null,admin:false,ready:false,refresh:async()=>{}});
export function AuthProvider({children}:{children:ReactNode}){const [user,setUser]=useState<User|null>(null);const [profile,setProfile]=useState<Profile|null>(null);const [admin,setAdmin]=useState(false);const [ready,setReady]=useState(false);const router=useRouter();const cache=useQueryClient();
 async function refresh(){const {data,error}=await supabase.auth.getUser();const nextUser=error?null:data.user;setUser(nextUser);if(nextUser){const [p,r]=await Promise.all([supabase.from('profiles').select('*').eq('user_id',nextUser.id).single(),supabase.rpc('has_role',{_user_id:nextUser.id,_role:'admin'})]);setProfile(p.data);setAdmin(r.data===true);}else{setProfile(null);setAdmin(false);}setReady(true);}
 useEffect(()=>{let alive=true;const hydrate=async()=>{if(alive)await refresh();};void hydrate();const {data}=supabase.auth.onAuthStateChange(event=>{if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return;queueMicrotask(()=>{if(!alive)return;void refresh().then(()=>{router.invalidate();if(event==='SIGNED_OUT')cache.clear();else void cache.invalidateQueries();});});});return()=>{alive=false;data.subscription.unsubscribe();};},[]);
 return <AuthContext.Provider value={{user,profile,admin,ready,refresh}}>{children}</AuthContext.Provider>;}
export const useMilesAuth=()=>useContext(AuthContext);
