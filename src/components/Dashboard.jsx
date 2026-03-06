
import { PiggyBankIcon } from "lucide-react"
import { PiCircleHalfBold, PiCreditCard, PiFileTextBold, PiGearBold, PiPresentationChartDuotone, PiUserBold, PiWalletDuotone } from "react-icons/pi"
import { MdHelpOutline, MdLogout } from "react-icons/md"

const Dashboard = () => {
    return (
        <div className="h-screen bg-[#b0b] flex">
            <aside className="w-57 bg-blue-300 flex flex-col overflow-y-auto">
                {/* my logo */}
                <h1 className="mb-4 pl-2">
                    <img src="\src\assets\newLogo.png" alt="finance logo" className="w-20 h-20"/>
                </h1>
                {/* navigation */}
                <nav className="space-y-4 flex-1">
                    <div className="px-8 py-3 bg-[#181f36] rounded-l-lg ml-4 font-semibold text-white text-xs">MAIN MENU</div>
                    <div className="cursor-pointer">
                        <div className="flex">
                            <PiCreditCard className="text-2xl text-white hover:text-white border-none rounded-full w-7 h-7 flex items-center justify-center mr-2 ml-4 mb-4"/>Card
                        </div>
                        <div className="cursor-pointer">
                            <div className="flex">
                                <PiggyBankIcon className="text-2xl text-white border-none rounded-full w-7 h-7 flex items-center justify-center mr-2 ml-4 mb-4" />Savings
                            </div>
                        </div>
                        <div className="flex cursor-pointer">
                            <PiWalletDuotone 
                                className="text-2xl text-white border-none rounded-full w-7 h-7 items-center justify-center mr-2 ml-4 mb-4"
                            />Payments
                        </div>
                        <div className="flex cursor-pointer">
                            <PiPresentationChartDuotone className="text-2xl text-white border-none rounded-full justify-center items-center mr-2 ml-4 mb-4"/>Statistics
                        </div>
                        <div className="flex cursor-pointer">
                            <PiFileTextBold className="text-2xl text-white border-none rounded-full justify-center items-center mr-2 ml-4 mb-4"/>Report
                        </div>
                        <div className="flex cursor-pointer">
                            <PiUserBold className="text-white text-2xl border-none rounded-full justify-center items-center mr-2 ml-4 mb-4"/>Account
                        </div>
                        {/* FINANCIAL CATEGORY */}
                        <div className="px-8 py-3 bg-[#181f36] rounded-l-lg ml-4 font-semibold text-white text-xs mb-4">FINANCIAL CATEGORY</div>
                        <div className="flex cursor-pointer">
                            <PiCircleHalfBold className="text-white text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Incomes
                        </div>
                        <div className="flex cursor-pointer">
                            <PiCircleHalfBold className="text-white text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Debts
                        </div>
                        <div className="flex cursor-pointer">
                            <PiCircleHalfBold className="text-white text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Bills 
                        </div>
                        <div className="flex cursor-pointer">
                            <PiCircleHalfBold className="text-white text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Investments
                        </div>
                        <div className="flex cursor-pointer">
                            <PiCircleHalfBold className="text-white text-2xl mr-2 ml-4 mb-35 justify-center items-center "/>Assets
                        </div>

                        {/* User settings */}
                        <div>
                            <div className="flex">
                                <PiGearBold className="text-black text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Settings
                            </div>
                            <div className="flex">
                                <MdHelpOutline className="text-black text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Help Center
                            </div>
                            <div className="flex">
                                <MdLogout className="text-black text-2xl mr-2 ml-4 mb-4 justify-center items-center"/>Log Out
                            </div>
                        </div>
                    </div>
                </nav>
            </aside>
        </div>
    )
}

export default Dashboard