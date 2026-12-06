import Header from '../Components/Header';
import Container from '../Components/Container';
import Productlist from '../Components/ProductList';
import OurProducts from '../Components/OurProducts';
import Slider from '../Components/Slider'
export default function Home(){
    return(
        <div>
            <Header></Header>
            <Container>
                <div className='my-15 mx-auto text-center'>
                    <h2 className="text-4xl font-bold">Browse the Range</h2>
                    <p className='text-gray-600 mt-3'>
                        Our popular of this week
                    </p>
                    <Productlist/>
                    <OurProducts />
                </div>
            </Container>
            <Slider />
        </div>
    )
}