import { useEffect, useState } from 'react';
import HeroSection from '../components/HeroSection';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Loader from '../components/Loader';
import Footer from '../components/Footer';


const Home = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() =>{
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, [])

    if(loading) {
        return <Loader />;
    }


    return(
        <div >
            <HeroSection />
            <Features />
            <Pricing />
            <Footer />
        </div>
    );
}

export default Home;