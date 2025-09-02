import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-[#5f54b3] text-white px-4 py-3 flex justify-between items-center">
            <h1 className="text_xl font-bold">EcoEnergix</h1>

            <ul className="hidden sm:flex gap-x-6">
                <li>
                    <Link to="/" className="hover:underline hover:text-[#3dc692]">Inicio</Link>
                </li>
                <li>
                    <Link to="/services" className="hover:underline hover:text-[#3dc692]">Servicios</Link>
                </li>
                 <li>
                    <Link to="/about" className="hover:underline hover:text-[#3dc692]">Nosotros</Link>
                </li>
                <li>
                    <Link to="/contact" className="hover:underline hover:text-[#3dc692]">Contacto</Link>
                </li> 
                <li>
                    <Link to="/login" className="hover:underline hover:text-[#3dc692]">Inicio de Seción</Link>
                </li>

            </ul>

            <button className="sm:hidden text-2x1" onClick={() => setOpen(!open)}>
                {open ? '✖' : '☰'}
            </button>
            {open && ( 
                <ul className="absolute top-14 left-0 w-full bg-[#5f54b3] flex flex-col items-center gap-y-4 py-4 sm:hidden">
                     <li><Link to="/" className="hover:underline hover:text-[#3dc692]">Inicio</Link></li>
                     <li><Link to="/services" className="hover:underline hover:text-[#3dc692]">Servicios</Link></li>
                     <li><Link to="/about" className="hover:underline hover:text-[#3dc692]">Nosotros</Link></li>
                     <li><Link to="/contact" className="hover:underline hover:text-[#3dc692]">Contacto</Link></li>
                     <li><Link to="/login" className="hover:underline hover:text-[#3dc692]">Inicio de Seción</Link></li>
                </ul>
            )}
       </nav> 
       
    ); 
}