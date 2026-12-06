import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { IPost } from "../types"
import Spinner from '../Components/Spinner';
import Banner from '../Components/Banner';
import Container from '../Components/Container';
import { BiLike , BiDislike } from 'react-icons/bi';
import { BsEye } from 'react-icons/bs';
export default function BlogPage() {
    const params = useParams()
    const [blogItem , setBlogItem] = useState<IPost | null>(null)
    const [loading , setLoading] = useState(false)
    const [error , setError] = useState("")
    useEffect(()=>{
        async function getPost(){
            try{
                setLoading(true)
                const res=await fetch(`https://dummyjson.com/posts/${params.id}`)
                if (!res.ok) throw new Error("404 Page not found")
                const data = await res.json()
                setBlogItem(data)
                setError("")
            } catch (error){
                setError((error as Error).message) 
            }finally{
                setLoading(false)
            }
            getPost()
        }, [params.id]
        if (loading)
            return ( 
                <div className="flex justify-center items-center p-20">
                    <Spinner/>
                </div>
            )
            if (error) return <p className="p-20"> {error}.</p>
            return(
                <div>
                    <Banner title = {blogItem?.title || ""}/>
                    <Container>
                        <div className="flex flex-col justify-center mx-auto mt-25 mb-15 gap-12 ">                   ">
                            <h1 className="text-4xl font-bold">{blogItem?.title}</h1>
                            <p className="text-xl text-gray-500 leading-11">{blogItem?.body}</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-12">
                                    <span className="text-2xl flex justify-center items-center flex-col">
                                        <BiLike /> {blogItem?.reactions.likes}
                                    </span>
                                    <span className="text-2xl flex justify-center items-center flex-col">
                                        <BiDisLike /> {blogItem?.reactions.dislikes}
                                    </span>
                                    <div>
                                        <span className="text-2xl flex justify-center items-center flex-col">
                                            <BsEye /> {blogItem?.views}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Container>
                </div>
            )
    })
    return(
        <div>

        </div>
    )
}