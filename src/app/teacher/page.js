'use client'

import Link from 'next/link'
import './style.css'
import { useRouter } from 'next/navigation';

export default function Professor(){

    const router = useRouter();
    function login(e){
        e.preventDefault();
        router.push('/teacher/dashboard')
    }
    return(
        <main>
            <div className="home-bg">
            <div className="etwise-bg"> System Framework Engineered by <span>eTWise</span> </div>               
                    <div className="focused-form-envelope">

                        <div className="form-title-group">
                            <h2>Log In</h2>
                            <p>Provide your system credentials to activate workspace.</p>
                        </div>

                        <form onSubmit={login}>
                            <div className="field-group">
                                <label htmlFor="id">Staff ID No.</label>
                                <input
                                    type="text"
                                    id="id"
                                    className="white-input-field"
                                    placeholder='Enter your official staff ID'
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
                            <Link href="/teacher/forgot" className="twi-btn forgot">Forget Password</Link>
                            <Link href="/teacher/create" className="twi-btn create">Create Account</Link>
                        </div>
                    </div>
                    </div>        
        </main>
    )
}