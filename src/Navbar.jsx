import { useState } from "react";
export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-[#5f54b3] text-white px-4 py-3 flex justify-between items-center">
            <h1 className="text_xl font-bold">EcoEnergix</h1>

            <ul className="hidden sm:flex gap-x-6">
                <li>
                    <a href="#"className="hover:underline hover:text-[#3dc692]">Inicio</a>
                </li>
                <li>
                    <a href="#"className="hover:underline hover:text-[#3dc692]">Servicios</a>
                </li>
                <li>
                    <a href="#"className="hover:underline hover:text-[#3dc692]">Contacto</a>
                </li>

            </ul>

            <button className="sm:hidden text-2x1" onClick={() => setOpen(!open)}>
                {open ? '✖' : '☰'}
            </button>
            {open && ( 
                <ul className="absolute top-14 left-0 w-full bg-[#5f54b3] flex flex-col items-center gap-y-4 py-4 sm:hidden">
                     <li><a href="#" className="hover:underline hover:text-[#3dc692]">Inicio</a></li>
                     <li><a href="#" className="hover:underline hover:text-[#3dc692]">Servicios</a></li>
                     <li><a href="#" className="hover:underline hover:text-[#3dc692]">Contacto</a></li>
                </ul>
            )}
       </nav> 
       
    ); 
}