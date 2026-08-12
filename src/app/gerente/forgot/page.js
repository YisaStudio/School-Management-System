'use client'

import { useState } from 'react'
import Link from 'next/link'
import './style.css'

export default function Forgot() {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Password recovery requested for email (Node.js Backend ID):', email)
        setSubmitted(true)
    }

    return (
        <main>
            <div className="forgot-password-wrapper">
                <div className="etwise-brand-tag"> System Framework Engineered by <span>eTWise</span> </div>
                
                <div className="forgot-password-container">
                    <div className="forgot-header-group">
                        <h2>Reset Workspace Password</h2>
                        <p>Enter your administrator email address. We will send you instructions to recover your school workspace access.</p>
                    </div>

                    {!submitted ? (
                        <form onSubmit={handleSubmit}>
                            <div className="field-group">
                                <label htmlFor="email">Administrator Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="white-input-field"
                                    placeholder="admin@school.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="forgot-actions">
                                <button type="submit" className="btn-forgot-submit">Send Recovery Instructions</button>
                                <Link href="/gerente" className="btn-forgot-back">Back to Log In</Link>
                            </div>
                        </form>
                    ) : (
                        <div>
                            <div className="canvas-alert" style={{ marginBottom: '24px', background: '#ecfdf5', borderColor: '#d1fae5', color: '#065f46' }}>
                                Recovery instructions have been sent to <strong>{email}</strong>. Please check your inbox.
                            </div>
                            <div className="forgot-actions">
                                <Link href="/gerente" className="btn-forgot-back" style={{ background: '#0066ff', color: '#ffffff', textAlign: 'center' }}>Return to Log In</Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}