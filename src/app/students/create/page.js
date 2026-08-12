'use client'

import { useState } from 'react'
import Link from 'next/link'
import './style.css'

export default function CriarContaAluno() {
    const [step, setStep] = useState(1) // 1: Info Form, 2: OTP Verification, 3: Document Upload
    const [otpSent, setOtpSent] = useState(false)
    const [resendCount, setResendCount] = useState(0)
    const [imagePreview, setImagePreview] = useState(null)

    const [formData, setFormData] = useState({
        email: '',
        otpCode: '',
        image: null,
        additionalDocs: null,
        fName: '',
        lName: '',
        dateOfBirth: '',
        gender: '',
        religion: '',
        nationality: 'Gambian',
        gsnNumber: '',
        phoneNumber: '',
        homeAddress: '',
        parentName: '',
        parentPhone: '',
        parentEmail: '',
        parentOccupation: '',
        stClass: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFormData({ ...formData, [e.target.name]: file })
            if (e.target.name === 'image') {
                setImagePreview(URL.createObjectURL(file))
            }
        }
    }

    const handleSendOtp = () => {
        if (!formData.email) return
        setOtpSent(true)
        setResendCount(prev => prev + 1)
    }

    const handleInfoSubmit = (e) => {
        e.preventDefault()
        handleSendOtp()
        setStep(2)
    }

    const handleVerifyOtp = (e) => {
        e.preventDefault()
        if (!formData.otpCode) return
        setStep(3)
    }

    const handleFinalSubmit = (e) => {
        e.preventDefault()
        console.log('Student Registration Data ready for Backend:', formData)
        alert('Student account created, OTP verified, and documents uploaded successfully!')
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
                            <h2 style={{fontSize: '20px', fontWeight: 800, margin: 0, color: '#065f46'}}>Student Registration Portal</h2>
                        </div>
                        <div className="student-step-badge-single">
                            Step {step} of 3
                        </div>
                    </div>

                    <div className="student-form-body">

                        {/* STEP 1: LONG INFORMATION FORM */}
                        {step === 1 && (
                            <form onSubmit={handleInfoSubmit}>
                                <div className="student-step-title">Personal & Academic Details</div>
                                <div className="student-step-desc">Provide your core information, contact details, and school particulars below.</div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="fName">First Name *</label>
                                        <input type="text" id="fName" name="fName" className="white-input-field" placeholder="e.g., Lamin" value={formData.fName} onChange={handleChange} required />
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="lName">Last Name *</label>
                                        <input type="text" id="lName" name="lName" className="white-input-field" placeholder="e.g., Ceesay" value={formData.lName} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="field-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input type="email" id="email" name="email" className="white-input-field" placeholder="student@school.gm" value={formData.email} onChange={handleChange} required />
                                </div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="dateOfBirth">Date of Birth *</label>
                                        <input type="date" id="dateOfBirth" name="dateOfBirth" className="white-input-field" value={formData.dateOfBirth} onChange={handleChange} required />
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="gender">Gender *</label>
                                        <select id="gender" name="gender" className="white-select-field" value={formData.gender} onChange={handleChange} required>
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="religion">Religion (Christianity / Islam)</label>
                                        <select id="religion" name="religion" className="white-select-field" value={formData.religion} onChange={handleChange}>
                                            <option value="">Select Religion</option>
                                            <option value="Islam">Islam</option>
                                            <option value="Christianity">Christianity</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="nationality">Nationality</label>
                                        <input type="text" id="nationality" name="nationality" className="white-input-field" value={formData.nationality} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="gsnNumber">GSN Number (Gambia Student Number)</label>
                                        <input type="text" id="gsnNumber" name="gsnNumber" className="white-input-field" placeholder="e.g., GSN-2026-992" value={formData.gsnNumber} onChange={handleChange} />
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="stClass">Class / Grade *</label>
                                        <input type="text" id="stClass" name="stClass" className="white-input-field" placeholder="Ex: SS1, SS2, Grade 9" value={formData.stClass} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="phoneNumber">Phone Number</label>
                                        <input type="tel" id="phoneNumber" name="phoneNumber" className="white-input-field" placeholder="+220 300 0000" value={formData.phoneNumber} onChange={handleChange} />
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="homeAddress">Home Address *</label>
                                        <input type="text" id="homeAddress" name="homeAddress" className="white-input-field" placeholder="Ex: Serekunda, Brikama" value={formData.homeAddress} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div style={{margin: '28px 0 16px', fontSize: '15px', fontWeight: 800, color: '#065f46', borderTop: '2px solid #f1f5f9', paddingTop: '20px'}}>
                                    Parent / Guardian Information
                                </div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="parentName">Parent/Guardian Name *</label>
                                        <input type="text" id="parentName" name="parentName" className="white-input-field" placeholder="Full name of parent" value={formData.parentName} onChange={handleChange} required />
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="parentPhone">Parent Phone *</label>
                                        <input type="tel" id="parentPhone" name="parentPhone" className="white-input-field" placeholder="+220 700 0000" value={formData.parentPhone} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="form-row-grid">
                                    <div className="field-group">
                                        <label htmlFor="parentEmail">Parent Email</label>
                                        <input type="email" id="parentEmail" name="parentEmail" className="white-input-field" placeholder="parent@mail.com" value={formData.parentEmail} onChange={handleChange} />
                                    </div>
                                    <div className="field-group">
                                        <label htmlFor="parentOccupation">Parent Occupation</label>
                                        <input type="text" id="parentOccupation" name="parentOccupation" className="white-input-field" placeholder="e.g., Merchant, Teacher" value={formData.parentOccupation} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="student-actions">
                                    <button type="submit" className="btn-student-next">Proceed to OTP Verification</button>
                                </div>
                            </form>
                        )}

                        {/* STEP 2: OTP VERIFICATION */}
                        {step === 2 && (
                            <form onSubmit={handleVerifyOtp}>
                                <div className="student-step-title">Email OTP Verification</div>
                                <div className="student-step-desc">We have dispatched a security code to <strong>{formData.email}</strong>. Please check your inbox and input it below.</div>

                                <div style={{marginBottom: '20px'}}>
                                    <div style={{fontSize: '12px', color: '#059669', fontWeight: 600, background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '12px 16px', borderRadius: '10px', marginBottom: '10px'}}>
                                        ✓ OTP Code dispatched successfully {resendCount > 1 ? `(Resent #${resendCount})` : ''}.
                                    </div>
                                    <div className="resend-container">
                                        <span style={{color: '#64748b'}}>Didn't receive the code?</span>
                                        <button type="button" className="btn-resend-link" onClick={handleSendOtp}>
                                            Resend OTP
                                        </button>
                                    </div>
                                </div>

                                <div className="field-group" style={{marginTop: '20px'}}>
                                    <label htmlFor="otpCode">Enter OTP Code *</label>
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

                                <div className="student-actions">
                                    <button type="button" className="btn-student-back" onClick={() => setStep(1)}>Back</button>
                                    <button type="submit" className="btn-student-next" disabled={!formData.otpCode}>Verify OTP & Continue</button>
                                </div>
                            </form>
                        )}

                        {/* STEP 3: DOCUMENT UPLOAD WITH LEFT IMAGE PREVIEW */}
                        {step === 3 && (
                            <form onSubmit={handleFinalSubmit}>
                                <div className="student-step-title">Upload Documents & Photo</div>
                                <div className="student-step-desc">Upload your identification documents and passport picture. Your preview image will appear on the left.</div>

                                <div className="upload-layout-grid">
                                    {/* Left Side: Dynamic Image Preview Section */}
                                    <div className={`image-preview-box-left ${imagePreview ? 'has-image' : ''}`}>
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Student Preview" className="preview-image-tag" />
                                        ) : (
                                            <div className="upload-placeholder-text">
                                                📷 <br/>No image selected yet
                                            </div>
                                        )}
                                    </div>

                                    {/* Right Side: Upload Inputs */}
                                    <div>
                                        <div className="field-group">
                                            <label htmlFor="image">Student Passport Photo *</label>
                                            <input 
                                                type="file" 
                                                id="image" 
                                                name="image" 
                                                className="white-input-field" 
                                                accept="image/*" 
                                                onChange={handleFileChange} 
                                                required 
                                            />
                                        </div>

                                        <div className="field-group" style={{marginTop: '20px'}}>
                                            <label htmlFor="additionalDocs">School Transcripts / Certificates</label>
                                            <input 
                                                type="file" 
                                                id="additionalDocs" 
                                                name="additionalDocs" 
                                                className="white-input-field" 
                                                onChange={handleFileChange} 
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="student-actions">
                                    <button type="button" className="btn-student-back" onClick={() => setStep(2)}>Back</button>
                                    <button type="submit" className="btn-student-submit">Complete Student Registration</button>
                                </div>
                            </form>
                        )}

                        <div className="setup-footer-links">
                            <Link href="/gerente">Already registered? Log In here</Link>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}