export interface IProduct {
    id: number ;
    title: string ;
    description: string;
    price: number;
    rating: number;
    category: string;
    thumbnail: string;
    images: string[]
}

export interface IPost{
    id:number ; 
    userId:number ; 
    title:string;
    body:string;
    reactions: {likes:number; dislikes:number;};
    views : number ; 
    tags: string[]
}