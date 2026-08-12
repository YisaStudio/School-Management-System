'use client'

import { useState } from 'react'
import Link from 'next/link'
import './style.css'

export default function Forgot() {
    const [step, setStep] = useState(1) // 1: Email & Recovery OTP, 2: New Password
    const [otpSent, setOtpSent] = useState(false)
    const [resendCount, setResendCount] = useState(0)

    const [formData, setFormData] = useState({
        email: '',
        otpCode: '',
        newPassword: '',
        confirmNewPassword: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSendResetOtp = () => {
        if (!formData.email) return
        setOtpSent(true)
        setResendCount(prev => prev + 1)
    }

    const handleVerifyOtpAndProceed = (e) => {
        e.preventDefault()
        if (!formData.otpCode) return
        setStep(2)
    }

    const handlePasswordResetSubmit = (e) => {
        e.preventDefault()
        if (formData.newPassword !== formData.confirmNewPassword) {
            alert('Passwords do not match!')
            return
        }
        console.log('Student password reset data ready for backend:', formData)
        alert('Student password has been successfully updated! You can now log in.')
    }

    return (
        <main>
            <div className="student-portal-wrapper">
                <div className="etwise-brand-tag" style={{marginBottom: '20px', fontSize: '11px', color: '#047857', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700}}>
                    System Framework Engineered by <span style={{color: '#f97316', fontWeight: 800}}>eTWise</span>
                </div>
                
                <div className="student-portal-container">
                    
                    <div className="student-header-box">
                        <div>
                            <h2 style={{fontSize: '20px', fontWeight: 800, margin: 0, color: '#065f46'}}>Student Password Recovery</h2>
                        </div>
                        <div className="student-step-badge-single">
                            {step === 1 ? 'Step 1 of 2' : 'Step 2 of 2'}
                        </div>
                    </div>

                    <div className="student-form-body">
                        {step === 1 && (
                            <form onSubmit={handleVerifyOtpAndProceed}>
                                <div className="student-step-title">Reset Your Password</div>
                                <div className="student-step-desc">Enter your registered student email address to receive a secure recovery OTP code.</div>

                                <div className="field-group">
                                    <label htmlFor="email">Student Email Address *</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="email" 
                                        className="white-input-field" 
                                        placeholder="student@school.gm" 
                                        value={formData.email} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                {!otpSent ? (
                                    <button type="button" className="btn-student-verify" onClick={handleSendResetOtp} disabled={!formData.email}>
                                        Send Recovery OTP
                                    </button>
                                ) : (
                                    <div style={{marginBottom: '20px'}}>
                                        <div style={{fontSize: '12px', color: '#059669', fontWeight: 600, background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '12px 16px', borderRadius: '10px', marginBottom: '10px'}}>
                                            ✓ Recovery OTP sent to <strong>{formData.email}</strong> {resendCount > 1 ? `(Resent #${resendCount})` : ''}. Check your inbox.
                                        </div>
                                        <div className="resend-container">
                                            <span style={{color: '#64748b'}}>Didn't receive the email?</span>
                                            <button type="button" className="btn-resend-link" onClick={handleSendResetOtp}>
                                                Resend OTP
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {otpSent && (
                                    <div className="field-group" style={{marginTop: '20px'}}>
                                        <label htmlFor="otpCode">Enter Recovery OTP Code *</label>
                                        <input 
                                            type="text" 
                                            id="otpCode" 
                                            name="otpCode" 
                                            className="white-input-field" 
                                            placeholder="e.g., 583920" 
                                            value={formData.otpCode} 
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                )}

                                <div className="student-actions" style={{marginTop: '24px'}}>
                                    <button type="submit" className="btn-student-submit" disabled={!otpSent || !formData.otpCode}>
                                        Verify OTP & Continue
                                    </button>
                                </div>
                            </form>
                        )}

                        {step === 2 && (
                            <form onSubmit={handlePasswordResetSubmit}>
                                <div className="student-step-title">Create New Password</div>
                                <div className="student-step-desc">Enter and confirm a secure new password for your student portal account.</div>

                                <div className="field-group">
                                    <label htmlFor="newPassword">New Security Password *</label>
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
                                    <label htmlFor="confirmNewPassword">Confirm New Password *</label>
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

                                <div className="student-actions" style={{marginTop: '24px'}}>
                                    <button type="button" className="btn-student-verify" style={{background: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0', margin: 0}} onClick={() => setStep(1)}>
                                        Back
                                    </button>
                                    <button type="submit" className="btn-student-submit" style={{flex: 2}}>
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