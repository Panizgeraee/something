import { FcShop } from 'react-icons/fc';
import Container from './Container';
import { LuShoppingCart, LuUser } from 'react-icons/lu';
import { Link } from 'react-router';
const navItems = [
    {title: "Home", link:"/"},
    {title: "Shop", link:"/shop"},
    {title: "Blog", link:"/blog"},
    {title: "Contact", link:"/contact"},
]
const btns = [
    {svg : <LuUser size={20} /> ,link:"/auth"},
    {svg : <LuShoppingCart size={30} /> , link:"/cart"}.
]
export default function Navbar(){
    return(
        <div className="w-full">
            <Container>
                <div className="flex justify-between items-center">
                    <div className='flex items-center justify-center'>
                        <FcShop className="my-4" size={60}/>
                    </div>
                    <ul className='flex gap-15'>
                        {navItems.map(nav =>(
                            <li className='text-xl text-orange-400 text-shadow-sm
                            text-shadow-orange-500 font-semibold cursor-pointer 
                            hover:text-orange-300 transition duration-300' key={nav.link}></li>
                        ))}
                    </ul>
                    <ul>
                        {btns.map((btn)=>(
                            <li className="w-6 hover:scale-120 transition duration-200" key={btn.link}> <Link to={btn.link}>{btn.svg}</Link></li>
                        ))}
                    </ul>
                </div>
            </Container>
        </div>
    )
}
Make them all wake up and they go to breakfast. nothin happens except gossip