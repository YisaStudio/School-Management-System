'use client';

import { LuArrowRight, LuKeyRound, LuMail } from 'react-icons/lu'
import './style.css'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation';

export default function Students() {
    const [userData, changeData] = useState({id: '', password: ''})

    function handleSubmit(e){
        const {name, value} = e.target;
        changeData({...userData, [name]: value})
    }

    const router = useRouter();
    function login(){
        router.replace('/students/dashboard')
    }

    return (
        <main className='stlogin'>
            <section className="nav">
                <div className='svg-case'>
                    <svg preserveAspectRatio="none" viewBox='0 0 1400 300' className='svg'>
                        <path d='M 0 150 Q 300 300 700 100 T 1400 150 L 1400 0, L 0 0' className='paths'></path>
                    </svg>
                </div>
                <div className='nav-items'>
                    <div className='nav-logo'>
                        <img src='/logo.png' className='logo-icon' />
                        <div><p className='irma'>ST</p></div>
                    </div>
                    <div className='lang-tag'> <p >En</p> </div>
                </div>
            </section>

            <section className='login-case'>
                <h1>Olá!</h1>
                <p>Bem-vindo à Escola Irmã Leopoldina. <br />Faça login para acessar o seu portal.</p>
                <form className="form-login">
                    <div className="input-case">
                        <LuMail className="input-icon" />
                        <input type="text" name="id" placeholder="ID Académico" required onChange={handleSubmit}/>
                    </div>
                    <div className="input-case">
                        <LuKeyRound className="input-icon" />
                        <input type="password" name="password" placeholder="Senha de Acesso" required onChange={handleSubmit}/>
                    </div>
                    <Link href='/students/forgot' className="forgot-link">Esqueceu a senha?</Link>
                    <div onClick={login} type="submit" className="btn-app-login" > Entrar no Portal <LuArrowRight /> </div>
                </form>
            </section>

            <section className='dont-have'>
                <p>Não tem uma conta acadêmica?</p>
                <Link href="/students/create" className="candidatar">Candidate-Se Aqui</Link>
            </section>
        </main>
    )
} 