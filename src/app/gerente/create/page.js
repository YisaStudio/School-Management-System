'use client'

import { useState } from 'react'
import Link from 'next/link'
import './style.css'
import { FiFile } from 'react-icons/fi'

export default function Create() {
    const [step, setStep] = useState(1)

    const [formData, setFormData] = useState({
        schoolName: '', maxLevels: '', totalClasses: '', totalSecretaries: '3', schoolAddress: '', 
        fullName: '', email: '', phone: '', positionTitle: '', staffId: '', academicYear: '', gradingSystem: '', currency: '',
        password: '', confirmPassword: ''
    })

    function handleChange (e){
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    function nextStep (){ 
        setStep((p) => Math.min(p + 1, 4))
    }
    function prevStep (){
        setStep((p) => Math.max(p - 1, 1))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('School & Work Identity Data ready for Node.js Backend:', formData)
        alert('Institution setup completed successfully!')
    }

    return (
        <main>
            <div className="create-mgt">
                <div className="etwise-brand-tag"> System Framework Engineered by <span>eTWise</span> </div>
                
                <div className="mgt-cont">
                    
                    <div className="mgt-header">
                        <div className="wizard-steps-indicators">
                            <div className={`wizard-step-indicator ${step === 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`} onClick={() => setStep(1)}>
                                <span className="step-number-bubble">{step > 1 ? '✓' : '1'}</span>
                                <span className="step-label-text">School Info</span>
                            </div>
                            <div className={`wizard-step-indicator ${step === 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`} onClick={() => setStep(2)}>
                                <span className="step-number-bubble">{step > 2 ? '✓' : '2'}</span>
                                <span className="step-label-text">Work Profile</span>
                            </div>
                            <div className={`wizard-step-indicator ${step === 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`} onClick={() => setStep(3)}>
                                <span className="step-number-bubble">{step > 3 ? '✓' : '3'}</span>
                                <span className="step-label-text">Config</span>
                            </div>
                            <div className={`wizard-step-indicator ${step === 4 ? 'active' : ''}`} onClick={() => setStep(4)}>
                                <span className="step-number-bubble">4</span>
                                <span className="step-label-text">Security</span>
                            </div>
                        </div>
                    </div>

                    {/* Step Content */}
                    <div className="wizard-form-body">
                        <form onSubmit={handleSubmit}>

                            {/* STEP 1: School Information */}
                            {step === 1 && (
                                <div>
                                    <div className="wizard-step-title">School Information</div>
                                    <div className="wizard-step-desc">Define your independent school entity and structural capacity.</div>

                                    <div className="field-group">
                                        <label htmlFor="schoolName">Official School Name</label>
                                        <input type="text" id="schoolName" name="schoolName" className="white-input-field" placeholder="e.g., Modern International Academy" value={formData.schoolName} onChange={handleChange} required />
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="maxLevels">Education Levels Up To</label>
                                            <select id="maxLevels" name="maxLevels" className="white-select-field" value={formData.maxLevels} onChange={handleChange} required>
                                                <option value="">Select level range</option>
                                                <option value="Primary">Primary School</option>
                                                <option value="Secondary">Secondary / High School</option>
                                                <option value="K-12">Full K-12 Setup</option>
                                            </select>
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="totalClasses">Total Classes / Rooms</label>
                                            <input type="number" id="totalClasses" name="totalClasses" className="white-input-field" placeholder="e.g., 24 rooms" value={formData.totalClasses} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="totalSecretaries">Secretary Logins Allocation</label>
                                            <select id="totalSecretaries" name="totalSecretaries" className="white-select-field" value={formData.totalSecretaries} onChange={handleChange} required>
                                                <option value="2">2 Secretary Accounts</option>
                                                <option value="3">3 Secretary Accounts</option>
                                                <option value="4">4 Secretary Accounts</option>
                                                <option value="5">5+ Secretary Accounts</option>
                                            </select>
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="schoolAddress">Physical Address / City</label>
                                            <input type="text" id="schoolAddress" name="schoolAddress" className="white-input-field" placeholder="Street, City, Country" value={formData.schoolAddress} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="field-group">
                                        <label htmlFor="schoolLogo">School Emblem / Badge Photo</label>
                                        <label className="file-upload-box">
                                            <input type="file" id="schoolLogo" accept="image/*" />
                                            <FiFile />
                                            <span className="file-upload-text"> Upload school logo or badge</span>
                                        </label>
                                    </div>

                                    <div className="wizard-actions">
                                        <button type="button" className="btn-wizard-next" onClick={nextStep}>Next Step</button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 2: Professional Identity / Work Info */}
                            {step === 2 && (
                                <div>
                                    <div className="wizard-step-title">Professional Identity</div>
                                    <div className="wizard-step-desc">Enter work credentials and administrative designation.</div>

                                    <div className="field-group">
                                        <label htmlFor="fullName">Full Name</label>
                                        <input type="text" id="fullName" name="fullName" className="white-input-field" placeholder="Dr. / Prof. John Doe" value={formData.fullName} onChange={handleChange} required />
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="email">Work Email (Backend ID)</label>
                                            <input type="email" id="email" name="email" className="white-input-field" placeholder="admin@school.com" value={formData.email} onChange={handleChange} required />
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="phone">Work Phone / Mobile</label>
                                            <input type="tel" id="phone" name="phone" className="white-input-field" placeholder="+245 900 000 000" value={formData.phone} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="form-row-grid">
                                        <div className="field-group">
                                            <label htmlFor="positionTitle">Job Title / Role</label>
                                            <input type="text" id="positionTitle" name="positionTitle" className="white-input-field" placeholder="e.g., Director / Principal" value={formData.positionTitle} onChange={handleChange} required />
                                        </div>
                                        <div className="field-group">
                                            <label htmlFor="staffId">Staff ID / Professional Card No.</label>
                                            <input type="text" id="staffId" name="staffId" className="white-input-field" placeholder="Staff ID Number" value={formData.staffId} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="wizard-actions">
                                        <button type="button" className="btn-wizard-back" onClick={prevStep}>Back</button>
                                        <button type="button" className="btn-wizard-next" onClick={nextStep}>Next Step</button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 3: Configurations */}
                            {step === 3 && (
                                <div>
                                    <div className="wizard-step-title">System Configurations</div>
                                    <div className="wizard-step-desc">Set operational standards for this specific school workspace.</div>

                                    <div className="field-group">
                                        <label htmlFor="academicYear">Current Academic Term / Year</label>
                                        <input type="text" id="academicYear" name="academicYear" className="white-input-field" placeholder="e.g., 2026 - 2027" value={formData.academicYear} onChange={handleChange} required />
                                    </div>

                                    <div className="field-group">
                                        <label htmlFor="gradingSystem">Grading Metric Standard</label>
                                        <select id="gradingSystem" name="gradingSystem" className="white-select-field" value={formData.gradingSystem} onChange={handleChange} required>
                                            <option value="">Select grading system</option>
                                            <option value="Percentage">Percentage (0 - 100%)</option>
                                            <option value="Letter">Letter Scale (A - F)</option>
                                            <option value="GPA">GPA Scale (0.0 - 4.0)</option>
                                        </select>
                                    </div>

                                    <div className="field-group">
                                        <label htmlFor="currency">Operational Currency</label>
                                        <select id="currency" name="currency" className="white-select-field" value={formData.currency} onChange={handleChange} required>
                                            <option value="">Select currency</option>
                                            <option value="XOF">XOF (CFA Franc)</option>
                                            <option value="USD">USD ($)</option>
                                            <option value="EUR">EUR (€)</option>
                                        </select>
                                    </div>

                                    <div className="wizard-actions">
                                        <button type="button" className="btn-wizard-back" onClick={prevStep}>Back</button>
                                        <button type="button" className="btn-wizard-next" onClick={nextStep}>Next Step</button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 4: Security */}
                            {step === 4 && (
                                <div>
                                    <div className="wizard-step-title">Workspace Security</div>
                                    <div className="wizard-step-desc">Establish master encryption credentials to protect your school environment.</div>

                                    <div className="field-group">
                                        <label htmlFor="password">Master Password</label>
                                        <input type="password" id="password" name="password" className="white-input-field" placeholder="••••••••••••" value={formData.password} onChange={handleChange} required />
                                    </div>

                                    <div className="field-group">
                                        <label htmlFor="confirmPassword">Confirm Password</label>
                                        <input type="password" id="confirmPassword" name="confirmPassword" className="white-input-field" placeholder="••••••••••••" value={formData.confirmPassword} onChange={handleChange} required />
                                    </div>

                                    <div className="wizard-actions">
                                        <button type="button" className="btn-wizard-back" onClick={prevStep}>Back</button>
                                        <button type="submit" className="btn-wizard-submit">Provision School Workspace</button>
                                    </div>
                                </div>
                            )}

                        </form>

                        <div className="setup-footer-links">
                            <Link href="/gerente">Already have an account? Log In</Link>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}