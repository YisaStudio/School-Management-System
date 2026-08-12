'use client'

import { LuGraduationCap, LuWallet, LuLibrary, LuUser } from "react-icons/lu";
import './style.css';
import { useState } from "react";
import General from "./general/page";
import Academics from "./academics/page";
import Finance from "./finance/page";
import Library from "./library/page";

export default function Dashboard() {
    const [currentMenu, changeMenu] = useState(0);

    const menuLinks = [
      { icon: <LuUser />, label: 'Perfil' },
      {  icon: <LuGraduationCap />, label: 'Notas' },
      {  icon: <LuWallet />, label: 'Finanças' },
      {  icon: <LuLibrary />, label: 'Livros' }
    ];

    return (
      <div className="waterfall-app">
        <nav className="floating-menu">
          {menuLinks.map((e, i) => (
            <div key={i} onClick={()=> changeMenu(i)} className={currentMenu == i ? 'navlink active' : 'navlink'} >
              {e.icon}
            </div>
          ))}
        </nav>
      
        <main className="waterfall-container">
            {currentMenu == 0 ? <General /> : currentMenu == 1 ? <Academics /> : currentMenu == 2 ? <Finance /> : <Library />}
        </main>
      </div>
    );
}