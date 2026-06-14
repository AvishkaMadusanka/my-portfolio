
import { useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { portfolioData } from './portfolioData';

type PortfolioData = typeof portfolioData;

export const AdminPanel = () => {
  const [data, setData] = useState<PortfolioData>(portfolioData);
  const [activeTab, setActiveTab] = useState('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('portfolioData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved data');
      }
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('portfolioData', JSON.stringify(data));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleExport = () => {
    // Remove icons from exported data (since they're not needed in the config file)
    const dataToExport = JSON.parse(JSON.stringify(data));
    // Remove icon fields from all sections
    if (dataToExport.skills) dataToExport.skills.forEach((s: any) => delete s.icon);
    if (dataToExport.education) dataToExport.education.forEach((e: any) => delete e.icon);
    if (dataToExport.certifications) dataToExport.certifications.forEach((c: any) => delete c.icon);
    if (dataToExport.experience) dataToExport.experience.forEach((e: any) => delete e.icon);
    if (dataToExport.socialLinks) dataToExport.socialLinks.forEach((s: any) => delete s.icon);
    
    // Copy to clipboard
    navigator.clipboard.writeText(JSON.stringify(dataToExport, null, 2)).then(() => {
      alert('Data copied to clipboard! Paste it into portfolioData.ts');
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };

  const updateField = (path: string, value: any) => {
    setData(prev => {
      const keys = path.split('.');
      const newData = JSON.parse(JSON.stringify(prev));
      let current = newData;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  const deleteItem = (section: 'skills' | 'projects' | 'education' | 'certifications', index: number) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    setData(prev => ({
      ...prev,
      skills: [...prev.skills, { name: 'New Skill', description: 'Description', level: 50, icon: ShieldCheck }]
    }));
  };

  const addProject = () => {
    setData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        title: 'New Project',
        category: 'Security' as const,
        description: 'Description',
        tech: ['Tech 1'],
        github: '',
        live: '',
        accent: '#62d6ff',
        visualLabel: 'NEW',
        image: ''
      }]
    }));
  };

  const addEducation = () => {
    setData(prev => ({
      ...prev,
      education: [...prev.education, {
        period: 'Current',
        title: 'New Education',
        institution: 'Institution',
        details: ['Detail 1'],
        icon: ShieldCheck
      }]
    }));
  };

  const addCertification = () => {
    setData(prev => ({
      ...prev,
      certifications: [...prev.certifications, {
        title: 'New Certification',
        subtitle: 'Subtitle',
        icon: ShieldCheck,
        points: ['Point 1']
      }]
    }));
  };

  return (
    <div style={{
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      color: 'var(--text-primary)',
      background: 'var(--bg)',
      minHeight: '100vh'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Portfolio Admin</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={handleExport}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'var(--panel-bg)',
              color: 'var(--text-primary)',
              border: '1px solid var(--panel-border)',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Export Data
          </button>
          <button 
            onClick={handleSave}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'linear-gradient(135deg, var(--accent-strong), var(--accent-secondary))',
              color: '#06111a',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
      {saveSuccess && <div style={{ color: 'green', marginBottom: '1rem' }}>Saved successfully!</div>}

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--panel-border)' }}>
        {['profile', 'about', 'skills', 'projects', 'education', 'certifications'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.75rem 1.5rem',
              background: activeTab === tab ? 'var(--panel-bg)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === tab ? '2px solid var(--accent-strong)' : 'none',
              color: 'var(--text-primary)',
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {activeTab === 'profile' && (
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '600px' }}>
            <h2>Profile</h2>
            {Object.entries(data.profile).map(([key, value]) => (
              <div key={key}>
                <label style={{ display: 'block', marginBottom: '0.25rem', textTransform: 'capitalize' }}>
                  {key}
                </label>
                <input
                  type="text"
                  value={value as string}
                  onChange={(e) => updateField(`profile.${key}`, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: '1px solid var(--panel-border)',
                    background: 'var(--panel-bg)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'about' && (
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '600px' }}>
            <h2>About</h2>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>Eyebrow</label>
              <input
                type="text"
                value={data.about.eyebrow}
                onChange={(e) => updateField('about.eyebrow', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid var(--panel-border)',
                  background: 'var(--panel-bg)',
                  color: 'var(--text-primary)'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>Title</label>
              <input
                type="text"
                value={data.about.title}
                onChange={(e) => updateField('about.title', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid var(--panel-border)',
                  background: 'var(--panel-bg)',
                  color: 'var(--text-primary)'
                }}
              />
            </div>
            {data.about.paragraphs.map((p, i) => (
              <div key={i}>
                <label style={{ display: 'block', marginBottom: '0.25rem' }}>
                  Paragraph {i + 1}
                </label>
                <textarea
                  value={p}
                  onChange={(e) => {
                    const newParagraphs = [...data.about.paragraphs];
                    newParagraphs[i] = e.target.value;
                    setData(prev => ({
                      ...prev,
                      about: { ...prev.about, paragraphs: newParagraphs }
                    }));
                  }}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: '1px solid var(--panel-border)',
                    background: 'var(--panel-bg)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Skills</h2>
              <button
                onClick={addSkill}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'var(--accent-strong)',
                  color: '#06111a',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Add Skill
              </button>
            </div>
            {data.skills.map((skill, i) => (
              <div key={i} style={{ background: 'var(--panel-bg)', padding: '1.5rem', borderRadius: '8px', display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => deleteItem('skills', i)}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Name</label>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => {
                      const newSkills = [...data.skills];
                      newSkills[i] = { ...skill, name: e.target.value };
                      setData(prev => ({ ...prev, skills: newSkills }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Description</label>
                  <textarea
                    value={skill.description}
                    onChange={(e) => {
                      const newSkills = [...data.skills];
                      newSkills[i] = { ...skill, description: e.target.value };
                      setData(prev => ({ ...prev, skills: newSkills }));
                    }}
                    rows={2}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Level</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={skill.level}
                    onChange={(e) => {
                      const newSkills = [...data.skills];
                      newSkills[i] = { ...skill, level: parseInt(e.target.value) };
                      setData(prev => ({ ...prev, skills: newSkills }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'projects' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Projects</h2>
              <button
                onClick={addProject}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'var(--accent-strong)',
                  color: '#06111a',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Add Project
              </button>
            </div>
            {data.projects.map((project, i) => (
              <div key={i} style={{ background: 'var(--panel-bg)', padding: '1.5rem', borderRadius: '8px', display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => deleteItem('projects', i)}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Title</label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[i] = { ...project, title: e.target.value };
                      setData(prev => ({ ...prev, projects: newProjects }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Description</label>
                  <textarea
                    value={project.description}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[i] = { ...project, description: e.target.value };
                      setData(prev => ({ ...prev, projects: newProjects }));
                    }}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem' }}>GitHub Link</label>
                    <input
                      type="text"
                      value={project.github}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[i] = { ...project, github: e.target.value };
                        setData(prev => ({ ...prev, projects: newProjects }));
                      }}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '4px',
                        border: '1px solid var(--panel-border)',
                        background: 'var(--panel-bg)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem' }}>Live Demo Link</label>
                    <input
                      type="text"
                      value={project.live}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[i] = { ...project, live: e.target.value };
                        setData(prev => ({ ...prev, projects: newProjects }));
                      }}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '4px',
                        border: '1px solid var(--panel-border)',
                        background: 'var(--panel-bg)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Image URL</label>
                  <input
                    type="text"
                    value={project.image}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[i] = { ...project, image: e.target.value };
                      setData(prev => ({ ...prev, projects: newProjects }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Tech Stack (comma separated)</label>
                  <input
                    type="text"
                    value={project.tech.join(', ')}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[i] = { ...project, tech: e.target.value.split(',').map(t => t.trim()) };
                      setData(prev => ({ ...prev, projects: newProjects }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                {project.image && (
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem' }}>Image Preview</label>
                    <img src={project.image} alt={project.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px', marginTop: '0.5rem' }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Education</h2>
              <button
                onClick={addEducation}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'var(--accent-strong)',
                  color: '#06111a',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Add Education
              </button>
            </div>
            {data.education.map((item, i) => (
              <div key={i} style={{ background: 'var(--panel-bg)', padding: '1.5rem', borderRadius: '8px', display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => deleteItem('education', i)}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Period</label>
                  <input
                    type="text"
                    value={item.period}
                    onChange={(e) => {
                      const newEducation = [...data.education];
                      newEducation[i] = { ...item, period: e.target.value };
                      setData(prev => ({ ...prev, education: newEducation }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const newEducation = [...data.education];
                      newEducation[i] = { ...item, title: e.target.value };
                      setData(prev => ({ ...prev, education: newEducation }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Details (one per line)</label>
                  <textarea
                    value={item.details.join('\n')}
                    onChange={(e) => {
                      const newEducation = [...data.education];
                      newEducation[i] = { ...item, details: e.target.value.split('\n') };
                      setData(prev => ({ ...prev, education: newEducation }));
                    }}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'certifications' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Certifications</h2>
              <button
                onClick={addCertification}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'var(--accent-strong)',
                  color: '#06111a',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Add Certification
              </button>
            </div>
            {data.certifications.map((cert, i) => (
              <div key={i} style={{ background: 'var(--panel-bg)', padding: '1.5rem', borderRadius: '8px', display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => deleteItem('certifications', i)}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Title</label>
                  <input
                    type="text"
                    value={cert.title}
                    onChange={(e) => {
                      const newCerts = [...data.certifications];
                      newCerts[i] = { ...cert, title: e.target.value };
                      setData(prev => ({ ...prev, certifications: newCerts }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Subtitle</label>
                  <input
                    type="text"
                    value={cert.subtitle}
                    onChange={(e) => {
                      const newCerts = [...data.certifications];
                      newCerts[i] = { ...cert, subtitle: e.target.value };
                      setData(prev => ({ ...prev, certifications: newCerts }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem' }}>Points (one per line)</label>
                  <textarea
                    value={cert.points.join('\n')}
                    onChange={(e) => {
                      const newCerts = [...data.certifications];
                      newCerts[i] = { ...cert, points: e.target.value.split('\n') };
                      setData(prev => ({ ...prev, certifications: newCerts }));
                    }}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--panel-border)',
                      background: 'var(--panel-bg)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

