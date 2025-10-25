import AboutMe from "../AboutMe";
import ContactMe from "../ContactMe";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import MyPortifolio from "../MyPortifolio";
import Myskills from "../MySkills";
import Testimonials from "../Testimonials";


export default function Home() {
    return (
        <>
            <HeroSection />
            <Myskills />
            <AboutMe />
            <MyPortifolio />
            <Testimonials />
            <ContactMe />
            <Footer />
        </>
    )
}