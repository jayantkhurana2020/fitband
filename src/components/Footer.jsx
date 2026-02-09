const Footer = () => {
    return (
        <section className="bg-black">
            <div className=" flex flex-col item-center space-y-5 text-white px-20 py-5">
                <h1 className="text-lg font-semibold"> Additional Medical Information:</h1>
                <ul className="space-y-2">
                    <li>1. Healthspan: This feature is not available for users under the age of 18. This feature is for wellness purposes only and not for medical use.</li>
                    <li>2. Women's Hormonal Insights: Menstrual Cycle Insights is not a medical device or medical advice and should not be used for conception or contraception. All phases, including the ovulatory phase, are estimates.</li>
                </ul>

                <div className=" text-center ">
                    <h1>Copyright ©Fitband</h1>
                    <h2>2026</h2>
                </div>
            </div>
        </section>
    );
}

export default Footer;