import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";


const Index = () => {
    return (
        <>
            <Helmet>
                <title>Your Name | React Developer Portfolio</title>
                <meta
                    name="description"
                    content="Professional React Developer crafting exceptional digital experiences. View my portfolio of modern web applications and get in touch for your next project."
                />
                <meta name="keywords" content="React Developer, Frontend Developer, Web Developer, Portfolio, JavaScript, TypeScript" />
                <meta property="og:title" content="Your Name | React Developer Portfolio" />
                <meta property="og:description" content="Professional React Developer crafting exceptional digital experiences." />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://yourportfolio.com" />
            </Helmet>

            <div className="min-h-screen bg-background transition-colors duration-300">
                <Navbar />

            </div>
        </>
    );
};

export default Index;
