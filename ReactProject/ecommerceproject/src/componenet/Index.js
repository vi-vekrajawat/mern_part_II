import BestSeller from "./bestSeller/BestSeller";
import Detail from "./detail/Detail";
import Footer from "./footer/Footer";
import Fruits from "./fruits/Fruits";
import Gurantee from "./gurantee/Gurantee";
import Header from "./header/Header";
import Product from "./product/Product";
import Slider from "./slider/Slider";
import Vegetables from "./vegitables/Vegitables";

function Index() {
    return <>
        <Header />
        <Slider />
        <Detail />
        <Product />
        <Vegetables />
        <Fruits />
        <BestSeller />
        <Gurantee />
        <Footer />
    </>
}
export default Index;
