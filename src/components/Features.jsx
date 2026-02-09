const Features = () => {

    const AllFeatures = [
        {
            img: "/feature1.webp",
            title: "Optimize your sleep",
            description: "FITBAND tracks all four sleep stages with lab-level accuracy and recommends optimal bed and wake times to help your body recover and perform at its best."
        },

        {
            img: "/feature2.webp",
            title: "Measure the impact of every step and rep",
            description: "Understand how hard your heart, muscles, and body are working every day and during all of your activities with a Strain Score from 0-21."
        },

        {
            img: "/feature3.webp",
            title: "Understand your unique cycle",
            description: "Discover how to eat, sleep, and train smarter every day of the month, with personalized guidance tailored to your menstrual cycle and hormonal changes."
        }
    ]

    return (
        <section id="features" className="text-center min-h-dvh">
            <div>
                <h1 className="text-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl max-w-8xl mt-30 leading-30">Unlock the full picture of your health</h1>
            </div>
                <div className="flex flex-wrap justify-center items-stretch gap-10 m-20">
                    {AllFeatures.map((feature, key) => (

                        <div key={key} className="flex flex-col h-dhv w-dhv items-center space-y-5 min-w-xs max-w-lg bg-black/10 rounded-4xl xl:item-center 
                            hover:shadow-2xl hover:-translate-y-4 transition-all duration-300">

                            <div className="h-25">
                                <h1 className="text-2xl min-w-xs max-w-lg font-bold pt-5 px-10">{feature.title}</h1>
                            </div>

                            <div className="lg:h-146 lg:w-96 h-96 w-70 bg-cover bg-no-repeat" style={{backgroundImage: `url('${feature.img}')`}}></div>
                            <p className="text-lg text-start min-w-xs max-w-lg px-5 py-5">{feature.description}</p>

                        </div>
                    ))}
                </div>
        </section>
    );
}

export default Features;