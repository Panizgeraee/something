import { ImSpinner8 } from 'react-icons/im';

export default function Spinner({ size = 60 } : {size?:number}) {
    return <ImSpinner8 className='animate-spin text-orange-500' size={size}/>
}