import {auth,signIn} from "@/auth";
import {redirect} from "next/navigation";

export default async function Login() {
    const session = await auth();
    if (session) redirect("/");
   
    return (
       <div>

        {!session && (
            <form action={async () => {
                'use server';
                await signIn('google');
            }}>

            <button 
                className="bg-blue-500 text-white px-4 py-2 rounded"
                type="submit"> Login with Google
            </button>
        
            </form>
        )}
       </div>
    );
};