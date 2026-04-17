import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { 
  LayoutDashboard, Users, MessageSquare, Settings, Database, 
  TrendingUp, DollarSign, Loader2, Search, Target, Share2, 
  Plus, Save, List, Eye, Trash2, Smartphone, Linkedin, Instagram,
  FileText, Activity, ShieldAlert, Cpu, CheckCircle2, AlertCircle
} from 'lucide-react';
import { SERVICES_PRICING, COMPANY_INFO } from '../constants';
import './Backoffice.css';

function Backoffice() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isAddingContent, setIsAddingContent] = useState(false);
  const [newContent, setNewContent] = useState({ title: '', category: 'Blog', body: '' });
  const [contentList, setContentList] = useState([]);
  const [saveLoading, setSaveLoading] = useState(false);
  
  // New States for expanded Bo
  const [leads, setLeads] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [projects, setProjects] = useState([]);
  const [securityLogs, setSecurityLogs] = useState([]);
  const [companySettings, setCompanySettings] = useState({ ...COMPANY_INFO });

  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate('/');
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      
      // Fetch Content
      const qCont = query(collection(db, 'content'), orderBy('createdAt', 'desc'));
      const qSnapCont = await getDocs(qCont);
      setContentList(qSnapCont.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      // Fetch Leads (CRM)
      const qLeads = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
      const qSnapLeads = await getDocs(qLeads);
      setLeads(qSnapLeads.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      // Fetch Quotes (Mock data for now, would be from db)
      setQuotes([
        { id: '1', client: 'Tech Solutions Inc', total: 4500, status: 'Enviada', services: ['n8n Integration', 'CRM Custom'] },
        { id: '2', client: 'Green Garden', total: 1200, status: 'Aceptada', services: ['Landing Page'] }
      ]);
      
      // Fetch Projects
      setProjects([
        { id: '1', client: 'Tech Solutions', name: 'Global Automation Flow', progress: 65, status: 'In Development' },
        { id: '2', client: 'Green Garden', name: 'Eco-Store Web', progress: 100, status: 'Completed' }
      ]);
      
      // Fetch Security
      setSecurityLogs([
        { id: '1', event: 'Brute Force Attempt', severity: 'medium', ip: '192.168.1.45', timestamp: new Date() },
        { id: '2', event: 'Authorized Login', severity: 'low', ip: 'Static-IP-H', timestamp: new Date() }
      ]);
    };
    fetchData();
  }, [user]);

  const handleAddContent = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    try {
      await addDoc(collection(db, 'content'), {
        ...newContent,
        author: user.displayName || user.email,
        createdAt: serverTimestamp()
      });
      setNewContent({ title: '', category: 'Blog', body: '' });
      setIsAddingContent(false);
      const q = query(collection(db, 'content'), orderBy('createdAt', 'desc'));
      const qs = await getDocs(q);
      setContentList(qs.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) { console.error(err); }
    finally { setSaveLoading(false); }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <Loader2 className="animate-spin" color="var(--admin-accent)" size={48} />
        <span>Iniciando Protocolos de Seguridad...</span>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="backoffice-page">
      <aside className="backoffice-sidebar">
        <div className="sidebar-brand">
          <div className="admin-avatar">{user.email ? user.email[0].toUpperCase() : 'A'}</div>
          <div className="admin-info">
            <span className="admin-name">{user.displayName || 'Admin Coda'}</span>
            <span className="admin-role">Strategic Control Alpha</span>
          </div>
        </div>
        
        <nav className="admin-nav">
          <TabButton id="overview" label="Mission Control" icon={<LayoutDashboard size={18}/>} active={activeTab} onClick={setActiveTab} />
          <TabButton id="content" label="Content Assets" icon={<Database size={18}/>} active={activeTab} onClick={setActiveTab} />
          <TabButton id="quotes" label="Quotation Lab" icon={<FileText size={18}/>} active={activeTab} onClick={setActiveTab} />
          <TabButton id="projects" label="Project Progress" icon={<Activity size={18}/>} active={activeTab} onClick={setActiveTab} />
          <TabButton id="communication" label="Growth Funnel" icon={<MessageSquare size={18}/>} active={activeTab} onClick={setActiveTab} />
          <TabButton id="security" label="Coda Watch (Firewall)" icon={<ShieldAlert size={18}/>} active={activeTab} onClick={setActiveTab} />
          <TabButton id="settings" label="Global Parameters" icon={<Settings size={18}/>} active={activeTab} onClick={setActiveTab} />
        </nav>

        <div className="sidebar-footer">
          <div className="server-status">
            <span>Server: NY-01</span>
            <div className="dot green"></div>
          </div>
        </div>
      </aside>

      <main className="backoffice-content">
        <header className="content-header">
          <div className="header-meta">
            <h1>Dynamic Core Operations</h1>
            <div className="header-breadcrumbs">
              <span className="breadcrumb-path">ADMIN / SYSTEM /</span>
              <span className="breadcrumb-curr">{activeTab.toUpperCase()}</span>
            </div>
          </div>
          <div className="header-ops">
            <div className="status-indicator">
              <div className="status-dot"></div>
              <span className="status-label">ALPHA OPS ACTIVE</span>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="ov" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="tab-container">
               <div className="dashboard-widgets">
                <StatCard label="Inbound Leads" value="42" change="+12%" icon={<Users/>} color="cyan" />
                <StatCard label="Active Quotations" value="12" change="$42k" icon={<FileText/>} color="orange" />
                <StatCard label="Social Velocity" value="8.5%" change="Steady" icon={<Share2/>} color="purple" />
                <StatCard label="Firewall Health" value="Secure" change="No leaks" icon={<ShieldAlert/>} color="green" />
              </div>
              
              <div className="split-grid">
                 <div className="glass-panel">
                    <div className="panel-header"><h2>System Growth Experts</h2><Cpu size={16}/></div>
                    <div className="expert-tip">
                      <p>"Las micro-automatizaciones en el funnel de ventas reducen el churn un 15%." - <strong>Consultant Insight</strong></p>
                    </div>
                    <div className="chart-representative">
                      <div className="rep-bar"><div className="fill" style={{width:'80%'}}></div><span>SEO Authority: 80%</span></div>
                      <div className="rep-bar"><div className="fill" style={{width:'45%'}}></div><span>Ads Conversion: 45%</span></div>
                    </div>
                 </div>
                 <div className="glass-panel">
                    <div className="panel-header"><h2>Project Status (Live)</h2></div>
                    <div className="project-preview-list">
                      {projects.map(p => (
                        <div key={p.id} className="p-preview-item">
                          <span>{p.name}</span>
                          <div className="p-mini-bar"><div className="p-mini-fill" style={{width: `${p.progress}%`}}></div></div>
                          <span>{p.progress}%</span>
                        </div>
                      ))}
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'content' && (
             <motion.div key="cont" initial={{opacity:0}} animate={{opacity:1}} className="tab-container">
               <div className="panel-header-btn">
                <h2>Content Factory</h2>
                <button className="btn-action-primary" onClick={() => setIsAddingContent(true)}><Plus size={16}/> New Entry</button>
               </div>
               
               {isAddingContent ? (
                 <ContentForm onCancel={() => setIsAddingContent(false)} onSubmit={handleAddContent} data={newContent} setData={setNewContent} loading={saveLoading} />
               ) : (
                 <div className="content-list-grid">
                   {contentList.map(item => (
                     <ContentCard key={item.id} item={item} />
                   ))}
                 </div>
               )}
             </motion.div>
          )}

          {activeTab === 'quotes' && (
            <motion.div key="quotes" initial={{opacity:0}} animate={{opacity:1}} className="tab-container">
               <div className="panel-header-btn">
                 <h2>Quotation Lab (Technical Pricing)</h2>
                 <button className="btn-action-primary"><Plus size={16}/> Generate Quote</button>
               </div>
               <div className="glass-panel">
                 <table className="admin-table">
                   <thead><tr><th>Client</th><th>Services</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
                   <tbody>
                     {quotes.map(q => (
                       <tr key={q.id}>
                         <td><strong>{q.client}</strong></td>
                         <td>{q.services.join(', ')}</td>
                         <td className="admin-mono">${q.total.toLocaleString()}</td>
                         <td><span className={`status-badge ${q.status === 'Aceptada' ? 'status-ok' : 'status-warn'}`}>{q.status}</span></td>
                         <td><button className="icon-btn"><Eye size={14}/></button></td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
             <motion.div key="proj" initial={{opacity:0}} animate={{opacity:1}} className="tab-container">
               <div className="glass-panel">
                 <h2>Project Momentum Tracking</h2>
                 <div className="projects-grid-vertical">
                   {projects.map(p => (
                     <div key={p.id} className="project-detail-card">
                       <div className="pd-header">
                         <h3>{p.name} <span className="admin-mono">({p.client})</span></h3>
                         <span className="p-status">{p.status}</span>
                       </div>
                       <div className="pd-progress-box">
                         <div className="pd-label">Progress Velocity: {p.progress}%</div>
                         <div className="pd-bar"><div className="pd-fill" style={{width:`${p.progress}%`}}></div></div>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div key="sec" initial={{opacity:0}} animate={{opacity:1}} className="tab-container">
               <div className="security-dashboard">
                  <div className="glass-panel sec-threats">
                    <div className="panel-header"><h2>Security Perimeter</h2><ShieldAlert size={18} color="var(--secure-green)"/></div>
                    <div className="sec-log-list">
                      {securityLogs.map(log => (
                        <div key={log.id} className={`log-item sev-${log.severity}`}>
                          <div className="log-meta">
                            {log.severity === 'critical' ? <AlertCircle size={14}/> : <CheckCircle2 size={14}/>}
                            <span>{log.event}</span>
                          </div>
                          <span className="log-ip">{log.ip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="glass-panel sec-overview">
                    <h3>Firewall Status: <span className="status-ok">ACTIVE</span></h3>
                    <p>SSL Encryption verified. No active breaches detected in the last 24h.</p>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'communication' && (
            <motion.div key="comm" initial={{opacity:0}} animate={{opacity:1}} className="tab-container">
               <div className="glass-panel">
                 <h2>Growth Funnel (Inbound CRM)</h2>
                 <div className="leads-table-container">
                   <table className="admin-table">
                     <thead>
                       <tr>
                         <th>Lead Name</th>
                         <th>Email / Contact</th>
                         <th>Interest / Origin</th>
                         <th>Source</th>
                         <th>Status</th>
                       </tr>
                     </thead>
                     <tbody>
                       {leads.length === 0 ? (
                         <tr><td colSpan={5} style={{textAlign:'center', padding:'2rem'}}>No active leads in the funnel.</td></tr>
                       ) : (
                         leads.map(lead => (
                           <tr key={lead.id}>
                             <td><strong>{lead.name || 'Anonymous'}</strong><br/><small>{lead.country || 'Unknown Location'}</small></td>
                             <td className="admin-mono">{lead.email || lead.phone || 'No Contact Info'}</td>
                             <td>{lead.interest || 'General Inquiry'}</td>
                             <td><span className="source-tag">{lead.source || 'Website'}</span></td>
                             <td><span className={`status-badge ${lead.status === 'Nuevo' ? 'status-ok' : 'status-warn'}`}>{lead.status || 'Nuevo'}</span></td>
                           </tr>
                         ))
                       )}
                     </tbody>
                   </table>
                 </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div key="set" initial={{opacity:0}} animate={{opacity:1}} className="tab-container">
               <div className="glass-panel config-panel">
                  <h2>Core Configuration Parameters</h2>
                  <form className="admin-form-split">
                    <div className="form-col">
                      <label>Public Email</label>
                      <input type="text" value={companySettings.email} onChange={e => setCompanySettings({...companySettings, email: e.target.value})} />
                      <label>Primary Contact Phone</label>
                      <input type="text" value={companySettings.phone} onChange={e => setCompanySettings({...companySettings, phone: e.target.value})} />
                    </div>
                    <div className="form-col">
                      <label>Instagram Handle</label>
                      <input type="text" value={companySettings.social.instagram} onChange={e => setCompanySettings({...companySettings, social: {...companySettings.social, instagram: e.target.value}})} />
                      <label>LinkedIn ID</label>
                      <input type="text" value={companySettings.social.linkedin} onChange={e => setCompanySettings({...companySettings, social: {...companySettings.social, linkedin: e.target.value}})} />
                    </div>
                    <button className="btn-action-primary" type="button"><Save size={16}/> Update Static Parameters</button>
                  </form>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// Helpers
function TabButton({ id, label, icon, active, onClick }) {
  return (
    <button className={`admin-nav-item ${active === id ? 'active' : ''}`} onClick={() => onClick(id)}>
      <div className="nav-accent"></div>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function StatCard({ label, value, change, icon, color }) {
  return (
    <div className="widget-card">
      <div className={`widget-icon-box ${color}`}>{icon}</div>
      <div className="widget-data">
        <span className="widget-label">{label}</span>
        <span className="widget-value">{value} <small>{change}</small></span>
      </div>
    </div>
  );
}

function ContentForm({ onCancel, onSubmit, data, setData, loading }) {
  return (
    <motion.form className="glass-panel content-form" onSubmit={onSubmit} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}}>
      <div className="form-group">
        <label>Node Header (Title)</label>
        <input type="text" value={data.title} onChange={e => setData({...data, title: e.target.value})} required />
      </div>
      <div className="form-group">
        <label>Segment (Category)</label>
        <select value={data.category} onChange={e => setData({...data, category: e.target.value})}>
          <option>Blog</option><option>Case Study</option><option>Servicio</option><option>Noticias</option>
        </select>
      </div>
      <div className="form-group">
        <label>Asset Body (MD/HTML)</label>
        <textarea rows={6} value={data.body} onChange={e => setData({...data, body: e.target.value})} required></textarea>
      </div>
      <div className="form-footer">
        <button type="button" className="btn-cancel" onClick={onCancel}>Abort</button>
        <button type="submit" className="btn-save" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" size={16}/> : <Save size={16}/>} Synchronize
        </button>
      </div>
    </motion.form>
  );
}

function ContentCard({ item }) {
  return (
    <div className="content-admin-card glass-panel">
      <div className="card-header">
        <span className="card-category">{item.category}</span>
        <span className="card-date">{item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'Draft'}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.body.substring(0, 100)}...</p>
      <div className="card-actions">
        <button className="icon-btn"><Eye size={16}/></button>
        <button className="icon-btn delete"><Trash2 size={16}/></button>
      </div>
    </div>
  );
}

export default Backoffice;
