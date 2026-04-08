"use client"
import Link from "next/link"
import {usePathname} from 'next/navigation'
export default function Navigation(){
    const pathname =usePathname()
    return(
        <>
<Link href='/' className={`px-3 py-2 rounded ${pathname ==='/'}? bg-blue-300`} >Home</Link>
<Link href='/about' className={`px-3 py-2 rounded ${pathname ==='/about'}? bg-blue-300`} >About</Link>
<Link href='/settings' className={`px-3 py-2 rounded ${pathname ==='/settings'}? bg-blue-300`} >settings</Link>
        </>
        

    )
}