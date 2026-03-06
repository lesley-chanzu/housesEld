import { useState } from "react";

const PaymentMethods = () => {

    const [cardsInfo, setCardsInfo] = useState([
        {
            id: 1,
            type: 'credit',
            holder: 'Lesley Chanzu',
            number: '**** **** **** 1234',
            expiry: '12/24',
            brand: 'Visa',
            gradient: 'bg-gradient-to-r from-[#b0b] to-[#1e2740]',
        }
    ]);
    return (
       <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-500 to-slate-800 p-8">
        <div className="mx-auto max-w-6xl">
            <div className="flex items-center justify-center mb-8">
                <h1 className="text-2xl font-bold text-white">My Cards</h1>
                <button className="text-teal-400 hover:text-teal-600 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                </button>
            </div>

            {/* old/present card details */}
            <div className="flex gap-6 flex-wrap">
                {cardsInfo.map((card) => (
                    <div
                        key={card.id}
                        className={`relative w-80 h-48 bg-gradient-to-br ${card.gradient} rounded-2xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden transition-all hover:scale-105 hover:shadow-teal-500/20`}
                    >
                        {/* Card background  */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>

                        {/* Card content */}
                        <div className="relative z-10">
                            <div className="flex justify-between items-start">
                                <span>{card.type}</span>
                                <div className="w-12 h-8 bg-white/20 rounded backdrop-blur-sm"></div>
                            </div>
                        </div>

                            {/* username and card number */}
                            <div className="relative z-10">
                                <div className="text-white/90 text-sm mb-2 font-medium">{card.holder}</div>
                                <div className="text-white tex-lg font-mono tracking-wider">{card.number}</div>
                                <div className="text-white/80 text-sm mt-2">{card.expiry}</div>
                            </div>

                            {/* visa logo */ }
                            <div className="absolute bottom-6 right-6 text-white text-2xl font-bold italic">{card.brand}</div>
                    </div>
                ))}

                {/* adding new card button */}
                <button className="w-80 h-48 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-slate-400 hover:bg-slate-800/50 transition-all group">
                    <div className="w-16 h-16 rounded-full items-center justify-center flex bg-slate-700 group-hover:bg-slate-600 transition-colors">
                        <svg className="w-8 h-8 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <span className="text-slate-400 group-hover:text-white">Add New Card</span>
                </button>
            </div>

            {/* other payment methods (paypal, bank transfer, etc.) can be added here in a similar card style with appropriate icons and details. */}
            <div className="mt-12"></div>
            <h2 className="text-xl font-semibold text-white mb-6">Other Payment Methods</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* PayPal  */}
                <button>
                    
                </button>
            </div>
         </div>
       </div>
    )
}

export default PaymentMethods;