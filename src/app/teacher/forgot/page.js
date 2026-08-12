'use client'

import { useState } from 'react'
import Link from 'next/link'
import './style.css'

export default function Forgot() {
    const [step, setStep] = useState(1) // 1: Email & Reset Code, 2: New Password
    const [emailSent, setEmailSent] = useState(false)
    const [resendCount, setResendCount] = useState(0)

    const [formData, setFormData] = useState({
        email: '',
        resetCode: '',
        newPassword: '',
        confirmNewPassword: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSendResetCode = () => {
        if (!formData.email) return
        setEmailSent(true)
        setResendCount(prev => prev + 1)
    }

    const handleVerifyCodeAndProceed = (e) => {
        e.preventDefault()
        if (!formData.resetCode) return
        setStep(2)
    }

    const handlePasswordResetSubmit = (e) => {
        e.preventDefault()
        if (formData.newPassword !== formData.confirmNewPassword) {
            alert('Passwords do not match!')
            return
        }
        console.log('Password reset data ready for backend:', formData)
        alert('Password has been successfully updated! You can now log in.')
    }

    return (
        <main>
            <div className="teacher-portal-wrapper">
                <div className="etwise-brand-tag" style={{marginBottom: '20px', fontSize: '11px', color: '#0369a1', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700}}>
                    System Framework Engineered by <span style={{color: '#f97316', fontWeight: 800}}>eTWise</span>
                </div>
                
                <div className="teacher-portal-container">
                    
                    <div className="teacher-header-box">
                        <div>
                            <h2 style={{fontSize: '18px', fontWeight: 800, margin: 0, color: '#0f172a'}}>Password Recovery</h2>
                        </div>
                        <div className="teacher-step-badge-single">
                            {step === 1 ? 'Step 1 of 2' : 'Step 2 of 2'}
                        </div>
                    </div>

                    <div className="teacher-form-body">
                        {step === 1 && (
                            <form onSubmit={handleVerifyCodeAndProceed}>
                                <div className="teacher-step-title">Reset Your Password</div>
                                <div className="teacher-step-desc">Enter your professional email to receive a secure recovery code.</div>

                                <div className="field-group">
                                    <label htmlFor="email">Professional Email Address</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="email" 
                                        className="white-input-field" 
                                        placeholder="teacher@school.com" 
                                        value={formData.email} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                {!emailSent ? (
                                    <button type="button" className="btn-teacher-verify" onClick={handleSendResetCode} disabled={!formData.email}>
                                        Send Recovery Code
                                    </button>
                                ) : (
                                    <div style={{marginBottom: '20px'}}>
                                        <div style={{fontSize: '12px', color: '#0284c7', fontWeight: 600, background: '#e0f2fe', padding: '10px 14px', borderRadius: '8px', marginBottom: '8px'}}>
                                            ✓ Recovery code sent to <strong>{formData.email}</strong> {resendCount > 1 ? `(Resent #${resendCount})` : ''}. Check your inbox.
                                        </div>
                                        <div className="resend-container">
                                            <span style={{color: '#64748b'}}>Didn't receive the email?</span>
                                            <button type="button" className="btn-resend-link" onClick={handleSendResetCode}>
                                                Resend Code
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {emailSent && (
                                    <div className="field-group" style={{animation: 'formSlideUp 0.3s ease', marginTop: '15px'}}>
                                        <label htmlFor="resetCode">Enter Recovery Code</label>
                                        <input 
                                            type="text" 
                                            id="resetCode" 
                                            name="resetCode" 
                                            className="white-input-field" 
                                            placeholder="e.g., REC-5829" 
                                            value={formData.resetCode} 
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                )}

                                <div className="teacher-actions" style={{marginTop: '24px'}}>
                                    <button type="submit" className="btn-teacher-submit" disabled={!emailSent || !formData.resetCode}>
                                        Verify & Continue
                                    </button>
                                </div>
                            </form>
                        )}

                        {step === 2 && (
                            <form onSubmit={handlePasswordResetSubmit}>
                                <div className="teacher-step-title">Create New Password</div>
                                <div className="teacher-step-desc">Enter a secure new password for your account.</div>

                                <div className="field-group">
                                    <label htmlFor="newPassword">New Security Password</label>
                                    <input 
                                        type="password" 
                                        id="newPassword" 
                                        name="newPassword" 
                                        className="white-input-field" 
                                        placeholder="••••••••••••" 
                                        value={formData.newPassword} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                <div className="field-group">
                                    <label htmlFor="confirmNewPassword">Confirm New Password</label>
                                    <input 
                                        type="password" 
                                        id="confirmNewPassword" 
                                        name="confirmNewPassword" 
                                        className="white-input-field" 
                                        placeholder="••••••••••••" 
                                        value={formData.confirmNewPassword} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                <div className="teacher-actions" style={{marginTop: '24px'}}>
                                    <button type="button" className="btn-teacher-verify" style={{background: '#f1f5f9', color: '#475569', margin: 0}} onClick={() => setStep(1)}>
                                        Back
                                    </button>
                                    <button type="submit" className="btn-teacher-submit" style={{flex: 2}}>
                                        Reset Password
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="setup-footer-links">
                            <Link href="/gerente">Remembered your password? Log In here</Link>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}