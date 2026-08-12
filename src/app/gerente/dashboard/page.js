'use client'

import { useState } from 'react'
import './style.css'
import { LuClipboardCheck, LuCloudUpload, LuFileUp, LuLayoutDashboard, LuLogOut, LuMessageSquareDiff, LuReceipt, LuSettings, LuSquareChartGantt, LuStretchHorizontal, LuSwatchBook, LuUsers, LuWallet } from 'react-icons/lu'
import { useRouter } from 'next/navigation'
import General from './general/page'
import Class from './class/page'
import Notification from './notification/page'

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('configurations')

    const [schoolProfile, setSchoolProfile] = useState({
        schoolName: 'Royal Blue International Model',
        tag: 'R',
        schoolEmail: 'admin@royalblue.gm',
        phoneNumber: '+220 422 1092',
        address: 'Kairaba Avenue, Banjul, The Gambia',
        principalName: 'Dr. Ousman Touray',
        currentSession: '2025/2026 Academic Session',
        sessionStatus: 'Active'
    })

    const handleProfileChange = (e) => {
        setSchoolProfile({ ...schoolProfile, [e.target.name]: e.target.value })
    }

    const handleSaveProfile = (e) => {
        e.preventDefault()
        alert('School profile updated successfully!')
    }
    const handleCloseSession = () => {
        if (confirm('Are you sure you want to close the current session?')) {
            setSchoolProfile({ ...schoolProfile, sessionStatus: 'Closed' })
            alert('Current session closed successfully!')
        }
    }
    const handleCreateNewSession = () => {
        const newName = prompt('Enter new session name (e.g., 2026/2027 Academic Session):')
        if (newName) {
            setSchoolProfile({
                ...schoolProfile,
                currentSession: newName,
                sessionStatus: 'Active'
            })
            alert(`New session "${newName}" created and activated successfully!`)
        }
    }
    const [currentMenu, changeMenu] = useState(0);
    const router = useRouter();
    function logout(){
        if (confirm('Your login session will be cleared!')){
            router.replace('/gerente');
        }
    }
    const sSideBar = [
        {title: 'General', icon: <LuLayoutDashboard />},
        {title: 'Teachers', icon: <LuUsers />},
        {title: 'Classrooms', icon: <LuClipboardCheck />},
        {title: 'Notifications', icon: <LuMessageSquareDiff /> },
        {title: 'Students', icon: <LuSwatchBook />},
        {title: 'Uploads Insights', icon: <LuCloudUpload /> },
        {title: 'Configurations', icon: <LuSettings /> },
      ]

    return (
        <div className="m-dashboard">

            <aside className="sidebar">
                <div className="bar-case">
                    <div className={'brand-m'}>
                        <div className="brand-icon"> M</div>
                        <span className='sub'>Panel</span>
                    </div>
                    <nav> {sSideBar.map((e, i)=> <div key={i} onClick={()=> changeMenu(i)} className={`nav-item ${currentMenu==i ? 'active' : ''}`}> {e.icon} <span>{e.title}</span></div>)} </nav>
                </div>
                <div className="logout-btn-m" onClick={logout}><LuLogOut /> <span>Logout</span></div>
            </aside>

            <main className="mgt-content">
                <div className="content-cover">
                    
                    {currentMenu == 0 ? <General /> : currentMenu == 1 ? <Class /> : <Notification /> }

                    {activeTab === 'teachers' && (
                        <div>
                            <div className="mgmt-section-header">
                                <div className="mgmt-section-title">Teachers Directory</div>
                                <div className="mgmt-section-desc">Manage academic faculty members and course allocations.</div>
                            </div>
                            <div style={{padding: '60px', textAlign: 'center', background: '#f8fafc', borderRadius: '24px', color: '#64748b', border: '2px dashed #cbd5e1', fontSize: '15px'}}>
                                Teacher tracking module is ready.
                            </div>
                        </div>
                    )}

                    {/* 3. STUDENTS */}
                    {activeTab === 'students' && (
                        <div>
                            <div className="mgmt-section-header">
                                <div className="mgmt-section-title">Students Directory</div>
                                <div className="mgmt-section-desc">Track enrolled student rosters, biodata, and statuses.</div>
                            </div>
                            <div style={{padding: '60px', textAlign: 'center', background: '#f8fafc', borderRadius: '24px', color: '#64748b', border: '2px dashed #cbd5e1', fontSize: '15px'}}>
                                Student tracking module is ready.
                            </div>
                        </div>
                    )}

                    {/* 4. CLASSES AND RESULTS */}
                    {activeTab === 'classes' && (
                        <div>
                            <div className="mgmt-section-header">
                                <div className="mgmt-section-title">Classes and Results</div>
                                <div className="mgmt-section-desc">Configure academic streams, grading standards, and term records.</div>
                            </div>
                            <div style={{padding: '60px', textAlign: 'center', background: '#f8fafc', borderRadius: '24px', color: '#64748b', border: '2px dashed #cbd5e1', fontSize: '15px'}}>
                                Classes and grade sheets module is ready.
                            </div>
                        </div>
                    )}

                    {/* 5. CONFIGURATIONS (Sessions & School Profile) */}
                    {activeTab === 'configurations' && (
                        <div>
                            <div className="mgmt-section-header">
                                <div className="mgmt-section-title">Configurations & School Profile</div>
                                <div className="mgmt-section-desc">Manage academic sessions, close old terms, and update complete institutional records.</div>
                            </div>

                            {/* Session Control Panel */}
                            <div style={{marginBottom: '40px'}}>
                                <div style={{fontSize: '13px', fontWeight: 800, color: '#1e3a8a', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px'}}>
                                    Academic Session Control
                                </div>
                                <div className="session-card-active">
                                    <div>
                                        <div style={{fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '1px'}}>Running Session</div>
                                        <div style={{fontSize: '24px', fontWeight: 900, color: '#0f172a', marginTop: '6px'}}>{schoolProfile.currentSession}</div>
                                        <div style={{fontSize: '13px', color: schoolProfile.sessionStatus === 'Active' ? '#2563eb' : '#dc2626', fontWeight: 700, marginTop: '6px'}}>
                                            Status: {schoolProfile.sessionStatus}
                                        </div>
                                    </div>
                                    <div style={{display: 'flex', gap: '14px', alignItems: 'center'}}>
                                        {schoolProfile.sessionStatus === 'Active' && (
                                            <button className="mgmt-btn-danger" onClick={handleCloseSession}>Close Old Session</button>
                                        )}
                                        <button className="mgmt-btn-primary" onClick={handleCreateNewSession}>Create New Session</button>
                                    </div>
                                </div>
                            </div>

                            {/* School Profile Edit Form */}
                            <div>
                                <div style={{fontSize: '13px', fontWeight: 800, color: '#1e3a8a', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '1px'}}>
                                    Complete Institutional Profile Records
                                </div>

                                <form onSubmit={handleSaveProfile}>
                                    <div className="mgmt-form-row">
                                        <div className="mgmt-field-group">
                                            <label htmlFor="schoolName">School Name *</label>
                                            <input type="text" id="schoolName" name="schoolName" className="mgmt-input-field" value={schoolProfile.schoolName} onChange={handleProfileChange} required />
                                        </div>
                                        <div className="mgmt-field-group">
                                            <label htmlFor="schoolEmail">School Email Address *</label>
                                            <input type="email" id="schoolEmail" name="schoolEmail" className="mgmt-input-field" value={schoolProfile.schoolEmail} onChange={handleProfileChange} required />
                                        </div>
                                    </div>

                                    <div className="mgmt-form-row">
                                        <div className="mgmt-field-group">
                                            <label htmlFor="phoneNumber">Phone Number *</label>
                                            <input type="text" id="phoneNumber" name="phoneNumber" className="mgmt-input-field" value={schoolProfile.phoneNumber} onChange={handleProfileChange} required />
                                        </div>
                                        <div className="mgmt-field-group">
                                            <label htmlFor="principalName">Principal / Administrator Name *</label>
                                            <input type="text" id="principalName" name="principalName" className="mgmt-input-field" value={schoolProfile.principalName} onChange={handleProfileChange} required />
                                        </div>
                                    </div>

                                    <div className="mgmt-field-group">
                                        <label htmlFor="address">School Physical Address *</label>
                                        <input type="text" id="address" name="address" className="mgmt-input-field" value={schoolProfile.address} onChange={handleProfileChange} required />
                                    </div>

                                    <div style={{marginTop: '40px', display: 'flex', justifyContent: 'flex-end'}}>
                                        <button type="submit" className="mgmt-btn-primary">Save Profile Changes</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* SETTINGS TAB */}
                    {activeTab === 'settings' && (
                        <div>
                            <div className="mgmt-section-header">
                                <div className="mgmt-section-title">System Settings</div>
                                <div className="mgmt-section-desc">Manage system parameters, access control keys, and integrations.</div>
                            </div>
                            <div style={{padding: '60px', textAlign: 'center', background: '#f8fafc', borderRadius: '24px', color: '#64748b', border: '2px dashed #cbd5e1', fontSize: '15px'}}>
                                Security configurations panel.
                            </div>
                        </div>
                    )}

                </div>
            </main>
        </div>
    )
}