'use client'

import {   LuAtom, LuFileUp, LuLogOut, LuSettings2, LuUsers  } from "react-icons/lu";
import './style.css'
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import General from "./general/page";
import Upload from "./upload/page";
import Settings from "./settings/page";
import Results from "./results/page";

export default function Dashboard(){
    const menuItems = [
    { id: 'dash', label: 'Pesquisa Geral', icon: <LuAtom /> },
    { id: 'notas', label: 'Lançar Notas', icon: <LuUsers /> },
    { id: 'mat', label: 'Enviar Materiais', icon: <LuFileUp/>},
  ];

  const [currentMenu, changeMenu] = useState(0);

  const router = useRouter();
  function handleSair(){
    if (window.confirm('Deseja Realmente Sair?')){
        router.replace('/teacher')
    }
  }

    return (
    <div className='dash-case'>

      <aside className='bar-case'>
        <div className="bar-top">
          <div className='brand'> <div className="brand-icon">Pr</div> <span className='sub'>Panel</span> </div>
          <nav> {menuItems.map((e, i)=> <div key={i} className={`nav-item-t ${currentMenu == i ? 'active' : ''}`} onClick={()=> changeMenu(i)}> {e.icon}  <span>{e.label}</span></div>)} </nav>
        </div>
        <div className="inferir">
          <div className="logout-btn" onClick={handleSair}> <div className="icons"> <LuLogOut /></div> <p>Logout</p></div>
          <div className="conf-btn" onClick={()=>changeMenu(3)}> <div className="icons"> <LuSettings2 /></div> <p>Settings</p></div>
        </div>
      </aside>

      <aside className="main-case">
        <div className="second-case">
          {currentMenu == 0 ? <General /> : currentMenu == 1 ? <Results /> :  currentMenu == 3 ? <Settings /> : <Upload />}
        </div>
      </aside>
    </div>
    )
}