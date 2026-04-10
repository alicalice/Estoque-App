'use client'
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react"
import Navbar from "./navbar";


export default function AuthLayout({
    children,
}:{
    children: React.ReactNode
}) {
    const [logado, setLogado] = useState(false);
    const pathname = usePathname();
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        const token = localStorage.getItem('token');
        setLogado(!!token)
        setLoading(false)
    },[pathname])
    
    if (loading) return null

    return(
        <>
        {logado && <Navbar/>}
        {children}

        </>
    )
}