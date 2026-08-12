'use client'

import { useState } from 'react'
import Link from 'next/link'
import './style.css'

export default function CriarContaProfessor() {
    const [step, setStep] = useState(1)
    const [emailSent, setEmailSent] = useState(false)
    const [resendCount, setResendCount] = useState(0)

    const [formData, setFormData] = useState({
        email: '',
        verificationId: '',
        fullName: '',
        phone: '',
        degreeLevel: '',
        majorSubject: '',
        university: '',
        graduationYear: '',
        schoolName: '',
        assignedClass: '',
        teachingSubject: '',
        password: '',
        confirmPassword: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSendEmailVerification = () => {
        if (!formData.email) return
        setEmailSent(true)
        setResendCount(prev => prev + 1)
    }

    const nextStep = () => setStep((prev) => Math.min(prev + 1, 4))
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Teacher Registration Data ready for Node.js Backend:', formData)
        alert('Teacher account and classroom allocation created successfully!')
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
                            <h2 style={{fontSize: '18px', fontWeight: 800, margin: 0, color: '#0f172a'}}>Teacher Account Portal</h2>
                        </div>
                        <div className="teacher-step-badge-single">
                            Step {step} of 4
                        </div>
                    </div>

                    <div className="teacher-form-body">
                        <form onSubmit={handleSubmit}>

                            {step === 1 && (
                                <div>
                                    <div className="teacher-step-title">Email Verification & ID</div>
                                    <div className="teacher-step-desc">Enter your professional email, request your verification ID, and input it below once received.</div>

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
                                        <button type="button" className="btn-teacher-verify" onClick={handleSendEmailVerification} disabled={!formData.email}>
                                            Send ID to Email
                                        </button>
                                    ) : (
                                        <div style={{marginBottom: '20px'}}>
                                            <div style={{fontSize: '12px', color: '#0284c7', fontWeight: 600, background: '#e0f2fe', padding: '10px 14px', borderRadius: '8px', marginBottom: '8px'}}>
                                                ✓ Verification ID sent to <strong>{formData.email}</strong> {resendCount > 1 ? `(Resent #${resendCount})` : ''}. Check your inbox.
                                            </div>
                                            <div className="resend-container">
                                                <span style={{color: '#64748b'}}>Didn't receive the email?</span>
                                                <button type="button" className="btn-resend-link" onClick={handleSendEmailVerification}>
                                                    Resend Code
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {emailSent && (
                                        <div className="field-group" style={{animation: 'formSlideUp 0.3s ease'}}>
                                            <label htmlFor="verificationId">Enter Verification ID</label>
                                            <input 
                                                type="text" 
                                                id="verificationId" 
                                                name="verificationId" 
                                                className="white-input-field" 
                                                placeholder="e.g., TCH-9482" 
                                                value={formData.verificationId} 
                                                onChange={handleChange} 
                                                required 
                                            />
                                        </div>
                                    )}

                                    <div className="teacher-actions">
                                        <button type="button" className="btn-teacher-next" onClick={nextStep} disabled={!emailSent || !formData.verificationId}>Next Step</button>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div>
                                    <div className="teacher-step-title">Personal Information</div>
                                    <div className="teacher-step-desc">Provide your basic identification details.</div>

                                    <div className="field-group">
                                        <label htmlFor="fullName">Full Name</label>
                                        <input type="text" id="fullName" name="fullName" className="white-input-field" placeholder="Prof. Jane Smith" value={formData.fullName} onChange={handleChange} required />
                                    </div>

                                    <div className="field-group">
                                        <label htmlFor="phone">Phone / Mobile Number</label>
                                        <input type="tel" id="phone" name="phone" className="white-input-field" placeholder="+245 900 000 000" value={formData.phone} onChange={handleChange} required />
                                    </div>

                                    <div className="teacher-actions">
                                        <button type="button" className="btn-teacher-back" onClick={prevStep}>Back</button>
                                        <button type="button" className="btn-teacher-next" onClick={nextStep}>Next Step</button>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div>
                                    <div className="teacher-step-title">Educational Background</div>
                                    <div className="teacher-step-desc">Share your academic qualifications.</div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="degreeLevel">Highest Degree</label>
                                            <select id="degreeLevel" name="degreeLevel" className="white-select-field" value={formData.degreeLevel} onChange={handleChange} required>
                                                <option value="">Select degree level</option>
                                                <option value="Bachelor">Bachelor Degree</option>
                                                <option value="Master">Master Degree</option>
                                                <option value="Doctorate">Doctorate / PhD</option>
                                            </select>
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="majorSubject">Major / Specialization</label>
                                            <input type="text" id="majorSubject" name="majorSubject" className="white-input-field" placeholder="e.g., Mathematics" value={formData.majorSubject} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="university">University / Institution</label>
                                            <input type="text" id="university" name="university" className="white-input-field" placeholder="University Name" value={formData.university} onChange={handleChange} required />
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="graduationYear">Graduation Year</label>
                                            <input type="number" id="graduationYear" name="graduationYear" className="white-input-field" placeholder="e.g., 2018" value={formData.graduationYear} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="teacher-actions">
                                        <button type="button" className="btn-teacher-back" onClick={prevStep}>Back</button>
                                        <button type="button" className="btn-teacher-next" onClick={nextStep}>Next Step</button>
                                    </div>
                                </div>
                            )}

                            {step === 4 && (
                                <div>
                                    <div className="teacher-step-title">School, Class & Security Code</div>
                                    <div className="teacher-step-desc">Select your teaching facility, classroom allocation, and secure passcode.</div>

                                    <div className="field-group">
                                        <label htmlFor="schoolName">Assigned School Name</label>
                                        <input type="text" id="schoolName" name="schoolName" className="white-input-field" placeholder="e.g., Modern International Academy" value={formData.schoolName} onChange={handleChange} required />
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="assignedClass">Assigned Class / Grade</label>
                                            <input type="text" id="assignedClass" name="assignedClass" className="white-input-field" placeholder="e.g., Grade 10 - Section A" value={formData.assignedClass} onChange={handleChange} required />
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="teachingSubject">Primary Teaching Subject</label>
                                            <input type="text" id="teachingSubject" name="teachingSubject" className="white-input-field" placeholder="e.g., Advanced Algebra" value={formData.teachingSubject} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="password">Security Password</label>
                                            <input type="password" id="password" name="password" className="white-input-field" placeholder="••••••••••••" value={formData.password} onChange={handleChange} required />
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="confirmPassword">Confirm Password</label>
                                            <input type="password" id="confirmPassword" name="confirmPassword" className="white-input-field" placeholder="••••••••••••" value={formData.confirmPassword} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="teacher-actions">
                                        <button type="button" className="btn-teacher-back" onClick={prevStep}>Back</button>
                                        <button type="submit" className="btn-teacher-submit">Complete Registration</button>
                                    </div>
                                </div>
                            )}

                        </form>

                        <div className="setup-footer-links">
                            <Link href="/gerente">Already registered? Log In here</Link>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}