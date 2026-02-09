const Pricing = () => {
    const Plans = [
        {
            name: 'FREE',
            price: '₹ 0/year',
            details: [
                'Sleep, Strain, & Recovery insights',
                'Personalized coaching',
                'VO₂ Max & heart rate zones',
                "Women's Hormonal Insights"
            ],
        },
        {
            name: 'PRO',
            price: '₹ 28,990.00/year',
            details: [
                'Everything on FREE ',
                'Health Monitor with health alerts',
                'Healthspan and Pace of Aging',
                'Real-time Stress Monitor'
            ],
        },
        {
            name: 'Enterprise',
            price: '₹ 44,990.00/year',
            details: [
                'Everything on PRO',
                'On-demand AFib Detection',
                'Heart Screener with ECG readings',
                'Daily Blood Pressure Insights'
            ],
        },
    ]
    return (
        <section id="Pricing" className="flex flex-col relative items-center space-y-20 text-center min-h-dvh bg-black/5 ">
            <h1 className="text-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl max-w-8xl mt-30 leading-30">Pricing</h1>

            <div className="flex flex-wrap justify-center items-stretch gap-10 m-20">
                    {Plans.flatMap((plan, key) => (
                        <div key={key} className="flex flex-col h-dhv w-dhv items-center space-y-10 min-w-xs max-w-lg bg-black/20 rounded-4xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-300">
                            <h1 className="text-6xl min-w-xs max-w-lg font-bold pt-5 px-5">{plan.name}</h1>
                            <ul className="list-disc list-inside text-left">
                                {plan.details.map((item, key) => (
                                    <li key={key} className="text-gray-700 text-xl min-w-xs max-w-lg px-10"> {item} </li>
                                ))}
                            </ul>
                            <p className="text-lg min-w-xs max-w-lg text-xl">{plan.price}</p>
                            <button type="button" className="text-white mb-5 hover:text-blue-300 hover:scale-[1.05]">BUY NOW</button>
                        </div>
                    ))}
                </div>

        </section>
    );
}

 export default Pricing;