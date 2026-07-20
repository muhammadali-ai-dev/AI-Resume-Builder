// ===== Resume Builder Main Application =====

class ResumeBuilder {
    constructor() {
        this.resumeData = {
            personal: {
                fullName: '',
                jobTitle: '',
                email: '',
                phone: '',
                linkedin: '',
                portfolio: '',
                location: ''
            },
            summary: '',
            experience: [],
            education: [],
            skills: [],
            projects: [],
            certifications: [],
            languages: []
        };
        
        this.currentTemplate = 'modern';
        this.customization = {
            fontStyle: 'Inter',
            primaryColor: '#3b82f6'
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupSortable();
        this.loadFromLocalStorage();
        this.updatePreview();
        this.calculateScore();
    }
    
    setupEventListeners() {
        // Personal Information
        const personalFields = ['fullName', 'jobTitle', 'email', 'phone', 'linkedin', 'portfolio', 'location'];
        personalFields.forEach(field => {
            const element = document.getElementById(field);
            if (element) {
                element.addEventListener('input', (e) => {
                    this.resumeData.personal[field] = e.target.value;
                    this.updatePreview();
                    this.calculateScore();
                    this.autoSave();
                });
            }
        });
        
        // Summary
        const summaryField = document.getElementById('summary');
        if (summaryField) {
            summaryField.addEventListener('input', (e) => {
                this.resumeData.summary = e.target.value;
                this.updatePreview();
                this.calculateScore();
                this.autoSave();
            });
        }
        
        // Skills
        const skillInput = document.getElementById('skillInput');
        if (skillInput) {
            skillInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                    e.preventDefault();
                    this.addSkill(e.target.value.trim());
                    e.target.value = '';
                }
            });
        }
        
        // Add buttons
        document.getElementById('addExperience')?.addEventListener('click', () => this.addExperience());
        document.getElementById('addEducation')?.addEventListener('click', () => this.addEducation());
        document.getElementById('addProject')?.addEventListener('click', () => this.addProject());
        document.getElementById('addCertification')?.addEventListener('click', () => this.addCertification());
        document.getElementById('addLanguage')?.addEventListener('click', () => this.addLanguage());
        
        // Template selection
        document.querySelectorAll('.template-card').forEach(card => {
            card.addEventListener('click', (e) => {
                document.querySelectorAll('.template-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.currentTemplate = card.dataset.template;
                this.updatePreview();
            });
        });
        
        // Customization
        document.getElementById('fontStyle')?.addEventListener('change', (e) => {
            this.customization.fontStyle = e.target.value;
            this.updatePreview();
        });
        
        document.getElementById('primaryColor')?.addEventListener('change', (e) => {
            this.customization.primaryColor = e.target.value;
            document.documentElement.style.setProperty('--primary-color', e.target.value);
            this.updatePreview();
        });
        
        // Section toggles
        document.querySelectorAll('.section-toggle').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const section = toggle.closest('.editor-section');
                section.classList.toggle('collapsed');
            });
        });
        
        // Tips panel
        document.getElementById('tipsToggle')?.addEventListener('click', () => {
            document.getElementById('tipsPanel').classList.toggle('active');
        });
        
        document.getElementById('closeTips')?.addEventListener('click', () => {
            document.getElementById('tipsPanel').classList.remove('active');
        });
        
        // Download PDF
        document.getElementById('downloadPDF')?.addEventListener('click', () => {
            this.downloadPDF();
        });
        
        // Save resume
        document.getElementById('saveResume')?.addEventListener('click', () => {
            this.saveResume();
        });
        
        // Auth modal
        document.getElementById('loginBtn')?.addEventListener('click', () => {
            this.showAuthModal('login');
        });
        
        document.getElementById('signupBtn')?.addEventListener('click', () => {
            this.showAuthModal('signup');
        });
        
        document.getElementById('closeModal')?.addEventListener('click', () => {
            document.getElementById('authModal').classList.remove('active');
        });
        
        document.getElementById('authSwitchLink')?.addEventListener('click', (e) => {
            e.preventDefault();
            const isLogin = document.getElementById('authTitle').textContent === 'Login';
            this.showAuthModal(isLogin ? 'signup' : 'login');
        });
        
        // AI buttons
        document.querySelectorAll('.btn-ai').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.dataset.aiAction;
                this.triggerAI(action);
            });
        });
    }
    
    setupSortable() {
        // Make sections draggable for reordering
        const editorContent = document.getElementById('editorContent');
        if (editorContent && typeof Sortable !== 'undefined') {
            new Sortable(editorContent, {
                animation: 150,
                handle: '.section-header',
                ghostClass: 'sortable-ghost'
            });
        }
    }
    
    addSkill(skill) {
        if (!this.resumeData.skills.includes(skill)) {
            this.resumeData.skills.push(skill);
            this.renderSkills();
            this.updatePreview();
            this.calculateScore();
            this.autoSave();
        }
    }
    
    removeSkill(skill) {
        this.resumeData.skills = this.resumeData.skills.filter(s => s !== skill);
        this.renderSkills();
        this.updatePreview();
        this.calculateScore();
        this.autoSave();
    }
    
    renderSkills() {
        const skillsList = document.getElementById('skillsList');
        if (!skillsList) return;
        
        skillsList.innerHTML = this.resumeData.skills.map(skill => `
            <div class="skill-tag">
                <span>${skill}</span>
                <button onclick="resumeBuilder.removeSkill('${skill}')">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
    
    addExperience() {
        const id = Date.now();
        const experience = {
            id,
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: ''
        };
        
        this.resumeData.experience.push(experience);
        this.renderExperience();
    }
    
    renderExperience() {
        const list = document.getElementById('experienceList');
        if (!list) return;
        
        list.innerHTML = this.resumeData.experience.map(exp => `
            <div class="item-card" data-id="${exp.id}">
                <div class="item-header">
                    <h4>Experience</h4>
                    <div class="item-actions">
                        <button class="btn-delete" onclick="resumeBuilder.removeItem('experience', ${exp.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Company *</label>
                        <input type="text" value="${exp.company}" 
                            onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'company', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Position *</label>
                        <input type="text" value="${exp.position}"
                            onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'position', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" value="${exp.location}"
                            onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'location', this.value)">
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" ${exp.current ? 'checked' : ''}
                                onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'current', this.checked)">
                            Currently working here
                        </label>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Start Date</label>
                        <input type="month" value="${exp.startDate}"
                            onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'startDate', this.value)">
                    </div>
                    <div class="form-group">
                        <label>End Date</label>
                        <input type="month" value="${exp.endDate}" ${exp.current ? 'disabled' : ''}
                            onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'endDate', this.value)">
                    </div>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea rows="4" onchange="resumeBuilder.updateItem('experience', ${exp.id}, 'description', this.value)">${exp.description}</textarea>
                    <button class="btn-ai" onclick="resumeBuilder.enhanceDescription('experience', ${exp.id})">
                        <i class="fas fa-magic"></i> AI Enhance
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    addEducation() {
        const id = Date.now();
        const education = {
            id,
            school: '',
            degree: '',
            field: '',
            location: '',
            startDate: '',
            endDate: '',
            gpa: '',
            description: ''
        };
        
        this.resumeData.education.push(education);
        this.renderEducation();
    }
    
    renderEducation() {
        const list = document.getElementById('educationList');
        if (!list) return;
        
        list.innerHTML = this.resumeData.education.map(edu => `
            <div class="item-card" data-id="${edu.id}">
                <div class="item-header">
                    <h4>Education</h4>
                    <div class="item-actions">
                        <button class="btn-delete" onclick="resumeBuilder.removeItem('education', ${edu.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>School/University *</label>
                        <input type="text" value="${edu.school}"
                            onchange="resumeBuilder.updateItem('education', ${edu.id}, 'school', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Degree *</label>
                        <input type="text" value="${edu.degree}"
                            onchange="resumeBuilder.updateItem('education', ${edu.id}, 'degree', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Field of Study</label>
                        <input type="text" value="${edu.field}"
                            onchange="resumeBuilder.updateItem('education', ${edu.id}, 'field', this.value)">
                    </div>
                    <div class="form-group">
                        <label>GPA</label>
                        <input type="text" value="${edu.gpa}"
                            onchange="resumeBuilder.updateItem('education', ${edu.id}, 'gpa', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Start Date</label>
                        <input type="month" value="${edu.startDate}"
                            onchange="resumeBuilder.updateItem('education', ${edu.id}, 'startDate', this.value)">
                    </div>
                    <div class="form-group">
                        <label>End Date</label>
                        <input type="month" value="${edu.endDate}"
                            onchange="resumeBuilder.updateItem('education', ${edu.id}, 'endDate', this.value)">
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    addProject() {
        const id = Date.now();
        const project = {
            id,
            name: '',
            role: '',
            technologies: '',
            link: '',
            description: ''
        };
        
        this.resumeData.projects.push(project);
        this.renderProjects();
    }
    
    renderProjects() {
        const list = document.getElementById('projectsList');
        if (!list) return;
        
        list.innerHTML = this.resumeData.projects.map(proj => `
            <div class="item-card" data-id="${proj.id}">
                <div class="item-header">
                    <h4>Project</h4>
                    <div class="item-actions">
                        <button class="btn-delete" onclick="resumeBuilder.removeItem('projects', ${proj.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Project Name *</label>
                        <input type="text" value="${proj.name}"
                            onchange="resumeBuilder.updateItem('projects', ${proj.id}, 'name', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Your Role</label>
                        <input type="text" value="${proj.role}"
                            onchange="resumeBuilder.updateItem('projects', ${proj.id}, 'role', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Technologies Used</label>
                        <input type="text" value="${proj.technologies}"
                            onchange="resumeBuilder.updateItem('projects', ${proj.id}, 'technologies', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Project Link</label>
                        <input type="url" value="${proj.link}"
                            onchange="resumeBuilder.updateItem('projects', ${proj.id}, 'link', this.value)">
                    </div>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea rows="3" onchange="resumeBuilder.updateItem('projects', ${proj.id}, 'description', this.value)">${proj.description}</textarea>
                </div>
            </div>
        `).join('');
    }
    
    addCertification() {
        const id = Date.now();
        const cert = {
            id,
            name: '',
            issuer: '',
            date: '',
            credentialId: ''
        };
        
        this.resumeData.certifications.push(cert);
        this.renderCertifications();
    }
    
    renderCertifications() {
        const list = document.getElementById('certificationsList');
        if (!list) return;
        
        list.innerHTML = this.resumeData.certifications.map(cert => `
            <div class="item-card" data-id="${cert.id}">
                <div class="item-header">
                    <h4>Certification</h4>
                    <div class="item-actions">
                        <button class="btn-delete" onclick="resumeBuilder.removeItem('certifications', ${cert.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Certification Name *</label>
                        <input type="text" value="${cert.name}"
                            onchange="resumeBuilder.updateItem('certifications', ${cert.id}, 'name', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Issuing Organization</label>
                        <input type="text" value="${cert.issuer}"
                            onchange="resumeBuilder.updateItem('certifications', ${cert.id}, 'issuer', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Issue Date</label>
                        <input type="month" value="${cert.date}"
                            onchange="resumeBuilder.updateItem('certifications', ${cert.id}, 'date', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Credential ID</label>
                        <input type="text" value="${cert.credentialId}"
                            onchange="resumeBuilder.updateItem('certifications', ${cert.id}, 'credentialId', this.value)">
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    addLanguage() {
        const id = Date.now();
        const lang = {
            id,
            name: '',
            proficiency: 'Native'
        };
        
        this.resumeData.languages.push(lang);
        this.renderLanguages();
    }
    
    renderLanguages() {
        const list = document.getElementById('languagesList');
        if (!list) return;
        
        list.innerHTML = this.resumeData.languages.map(lang => `
            <div class="item-card" data-id="${lang.id}">
                <div class="item-header">
                    <h4>Language</h4>
                    <div class="item-actions">
                        <button class="btn-delete" onclick="resumeBuilder.removeItem('languages', ${lang.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Language *</label>
                        <input type="text" value="${lang.name}"
                            onchange="resumeBuilder.updateItem('languages', ${lang.id}, 'name', this.value)">
                    </div>
                    <div class="form-group">
                        <label>Proficiency</label>
                        <select onchange="resumeBuilder.updateItem('languages', ${lang.id}, 'proficiency', this.value)">
                            <option value="Native" ${lang.proficiency === 'Native' ? 'selected' : ''}>Native</option>
                            <option value="Fluent" ${lang.proficiency === 'Fluent' ? 'selected' : ''}>Fluent</option>
                            <option value="Professional" ${lang.proficiency === 'Professional' ? 'selected' : ''}>Professional</option>
                            <option value="Intermediate" ${lang.proficiency === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                            <option value="Basic" ${lang.proficiency === 'Basic' ? 'selected' : ''}>Basic</option>
                        </select>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    updateItem(section, id, field, value) {
        const item = this.resumeData[section].find(i => i.id === id);
        if (item) {
            item[field] = value;
            this.updatePreview();
            this.calculateScore();
            this.autoSave();
        }
    }
    
    removeItem(section, id) {
        this.resumeData[section] = this.resumeData[section].filter(i => i.id !== id);
        this[`render${section.charAt(0).toUpperCase() + section.slice(1)}`]();
        this.updatePreview();
        this.calculateScore();
        this.autoSave();
    }
    
    updatePreview() {
        const preview = document.getElementById('resumePreview');
        if (!preview) return;
        
        const template = window.ResumeTemplates[this.currentTemplate];
        if (template) {
            preview.innerHTML = template(this.resumeData, this.customization);
        }
    }
    
    calculateScore() {
        let score = 0;
        const data = this.resumeData;
        
        // Personal info (20 points)
        if (data.personal.fullName) score += 5;
        if (data.personal.email) score += 5;
        if (data.personal.phone) score += 3;
        if (data.personal.linkedin || data.personal.portfolio) score += 7;
        
        // Summary (15 points)
        if (data.summary && data.summary.length > 50) score += 15;
        else if (data.summary) score += 7;
        
        // Experience (25 points)
        if (data.experience.length > 0) score += 10;
        if (data.experience.length >= 2) score += 10;
        if (data.experience.some(e => e.description && e.description.length > 100)) score += 5;
        
        // Education (15 points)
        if (data.education.length > 0) score += 15;
        
        // Skills (15 points)
        if (data.skills.length >= 3) score += 7;
        if (data.skills.length >= 6) score += 8;
        
        // Projects (5 points)
        if (data.projects.length > 0) score += 5;
        
        // Certifications (3 points)
        if (data.certifications.length > 0) score += 3;
        
        // Languages (2 points)
        if (data.languages.length > 0) score += 2;
        
        this.updateScoreDisplay(score);
    }
    
    updateScoreDisplay(score) {
        const scoreValue = document.getElementById('scoreValue');
        const scoreCircle = document.getElementById('scoreCircle');
        
        if (scoreValue) scoreValue.textContent = score;
        if (scoreCircle) {
            const percentage = score;
            scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, var(--border-color) ${percentage}%)`;
        }
    }
    
    triggerAI(action) {
        // This will be handled by ai-engine.js
        if (window.AIEngine) {
            window.AIEngine.enhance(action, this.resumeData);
        }
    }
    
    enhanceDescription(section, id) {
        if (window.AIEngine) {
            const item = this.resumeData[section].find(i => i.id === id);
            if (item) {
                window.AIEngine.enhanceDescription(item.description, (enhanced) => {
                    item.description = enhanced;
                    this[`render${section.charAt(0).toUpperCase() + section.slice(1)}`]();
                    this.updatePreview();
                    this.autoSave();
                });
            }
        }
    }
    
    autoSave() {
        localStorage.setItem('resumeData', JSON.stringify(this.resumeData));
        localStorage.setItem('customization', JSON.stringify(this.customization));
        localStorage.setItem('currentTemplate', this.currentTemplate);
    }
    
    loadFromLocalStorage() {
        const savedData = localStorage.getItem('resumeData');
        const savedCustomization = localStorage.getItem('customization');
        const savedTemplate = localStorage.getItem('currentTemplate');
        
        if (savedData) {
            this.resumeData = JSON.parse(savedData);
            this.populateFields();
        }
        
        if (savedCustomization) {
            this.customization = JSON.parse(savedCustomization);
            document.getElementById('fontStyle').value = this.customization.fontStyle;
            document.getElementById('primaryColor').value = this.customization.primaryColor;
            document.documentElement.style.setProperty('--primary-color', this.customization.primaryColor);
        }
        
        if (savedTemplate) {
            this.currentTemplate = savedTemplate;
            document.querySelectorAll('.template-card').forEach(card => {
                card.classList.toggle('active', card.dataset.template === savedTemplate);
            });
        }
    }
    
    populateFields() {
        // Populate personal info
        Object.keys(this.resumeData.personal).forEach(key => {
            const element = document.getElementById(key);
            if (element) element.value = this.resumeData.personal[key];
        });
        
        // Populate summary
        const summaryField = document.getElementById('summary');
        if (summaryField) summaryField.value = this.resumeData.summary;
        
        // Render dynamic sections
        this.renderSkills();
        this.renderExperience();
        this.renderEducation();
        this.renderProjects();
        this.renderCertifications();
        this.renderLanguages();
    }
    
    saveResume() {
        this.autoSave();
        this.showNotification('Resume saved successfully!', 'success');
    }
    
    downloadPDF() {
        const element = document.getElementById('resumePreview');
        const loadingOverlay = document.getElementById('loadingOverlay');
        
        if (loadingOverlay) loadingOverlay.classList.add('active');
        
        const opt = {
            margin: 0,
            filename: `${this.resumeData.personal.fullName || 'Resume'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(element).save().then(() => {
            if (loadingOverlay) loadingOverlay.classList.remove('active');
            this.showNotification('PDF downloaded successfully!', 'success');
        });
    }
    
    showAuthModal(type) {
        const modal = document.getElementById('authModal');
        const title = document.getElementById('authTitle');
        const switchText = document.getElementById('authSwitchText');
        const switchLink = document.getElementById('authSwitchLink');
        
        if (type === 'login') {
            title.textContent = 'Login';
            switchText.textContent = "Don't have an account?";
            switchLink.textContent = 'Sign up';
        } else {
            title.textContent = 'Sign Up';
            switchText.textContent = 'Already have an account?';
            switchLink.textContent = 'Login';
        }
        
        modal.classList.add('active');
    }
    
    showNotification(message, type = 'info') {
        // Simple notification - could be enhanced with a toast library
        alert(message);
    }
}

// Initialize the app
let resumeBuilder;
document.addEventListener('DOMContentLoaded', () => {
    resumeBuilder = new ResumeBuilder();
});
