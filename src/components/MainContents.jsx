
import { UserCircle2Icon } from "lucide-react";
import { PiBellBold } from "react-icons/pi";
import PaymentMethods from "./PaymentMethods";

const MainContents = () => {
    return (
        <main className="flex flex-col flex-1 px-8 py-3 bg-[#181f36] text-white h-screen overflow-y-auto">
            <div className="flex items-center mb-4">
                <div>
                    <div className="text-3xl font-semibold text-white">Cash Flow</div>
                    <div className="text-[#b0b] text-base">Welcome Back User</div>
                </div>
                <div className="flex flex-1 items-center justify-end">
                    <input 
                        type="text"
                        className="border-none rounded-2xl outline-none px-6 py-2 text-white w-80 mr-6 bg-[#1e2740]"
                        placeholder="Search Transaction"
                    />
                    <button>
                        <PiBellBold className="text-2xl text-[#b0b] hover:text-white border-none rounded-full w-7 h-7 flex items-center justify-center mr-4 ml-2" />
                    </button>
                    <div>
                        <UserCircle2Icon className="text-2xl text-[#b0b] hover:text-white border-none rounded-full w-7 h-7 flex items-center justify-center mr-4 ml-4"/>
                    </div>
                </div>
            </div>

            {/* CARDS */}
            <PaymentMethods />
        </main>
    )
}

export default MainContents;