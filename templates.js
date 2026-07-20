// ===== Resume Templates =====

window.ResumeTemplates = {
    modern: (data, customization) => {
        const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
        const primaryColor = customization.primaryColor;
        
        return `
            <div class="template-modern" style="font-family: ${customization.fontStyle}, sans-serif;">
                <!-- Header -->
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'Your Name'}</h1>
                    <p class="resume-title" style="color: ${primaryColor};">${personal.jobTitle || 'Your Job Title'}</p>
                    <div class="resume-contact">
                        ${personal.email ? `<span><i class="fas fa-envelope"></i> ${personal.email}</span>` : ''}
                        ${personal.phone ? `<span><i class="fas fa-phone"></i> ${personal.phone}</span>` : ''}
                        ${personal.location ? `<span><i class="fas fa-map-marker-alt"></i> ${personal.location}</span>` : ''}
                        ${personal.linkedin ? `<span><i class="fab fa-linkedin"></i> ${personal.linkedin}</span>` : ''}
                        ${personal.portfolio ? `<span><i class="fas fa-globe"></i> ${personal.portfolio}</span>` : ''}
                    </div>
                </div>
                
                <!-- Summary -->
                ${summary ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Professional Summary</h2>
                        <p class="resume-summary">${summary}</p>
                    </div>
                ` : ''}
                
                <!-- Experience -->
                ${experience.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Work Experience</h2>
                        ${experience.map(exp => `
                            <div class="experience-item">
                                <div style="display: flex; justify-content: space-between; align-items: start;">
                                    <div>
                                        <h3 class="item-title">${exp.position || 'Position'}</h3>
                                        <p class="item-subtitle">${exp.company || 'Company'}${exp.location ? ` • ${exp.location}` : ''}</p>
                                    </div>
                                    <p class="item-date">
                                        ${exp.startDate ? formatDate(exp.startDate) : 'Start'} - 
                                        ${exp.current ? 'Present' : (exp.endDate ? formatDate(exp.endDate) : 'End')}
                                    </p>
                                </div>
                                ${exp.description ? `
                                    <div class="item-description">
                                        ${formatDescription(exp.description)}
                                    </div>
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <!-- Education -->
                ${education.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Education</h2>
                        ${education.map(edu => `
                            <div class="education-item">
                                <div style="display: flex; justify-content: space-between; align-items: start;">
                                    <div>
                                        <h3 class="item-title">${edu.degree || 'Degree'}${edu.field ? ` in ${edu.field}` : ''}</h3>
                                        <p class="item-subtitle">${edu.school || 'School'}${edu.gpa ? ` • GPA: ${edu.gpa}` : ''}</p>
                                    </div>
                                    <p class="item-date">
                                        ${edu.startDate ? formatDate(edu.startDate) : ''} ${edu.endDate ? `- ${formatDate(edu.endDate)}` : ''}
                                    </p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <!-- Skills -->
                ${skills.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Skills</h2>
                        <div class="skills-list">
                            ${skills.map(skill => `
                                <span class="skill-item" style="background: ${hexToRgba(primaryColor, 0.1)}; color: ${primaryColor};">
                                    ${skill}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                
                <!-- Projects -->
                ${projects.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Projects</h2>
                        ${projects.map(proj => `
                            <div class="project-item">
                                <h3 class="item-title">${proj.name || 'Project Name'}${proj.role ? ` - ${proj.role}` : ''}</h3>
                                ${proj.technologies ? `<p class="item-subtitle">Technologies: ${proj.technologies}</p>` : ''}
                                ${proj.link ? `<p class="item-subtitle"><i class="fas fa-link"></i> ${proj.link}</p>` : ''}
                                ${proj.description ? `<p class="item-description">${proj.description}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <!-- Certifications -->
                ${certifications.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Certifications</h2>
                        ${certifications.map(cert => `
                            <div class="experience-item">
                                <h3 class="item-title">${cert.name || 'Certification'}</h3>
                                <p class="item-subtitle">
                                    ${cert.issuer || 'Issuer'}
                                    ${cert.date ? ` • ${formatDate(cert.date)}` : ''}
                                    ${cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
                                </p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <!-- Languages -->
                ${languages.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title" style="color: ${primaryColor};">Languages</h2>
                        <div class="skills-list">
                            ${languages.map(lang => `
                                <span class="skill-item" style="background: ${hexToRgba(primaryColor, 0.1)}; color: ${primaryColor};">
                                    ${lang.name} - ${lang.proficiency}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    },
    
    classic: (data, customization) => {
        const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
        
        return `
            <div class="template-classic" style="font-family: ${customization.fontStyle}, sans-serif;">
                <!-- Header -->
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'Your Name'}</h1>
                    <div class="resume-contact">
                        ${personal.email ? `<div>${personal.email}</div>` : ''}
                        ${personal.phone ? `<div>${personal.phone}</div>` : ''}
                        ${personal.location ? `<div>${personal.location}</div>` : ''}
                        ${personal.linkedin ? `<div>${personal.linkedin}</div>` : ''}
                        ${personal.portfolio ? `<div>${personal.portfolio}</div>` : ''}
                    </div>
                </div>
                
                ${summary ? `
                    <div class="resume-section">
                        <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
                        <p class="resume-summary">${summary}</p>
                    </div>
                ` : ''}
                
                ${experience.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">WORK EXPERIENCE</h2>
                        ${experience.map(exp => `
                            <div class="experience-item">
                                <div style="display: flex; justify-content: space-between;">
                                    <h3 class="item-title">${exp.position || 'Position'}</h3>
                                    <span class="item-date">
                                        ${exp.startDate ? formatDate(exp.startDate) : 'Start'} - 
                                        ${exp.current ? 'Present' : (exp.endDate ? formatDate(exp.endDate) : 'End')}
                                    </span>
                                </div>
                                <p class="item-subtitle">${exp.company || 'Company'}${exp.location ? `, ${exp.location}` : ''}</p>
                                ${exp.description ? `<div class="item-description">${formatDescription(exp.description)}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${education.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">EDUCATION</h2>
                        ${education.map(edu => `
                            <div class="education-item">
                                <div style="display: flex; justify-content: space-between;">
                                    <h3 class="item-title">${edu.degree || 'Degree'}${edu.field ? ` in ${edu.field}` : ''}</h3>
                                    <span class="item-date">
                                        ${edu.startDate ? formatDate(edu.startDate) : ''} ${edu.endDate ? `- ${formatDate(edu.endDate)}` : ''}
                                    </span>
                                </div>
                                <p class="item-subtitle">${edu.school || 'School'}${edu.gpa ? ` • GPA: ${edu.gpa}` : ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${skills.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">SKILLS</h2>
                        <p>${skills.join(' • ')}</p>
                    </div>
                ` : ''}
                
                ${projects.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">PROJECTS</h2>
                        ${projects.map(proj => `
                            <div class="project-item">
                                <h3 class="item-title">${proj.name || 'Project Name'}</h3>
                                ${proj.technologies ? `<p class="item-subtitle">${proj.technologies}</p>` : ''}
                                ${proj.description ? `<p class="item-description">${proj.description}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${certifications.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">CERTIFICATIONS</h2>
                        ${certifications.map(cert => `
                            <div>${cert.name}${cert.issuer ? ` - ${cert.issuer}` : ''}${cert.date ? ` (${formatDate(cert.date)})` : ''}</div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${languages.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">LANGUAGES</h2>
                        <p>${languages.map(lang => `${lang.name} (${lang.proficiency})`).join(' • ')}</p>
                    </div>
                ` : ''}
            </div>
        `;
    },
    
    creative: (data, customization) => {
        const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
        const primaryColor = customization.primaryColor;
        
        return `
            <div class="template-creative" style="font-family: ${customization.fontStyle}, sans-serif;">
                <!-- Sidebar -->
                <div class="sidebar-section" style="background: linear-gradient(135deg, ${primaryColor}, ${adjustColor(primaryColor, -30)});">
                    <h1 class="resume-name">${personal.fullName || 'Your Name'}</h1>
                    <p style="font-size: 1rem; margin-bottom: 1.5rem; opacity: 0.9;">${personal.jobTitle || 'Your Job Title'}</p>
                    
                    <div style="font-size: 0.875rem; line-height: 1.8;">
                        ${personal.email ? `<div style="margin-bottom: 0.5rem;"><i class="fas fa-envelope"></i> ${personal.email}</div>` : ''}
                        ${personal.phone ? `<div style="margin-bottom: 0.5rem;"><i class="fas fa-phone"></i> ${personal.phone}</div>` : ''}
                        ${personal.location ? `<div style="margin-bottom: 0.5rem;"><i class="fas fa-map-marker-alt"></i> ${personal.location}</div>` : ''}
                        ${personal.linkedin ? `<div style="margin-bottom: 0.5rem;"><i class="fab fa-linkedin"></i> ${personal.linkedin}</div>` : ''}
                        ${personal.portfolio ? `<div style="margin-bottom: 0.5rem;"><i class="fas fa-globe"></i> ${personal.portfolio}</div>` : ''}
                    </div>
                    
                    ${skills.length > 0 ? `
                        <h2 class="section-title">SKILLS</h2>
                        <div style="font-size: 0.875rem;">
                            ${skills.map(skill => `<div style="margin-bottom: 0.5rem;">• ${skill}</div>`).join('')}
                        </div>
                    ` : ''}
                    
                    ${languages.length > 0 ? `
                        <h2 class="section-title">LANGUAGES</h2>
                        <div style="font-size: 0.875rem;">
                            ${languages.map(lang => `<div style="margin-bottom: 0.5rem;">${lang.name} - ${lang.proficiency}</div>`).join('')}
                        </div>
                    ` : ''}
                </div>
                
                <!-- Main Content -->
                <div class="main-section">
                    ${summary ? `
                        <div class="resume-section">
                            <h2 class="section-title" style="color: ${primaryColor};">ABOUT ME</h2>
                            <p class="resume-summary">${summary}</p>
                        </div>
                    ` : ''}
                    
                    ${experience.length > 0 ? `
                        <div class="resume-section">
                            <h2 class="section-title" style="color: ${primaryColor};">EXPERIENCE</h2>
                            ${experience.map(exp => `
                                <div class="experience-item">
                                    <h3 class="item-title">${exp.position || 'Position'}</h3>
                                    <p class="item-subtitle">${exp.company || 'Company'} | ${exp.startDate ? formatDate(exp.startDate) : 'Start'} - ${exp.current ? 'Present' : (exp.endDate ? formatDate(exp.endDate) : 'End')}</p>
                                    ${exp.description ? `<div class="item-description">${formatDescription(exp.description)}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${education.length > 0 ? `
                        <div class="resume-section">
                            <h2 class="section-title" style="color: ${primaryColor};">EDUCATION</h2>
                            ${education.map(edu => `
                                <div class="education-item">
                                    <h3 class="item-title">${edu.degree || 'Degree'}${edu.field ? ` in ${edu.field}` : ''}</h3>
                                    <p class="item-subtitle">${edu.school || 'School'} | ${edu.startDate ? formatDate(edu.startDate) : ''} ${edu.endDate ? `- ${formatDate(edu.endDate)}` : ''}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${projects.length > 0 ? `
                        <div class="resume-section">
                            <h2 class="section-title" style="color: ${primaryColor};">PROJECTS</h2>
                            ${projects.map(proj => `
                                <div class="project-item">
                                    <h3 class="item-title">${proj.name || 'Project Name'}</h3>
                                    ${proj.description ? `<p class="item-description">${proj.description}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${certifications.length > 0 ? `
                        <div class="resume-section">
                            <h2 class="section-title" style="color: ${primaryColor};">CERTIFICATIONS</h2>
                            ${certifications.map(cert => `
                                <div style="margin-bottom: 0.5rem;">${cert.name}${cert.issuer ? ` - ${cert.issuer}` : ''}</div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    },
    
    minimal: (data, customization) => {
        const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
        
        return `
            <div class="template-minimal" style="font-family: ${customization.fontStyle}, serif;">
                <h1 class="resume-name">${personal.fullName || 'Your Name'}</h1>
                <p style="font-size: 1.125rem; color: #64748b; margin-bottom: 0.5rem;">${personal.jobTitle || 'Your Job Title'}</p>
                <p style="font-size: 0.875rem; color: #94a3b8; margin-bottom: 2rem;">
                    ${[personal.email, personal.phone, personal.location].filter(Boolean).join(' • ')}
                </p>
                
                ${summary ? `
                    <div class="resume-section">
                        <p class="resume-summary" style="font-size: 0.95rem; line-height: 1.7;">${summary}</p>
                    </div>
                ` : ''}
                
                ${experience.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">Experience</h2>
                        ${experience.map(exp => `
                            <div class="experience-item">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                    <h3 class="item-title" style="font-size: 1.05rem;">${exp.position || 'Position'}</h3>
                                    <span class="item-date" style="font-size: 0.875rem;">
                                        ${exp.startDate ? formatDate(exp.startDate) : ''} - ${exp.current ? 'Present' : (exp.endDate ? formatDate(exp.endDate) : '')}
                                    </span>
                                </div>
                                <p class="item-subtitle" style="font-size: 0.95rem; font-style: italic; color: #64748b;">${exp.company || 'Company'}</p>
                                ${exp.description ? `<div class="item-description" style="font-size: 0.9rem; margin-top: 0.5rem;">${formatDescription(exp.description)}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${education.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">Education</h2>
                        ${education.map(edu => `
                            <div class="education-item">
                                <h3 class="item-title" style="font-size: 1.05rem;">${edu.degree || 'Degree'}${edu.field ? ` in ${edu.field}` : ''}</h3>
                                <p class="item-subtitle" style="font-size: 0.95rem; font-style: italic; color: #64748b;">${edu.school || 'School'}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${skills.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">Skills</h2>
                        <p style="font-size: 0.9rem;">${skills.join(', ')}</p>
                    </div>
                ` : ''}
                
                ${projects.length > 0 ? `
                    <div class="resume-section">
                        <h2 class="section-title">Projects</h2>
                        ${projects.map(proj => `
                            <div class="project-item">
                                <h3 class="item-title" style="font-size: 1.05rem;">${proj.name || 'Project Name'}</h3>
                                ${proj.description ? `<p class="item-description" style="font-size: 0.9rem;">${proj.description}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }
};

// Helper functions
function formatDate(dateString) {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(month) - 1]} ${year}`;
}

function formatDescription(description) {
    if (!description) return '';
    
    // Check if description contains bullet points
    if (description.includes('\n-') || description.includes('\n•')) {
        const lines = description.split('\n').filter(line => line.trim());
        return '<ul>' + lines.map(line => {
            const cleaned = line.trim().replace(/^[-•]\s*/, '');
            return cleaned ? `<li>${cleaned}</li>` : '';
        }).join('') + '</ul>';
    }
    
    return `<p>${description}</p>`;
}

function hexToRgba(hex, alpha = 1) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function adjustColor(hex, amount) {
    const num = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}
