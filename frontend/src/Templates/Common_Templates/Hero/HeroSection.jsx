import Banner from "./Banner";
import Centered from "./Centered";
import Split from "./Split";
import Gradient from "./Gradient";
import Video from "./Video";
import ProductShowCase from "./ProductShowCase";
import Portfolio from "./Portfolio";
import Ecommerce from "./Ecommerce";

function HeroSection({ variant = "banner", title, subtitle, buttonText }) {
    switch (variant) {
        case "centered":
            return <Centered title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "split":
            return <Split title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "gradient":
            return <Gradient title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "video":
            return <Video title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "product":
            return <ProductShowCase title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "portfolio":
            return <Portfolio title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "ecommerce":
            return <Ecommerce title={title} subtitle={subtitle} buttonText={buttonText} />;
        case "banner":
        default:
            return <Banner title={title} subtitle={subtitle} buttonText={buttonText} />;
    }
}

export default HeroSection;