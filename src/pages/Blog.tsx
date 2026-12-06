import {useState , useEffect} from "react"
import type { IPost } from "../types"
import BlogItem from "../Components/BlogItems";
import Banner from '../Components/Banner';
import Container from '../Components/Container';
import Spinner from '../Components/Spinner';
export default function Blog(){
    const [blogs,setBlogs] = useState<IPost>([])
    const [loading , setLoading] = useState(false)
    const [error , setError] = useState("")

    useEffect(()=>{
        async function getPosts(){
            try{
                setLoading(true);
                const res = await fetch("https://dummyjson.com/posts")
                if (!res.ok) throw new Error('Something went wrong')
                const data = await res.json()
                setBlogs(data.posts)
                setError("")
            }catch (error){
                setError((error as Error).message)
            }finally{
                setLoading(false)
            }
        }
        getPosts()
    }, [])
    return(
        <div>
            <Banner title="Blogs" />
            <Container>
                {loading && (
                    <div>
                        <Spinner size = {50} />
                    </div>
                )}
                {
                    blogs.length > 0 && (
                        <div className="grid grid-cols-2 items-center gap-20 my-20">
                            {error && <p>{error}.</p>}
                            {blogs.map(blog => (
                                <BlogItem {...blog} key={blog.id}/>
                            ))}
                        </div>
                    )
                }
            </Container>
        </div>
    )
}