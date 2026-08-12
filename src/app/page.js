'use client';

import Link from 'next/link';
import './style.css';

export default function LoginPage() {
    const cards = [
        {link: '/gerente', h3: 'Administrator', p: 'Global logs, administrative orchestration, system configuration controls.', d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"},
        {link: '/teacher', h3: 'Teacher', p: 'Roster administration, academic entries, metrics distribution tables.', d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"},
        {link: '/students',h3: 'Student', p: 'Grade profiles viewports, schedule verification indexes, active assignments.',  d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"}
    ]

    return (
        <main className="home-bg">
            <div className="etwise-bg"> System Framework Engineered by <span>eTWise</span> </div>
            <div className="head-case-bg">
                <div className="head-bg">
                    <h1>Select Workspace</h1>
                    <p>Choose your entry environment path below to initialize authentication.</p>
                </div>
                <div className="contents3-bg">
                    {cards.map((e, i)=>(
                        <Link href={e.link} key={i} className="role-bg">
                            <div className="circle-bg">
                                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d={e.d}></path></svg>
                            </div>
                            <h3>{e.h3}</h3>
                            <p>{e.p}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}