import {signIn} from "@/auth";

export default function Login() {
   return (
       <div>
        Test <br/>

        <form action={async () => {
            'use server';
            await signIn('google');
        }}>

        

        <button className="bg-blue-500 text-white px-4 py-2 rounded"
        type="submit"> Login with Google</button>
    
        </form>
       </div>
   )
};