const HeroSection = () => {
    return (
    <section id="hero" className="relative min-h-dvh bg-[url('/hero.jpg')] bg-cover bg-center bg-no-repeat">
            <div className="absolute inset-0 bg-black/10"></div>
            
            <div className="relative z-10 flex flex-col items-center justify-between min-h-dvh text-center space-y-6">
                <h1 className="text-black/70 font-bolds text-7xl sm:text-7xl md:text-8xl lg:text-9xl mt-30">FITBAND</h1>
                <button type="button" className="absolute bottom-40 text-white hover:text-blue-300 hover:scale-[1.05] ">Start Free Trial</button>
                <p className="text-black/70 font-medium sm:text-lg md:text-xl lg:text-3xl max-w-7xl mb-20">
                Unlock better health with fitband. Optimize sleep, strain, and recovery with FITBAND, the most advanced fitness and health wearable.
                </p>
            </div>
        </section>
    );
}

export default HeroSection;