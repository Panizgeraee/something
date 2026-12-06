import { useState , useEffect } from "react";
import type { IProduct } from "../types"
import Spinner from "../Components/Spinner"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css"

export default function Slider() {
    const [images , setImages] = useState<string[]>([])
    const [loading , setLoading] = useState(false)
    const [error , setError] = useState("")

    useEffect(()=>{
        async function getImages() {
            try {
                setLoading(true);
                const res = await fetch(
                    "https://dummyjson.com/products?limit=6&skip=189",
                )
                if (!res.ok) throw new Error('Something went wrong!')
                    const data =await res.json();
                    const imgs = data.products.map((product:IProduct) =>
                    product.thumbnail, )
                setImages(imgs)
                setError("")
            } catch (error) {
                setError((error as Error).message)
            } finally{
                setLoading(false)
            }
        }
        getImages();
    }, []);
    return(
        <div className="w-full bg-orange-100 mb-15 flex items-center justify-center gap-60">
            <div className="flex flex-col">
                <h2 className="text-4xl font-bold">50+ Luxary products    <br/>
                available</h2>
                <p className="text-gray-600 my-5">
                    Soft , Stylish clothing made for everyday comfort and confidence.
                </p>
                <button className="bg-orange-400 text-white font-medium py-3 cursor-pointer
                hover:bg-orange-500 transition duration -300">
                    Explore more
                </button>
            </div>
            <div className="w-75 me-2 h-100 flex justify-center items-center">
                {loading && <Spinner />}
                {error && <p>{error}/</p>}
                {images.length > 0 &&( 
                <Swiper className="rounded-2xl overflow-hidden" 
                spaceBetween={30}
                slidesPerView={1}
                loop={true} 
                autoplay={{ delay : 2500 }} 
                modules = {[Autoplay]}
                >
                    {images.map((img) => (
                        <SwiperSlide key={img}>
                            <img className="w-full h-100 object-cover cursor-crab" src={img} alt={img} />
                        </SwiperSlide>
                    ))}
                </Swiper>
                )}
            </div>
        </div>
    )
}