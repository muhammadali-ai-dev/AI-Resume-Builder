// ===== AI Engine for Resume Enhancement =====

class AIEngine {
    constructor() {
        this.apiEndpoint = null; // In production, this would be your AI API endpoint
        this.suggestions = {
            summary: [
                "Results-driven {jobTitle} with {years}+ years of experience in {industry}. Proven track record of {achievement}. Skilled in {skills} with a passion for {passion}.",
                "Accomplished {jobTitle} specializing in {specialty}. Expert in {skills} with demonstrated success in {achievement}. Committed to {commitment}.",
                "Dynamic {jobTitle} with expertise in {specialty}. Known for {strength} and {achievement}. Proficient in {skills}."
            ],
            bulletPoints: [
                "Led {project} resulting in {metric}% improvement in {area}",
                "Developed and implemented {solution} that increased {metric} by {number}%",
                "Collaborated with {team} to deliver {outcome} ahead of schedule",
                "Optimized {process} reducing {metric} by {number}%",
                "Managed {responsibility} for {scope} generating {result}",
                "Spearheaded {initiative} that enhanced {area} by {metric}%",
                "Architected {system} serving {number} users with {metric}% uptime"
            ],
            skills: {
                'Software Engineer': ['JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Docker', 'Git', 'SQL', 'REST APIs', 'Agile'],
                'Data Scientist': ['Python', 'R', 'Machine Learning', 'TensorFlow', 'SQL', 'Data Visualization', 'Statistics', 'Pandas', 'NumPy', 'Jupyter'],
                'Product Manager': ['Product Strategy', 'Roadmap Planning', 'Agile', 'User Research', 'A/B Testing', 'Analytics', 'Stakeholder Management', 'Jira', 'Figma'],
                'Marketing Manager': ['Digital Marketing', 'SEO', 'Content Strategy', 'Google Analytics', 'Social Media', 'Email Marketing', 'Campaign Management', 'Brand Strategy'],
                'Designer': ['Figma', 'Adobe XD', 'Sketch', 'UI/UX Design', 'Prototyping', 'User Research', 'Design Systems', 'Responsive Design', 'Typography'],
                'Default': ['Communication', 'Leadership', 'Problem Solving', 'Project Management', 'Teamwork', 'Time Management', 'Critical Thinking', 'Adaptability']
            },
            atsKeywords: {
                'Software Engineer': ['software development', 'full-stack', 'backend', 'frontend', 'API', 'database', 'cloud', 'CI/CD', 'testing', 'debugging'],
                'Data Scientist': ['data analysis', 'machine learning', 'predictive modeling', 'data mining', 'statistical analysis', 'big data', 'deep learning'],
                'Product Manager': ['product development', 'product lifecycle', 'market research', 'requirements gathering', 'cross-functional', 'KPIs', 'user stories'],
                'Marketing Manager': ['marketing strategy', 'brand management', 'lead generation', 'ROI', 'customer acquisition', 'market analysis', 'campaign optimization'],
                'Default': ['leadership', 'project management', 'strategic planning', 'team collaboration', 'process improvement', 'stakeholder management']
            }
        };
    }
    
    enhance(action, resumeData) {
        switch(action) {
            case 'summary':
                this.enhanceSummary(resumeData);
                break;
            case 'skills':
                this.suggestSkills(resumeData);
                break;
            default:
                console.log('AI action not recognized:', action);
        }
    }
    
    enhanceSummary(resumeData) {
        const currentSummary = resumeData.summary;
        const jobTitle = resumeData.personal.jobTitle || 'Professional';
        
        // Generate AI suggestions
        const suggestions = this.suggestions.summary.map(template => {
            return template
                .replace('{jobTitle}', jobTitle)
                .replace('{years}', '5')
                .replace('{industry}', 'technology')
                .replace('{achievement}', 'delivering high-impact solutions')
                .replace('{skills}', resumeData.skills.slice(0, 3).join(', ') || 'various technologies')
                .replace('{passion}', 'innovation and excellence')
                .replace('{specialty}', 'modern technologies')
                .replace('{strength}', 'strong analytical skills')
                .replace('{commitment}', 'driving business growth');
        });
        
        this.showSuggestionModal('Professional Summary Suggestions', suggestions, (selected) => {
            document.getElementById('summary').value = selected;
            resumeBuilder.resumeData.summary = selected;
            resumeBuilder.updatePreview();
            resumeBuilder.calculateScore();
            resumeBuilder.autoSave();
        });
    }
    
    enhanceDescription(description, callback) {
        // Simulate AI enhancement
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.add('active');
            loadingOverlay.querySelector('p').textContent = 'AI is enhancing your description...';
        }
        
        setTimeout(() => {
            let enhanced = description;
            
            // Convert to bullet points if not already
            if (!description.includes('\n-') && !description.includes('\n•')) {
                const sentences = description.split('.').filter(s => s.trim());
                enhanced = sentences.map(s => `- ${s.trim()}`).join('\n');
            }
            
            // Add action verbs
            const actionVerbs = ['Developed', 'Implemented', 'Led', 'Managed', 'Optimized', 'Designed', 'Architected', 'Collaborated'];
            enhanced = enhanced.split('\n').map(line => {
                if (line.trim() && !actionVerbs.some(verb => line.includes(verb))) {
                    const verb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];
                    return line.replace(/^[-•]\s*/, `- ${verb} `);
                }
                return line;
            }).join('\n');
            
            if (loadingOverlay) loadingOverlay.classList.remove('active');
            
            if (callback) callback(enhanced);
            
            this.showTip('Description enhanced with action verbs and better formatting!', 'success');
        }, 1500);
    }
    
    suggestSkills(resumeData) {
        const jobTitle = resumeData.personal.jobTitle || 'Default';
        let skillSet = this.suggestions.skills['Default'];
        
        // Find matching skill set
        for (const [key, skills] of Object.entries(this.suggestions.skills)) {
            if (jobTitle.toLowerCase().includes(key.toLowerCase())) {
                skillSet = skills;
                break;
            }
        }
        
        // Filter out already added skills
        const newSkills = skillSet.filter(skill => 
            !resumeData.skills.some(existing => 
                existing.toLowerCase() === skill.toLowerCase()
            )
        );
        
        if (newSkills.length === 0) {
            this.showTip('Great! You already have all the recommended skills for your role.', 'success');
            return;
        }
        
        this.showSkillSuggestionModal(newSkills);
    }
    
    analyzeATS(resumeData) {
        const jobTitle = resumeData.personal.jobTitle || 'Default';
        let keywords = this.suggestions.atsKeywords['Default'];
        
        // Find matching keywords
        for (const [key, kw] of Object.entries(this.suggestions.atsKeywords)) {
            if (jobTitle.toLowerCase().includes(key.toLowerCase())) {
                keywords = kw;
                break;
            }
        }
        
        // Check which keywords are present
        const resumeText = JSON.stringify(resumeData).toLowerCase();
        const missingKeywords = keywords.filter(kw => !resumeText.includes(kw.toLowerCase()));
        const presentKeywords = keywords.filter(kw => resumeText.includes(kw.toLowerCase()));
        
        const score = Math.round((presentKeywords.length / keywords.length) * 100);
        
        return {
            score,
            presentKeywords,
            missingKeywords
        };
    }
    
    showSuggestionModal(title, suggestions, callback) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <button class="modal-close" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
                <h2 style="margin-bottom: 1.5rem;">${title}</h2>
                <div style="max-height: 400px; overflow-y: auto;">
                    ${suggestions.map((suggestion, index) => `
                        <div class="tip-card" style="cursor: pointer; transition: all 0.3s;" 
                             onclick="window.selectSuggestion(${index})">
                            <i class="fas fa-lightbulb"></i>
                            <p>${suggestion}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        window.selectSuggestion = (index) => {
            callback(suggestions[index]);
            modal.remove();
            delete window.selectSuggestion;
        };
    }
    
    showSkillSuggestionModal(skills) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <button class="modal-close" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
                <h2 style="margin-bottom: 1rem;">Suggested Skills</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
                    Click on skills to add them to your resume
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
                    ${skills.map(skill => `
                        <button class="skill-tag" style="cursor: pointer;" 
                                onclick="window.addSuggestedSkill('${skill}', this)">
                            <span>${skill}</span>
                            <i class="fas fa-plus"></i>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        window.addSuggestedSkill = (skill, button) => {
            resumeBuilder.addSkill(skill);
            button.style.opacity = '0.5';
            button.style.pointerEvents = 'none';
            button.querySelector('i').className = 'fas fa-check';
        };
    }
    
    showTip(message, type = 'info') {
        const tipsContent = document.getElementById('tipsContent');
        if (!tipsContent) return;
        
        const iconMap = {
            info: 'fa-info-circle',
            success: 'fa-check-circle',
            warning: 'fa-exclamation-triangle'
        };
        
        const tip = document.createElement('div');
        tip.className = `tip-card ${type}`;
        tip.innerHTML = `
            <i class="fas ${iconMap[type]}"></i>
            <p>${message}</p>
        `;
        
        tipsContent.insertBefore(tip, tipsContent.firstChild);
        
        // Show tips panel
        document.getElementById('tipsPanel').classList.add('active');
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            tip.style.opacity = '0';
            setTimeout(() => tip.remove(), 300);
        }, 10000);
    }
    
    provideTips(resumeData) {
        const tips = [];
        
        // Check completeness
        if (!resumeData.personal.fullName) {
            tips.push({ type: 'warning', message: 'Add your full name to make your resume identifiable.' });
        }
        
        if (!resumeData.summary || resumeData.summary.length < 50) {
            tips.push({ type: 'warning', message: 'Add a professional summary (at least 50 characters) to introduce yourself.' });
        }
        
        if (resumeData.experience.length === 0) {
            tips.push({ type: 'warning', message: 'Add work experience to showcase your professional background.' });
        }
        
        if (resumeData.skills.length < 5) {
            tips.push({ type: 'info', message: 'Add more skills (aim for 5-10) to highlight your expertise.' });
        }
        
        if (resumeData.experience.some(exp => !exp.description || exp.description.length < 50)) {
            tips.push({ type: 'info', message: 'Add detailed descriptions to your work experience using bullet points.' });
        }
        
        // ATS optimization tips
        const atsAnalysis = this.analyzeATS(resumeData);
        if (atsAnalysis.score < 70) {
            tips.push({ 
                type: 'warning', 
                message: `ATS Score: ${atsAnalysis.score}%. Consider adding these keywords: ${atsAnalysis.missingKeywords.slice(0, 3).join(', ')}` 
            });
        } else {
            tips.push({ 
                type: 'success', 
                message: `Great! Your ATS score is ${atsAnalysis.score}%. Your resume is well-optimized.` 
            });
        }
        
        // Display tips
        tips.forEach(tip => this.showTip(tip.message, tip.type));
    }
}

// Initialize AI Engine
window.AIEngine = new AIEngine();

// Auto-generate tips when data changes
setInterval(() => {
    if (window.resumeBuilder && window.resumeBuilder.resumeData) {
        // Only generate tips if tips panel is open
        const tipsPanel = document.getElementById('tipsPanel');
        if (tipsPanel && tipsPanel.classList.contains('active')) {
            // Clear old tips
            const tipsContent = document.getElementById('tipsContent');
            if (tipsContent && tipsContent.children.length < 3) {
                window.AIEngine.provideTips(window.resumeBuilder.resumeData);
            }
        }
    }
}, 30000); // Check every 30 seconds
