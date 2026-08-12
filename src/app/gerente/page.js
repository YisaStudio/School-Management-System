'use client'

import Link from 'next/link'
import './style.css'
import { useRouter } from 'next/navigation'
import { BiStar } from 'react-icons/bi';
import { FcGoogle } from 'react-icons/fc';

export default function Gerente(){

    const router = useRouter();
    function login(e){
        e.preventDefault();
        router.push('/gerente/dashboard');
    }

    return(
        <main>

            {/* <div className="home-bg">
                    <div className="focused-form-envelope">

                        <div className="form-title-group">
                            <h2>Administrator Log In</h2>
                            <p>Provide your system credentials to activate workspace.</p>
                        </div>

                        <form onSubmit={login}>
                            <div className="field-group">
                                <label htmlFor="id">Identity No.</label>
                                <input
                                    type="text"
                                    id="id"
                                    className="white-input-field"
                                    placeholder='Admin ID'
                                    // value={formInput.email}
                                    // onChange={(e) => setFormInput({ ...formInput, email: e.target.value })}
                                    // disabled={loading}
                                    required
                                />
                            </div>

                            <div className="field-group">
                                <label htmlFor="password">Security Code</label>
                                <input
                                    type="password"
                                    id="password"
                                    className="white-input-field"
                                    placeholder="••••••••"
                                    // value={formInput.password}
                                    // onChange={(e) => setFormInput({ ...formInput, password: e.target.value })}
                                    // disabled={loading}
                                    required
                                />
                            </div>

                            <button type="submit" className="btn-blue-submit">Login</button>
                        </form>

                        <div className='twi'>
                            <Link href="/gerente/forgot" className="twi-btn forgot">Forget Password</Link>
                            <Link href="/gerente/create" className="twi-btn create">Create Account</Link>
                        </div>
                    </div>
                    </div> */}

            <div className='mgt-login'>
                <div className='text-sect'>
                    <div className='text-inside'>
                        <p className='come1'>Welcome Admin</p>
                        <p className='come2'>Welcome back Admin! Please enter your details</p>
                        <label htmlFor='id' className='log-label'>Admin ID</label>
                            <input type='email' name='email' placeholder='Enter your admin number' className='log-input'/>
                        <label htmlFor='password' className='log-label'>Password</label>
                            <input type='password' name='email' placeholder='••••••••••••••' className='log-input'/>
                        <div className='srow'> 
                            <label htmlFor='remember' className='rem-s'> <input type='checkbox' id='remember' className='input-s'/> Remember for 30 days</label>
                            <p className='forgot-s'>Forgot password?</p>
                        </div>
                        <div className='auth direct' onClick={login}><p>Sign in</p></div>
                        <div className='auth google'><FcGoogle size={20} /> <p>Sign in with Google</p></div>
                        <div className='under-s'>
                            <p>Don't have an account? <span>Create an account</span></p>
                            <svg viewBox='0 0 100 20' className='svg-s'>
                                <path d='M 0 10, Q 50 0, 100 10' className='path'/>
                                <path d='M 20 15, Q 50 0, 100 10' className='path'/>
                            </svg>
                        </div>
                    </div>
                </div>
                <div className='img-sect'>
                    <div className='img-case'> <img src='/arts(3).jpeg' className='img-it'/> </div>
                    <div className='text-case'>
                        <div className='text-s'>
                            <p>"We've been aiming to integrate IT into every schols of Africa and cant imagine its limit"</p>
                            <p>Yusuf O. Yisa</p>
                            <p>Founder, Catalog</p>
                            <p>Grace Digital Studio</p>
                            {[1,2,4,5,5].map((e,i)=> <BiStar key={i}/>)}
                        </div>
                    </div>
                </div>  
            </div>
        </main>
    )
}