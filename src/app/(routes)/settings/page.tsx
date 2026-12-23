import { TextField, TextArea, Button } from "@radix-ui/themes";
import { Camera } from "lucide-react";

export default function settings() {
    return (
        <div className="max-w-md mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4 text-center">Profile Settings</h1>
            <form action="">
                <div className="mt-2 flex justify-end">
                    <Button variant="solid">Done</Button>
                </div>
                <div className="flex justify-center">
                    <div className="bg-gray-400 size-24 rounded-full flex justify-center items-center overflow-hidden aspect-square">
                        <img src="/images/tmp_profile.JPG" alt="Profile Picture" className="w-full h-full object-cover" />
                        <button className="absolute">
                            <Camera size={28} color="#999994b0" />
                        </button>
                    </div>
                </div>
                <div className="flex justify-center mt-2">
                    <Button variant="soft">Edit photo</Button>
                </div>

                <p className="mt-2 font-bold">Username:</p>
                <TextField.Root placeholder="User_name" />
                <p className="mt-2 font-bold">Name:</p>
                <TextField.Root placeholder="Name" />
                <p className="mt-2 font-bold">Bio:</p>
                <TextArea />


            </form>
        </div>
    );
}