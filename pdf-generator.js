// ===== PDF Generation Module =====

class PDFGenerator {
    constructor() {
        this.defaultOptions = {
            margin: 0,
            filename: 'resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2, 
                useCORS: true,
                letterRendering: true,
                logging: false
            },
            jsPDF: { 
                unit: 'in', 
                format: 'letter', 
                orientation: 'portrait',
                compress: true
            }
        };
    }
    
    async generatePDF(element, filename = 'resume.pdf') {
        try {
            // Show loading
            this.showLoading(true);
            
            // Prepare element for PDF
            const clonedElement = this.prepareElementForPDF(element);
            
            // Configure options
            const options = {
                ...this.defaultOptions,
                filename: this.sanitizeFilename(filename)
            };
            
            // Generate PDF
            await html2pdf()
                .set(options)
                .from(clonedElement)
                .save();
            
            // Cleanup
            clonedElement.remove();
            this.showLoading(false);
            
            return { success: true, message: 'PDF generated successfully!' };
        } catch (error) {
            console.error('PDF generation error:', error);
            this.showLoading(false);
            return { success: false, message: 'Failed to generate PDF. Please try again.' };
        }
    }
    
    prepareElementForPDF(element) {
        // Clone the element to avoid modifying the original
        const clone = element.cloneNode(true);
        
        // Apply PDF-specific styles
        clone.style.width = '8.5in';
        clone.style.minHeight = '11in';
        clone.style.padding = '0.5in';
        clone.style.backgroundColor = 'white';
        clone.style.color = 'black';
        clone.style.fontSize = '10pt';
        clone.style.lineHeight = '1.4';
        
        // Remove any interactive elements
        const interactiveElements = clone.querySelectorAll('button, input, textarea, select');
        interactiveElements.forEach(el => el.remove());
        
        // Ensure all images are loaded
        const images = clone.querySelectorAll('img');
        images.forEach(img => {
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
        });
        
        // Add to document temporarily (required for html2pdf)
        clone.style.position = 'absolute';
        clone.style.left = '-9999px';
        clone.style.top = '0';
        document.body.appendChild(clone);
        
        return clone;
    }
    
    sanitizeFilename(filename) {
        // Remove invalid characters and ensure .pdf extension
        let sanitized = filename.replace(/[^a-z0-9_\-\.]/gi, '_');
        if (!sanitized.toLowerCase().endsWith('.pdf')) {
            sanitized += '.pdf';
        }
        return sanitized;
    }
    
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            if (show) {
                overlay.classList.add('active');
                overlay.querySelector('p').textContent = 'Generating your PDF...';
            } else {
                overlay.classList.remove('active');
            }
        }
    }
    
    // Alternative: Generate PDF with better quality using custom rendering
    async generateHighQualityPDF(element, filename = 'resume.pdf') {
        try {
            this.showLoading(true);
            
            // Use html2canvas to capture the element
            const canvas = await html2canvas(element, {
                scale: 3,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });
            
            // Create PDF with jsPDF
            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'in',
                format: 'letter',
                compress: true
            });
            
            const imgWidth = 8.5;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
            pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight, '', 'FAST');
            pdf.save(this.sanitizeFilename(filename));
            
            this.showLoading(false);
            return { success: true, message: 'High-quality PDF generated!' };
        } catch (error) {
            console.error('High-quality PDF generation error:', error);
            this.showLoading(false);
            return { success: false, message: 'Failed to generate PDF.' };
        }
    }
    
    // Generate PDF with ATS-friendly text layer
    async generateATSFriendlyPDF(resumeData, filename = 'resume.pdf') {
        try {
            this.showLoading(true);
            
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'pt',
                format: 'letter'
            });
            
            let yPosition = 40;
            const pageWidth = pdf.internal.pageSize.getWidth();
            const margin = 40;
            const contentWidth = pageWidth - (margin * 2);
            
            // Helper function to add text
            const addText = (text, fontSize, isBold = false, color = [0, 0, 0]) => {
                pdf.setFontSize(fontSize);
                pdf.setFont('helvetica', isBold ? 'bold' : 'normal');
                pdf.setTextColor(...color);
                
                const lines = pdf.splitTextToSize(text, contentWidth);
                lines.forEach(line => {
                    if (yPosition > pdf.internal.pageSize.getHeight() - 40) {
                        pdf.addPage();
                        yPosition = 40;
                    }
                    pdf.text(line, margin, yPosition);
                    yPosition += fontSize * 1.2;
                });
            };
            
            const addSpace = (space = 10) => {
                yPosition += space;
            };
            
            // Personal Information
            addText(resumeData.personal.fullName || 'Your Name', 24, true);
            addText(resumeData.personal.jobTitle || 'Your Job Title', 14, false, [59, 130, 246]);
            addSpace(5);
            
            const contactInfo = [
                resumeData.personal.email,
                resumeData.personal.phone,
                resumeData.personal.location,
                resumeData.personal.linkedin,
                resumeData.personal.portfolio
            ].filter(Boolean).join(' | ');
            
            if (contactInfo) {
                addText(contactInfo, 10);
                addSpace(15);
            }
            
            // Summary
            if (resumeData.summary) {
                addText('PROFESSIONAL SUMMARY', 14, true);
                addSpace(5);
                addText(resumeData.summary, 10);
                addSpace(15);
            }
            
            // Experience
            if (resumeData.experience.length > 0) {
                addText('WORK EXPERIENCE', 14, true);
                addSpace(5);
                
                resumeData.experience.forEach(exp => {
                    addText(exp.position || 'Position', 12, true);
                    addText(`${exp.company || 'Company'}${exp.location ? ` | ${exp.location}` : ''}`, 10);
                    
                    const dates = `${exp.startDate || 'Start'} - ${exp.current ? 'Present' : (exp.endDate || 'End')}`;
                    addText(dates, 9, false, [100, 100, 100]);
                    
                    if (exp.description) {
                        addSpace(3);
                        addText(exp.description, 10);
                    }
                    addSpace(10);
                });
                addSpace(5);
            }
            
            // Education
            if (resumeData.education.length > 0) {
                addText('EDUCATION', 14, true);
                addSpace(5);
                
                resumeData.education.forEach(edu => {
                    addText(`${edu.degree || 'Degree'}${edu.field ? ` in ${edu.field}` : ''}`, 12, true);
                    addText(edu.school || 'School', 10);
                    
                    const dates = `${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}`.trim();
                    if (dates) addText(dates, 9, false, [100, 100, 100]);
                    
                    addSpace(10);
                });
                addSpace(5);
            }
            
            // Skills
            if (resumeData.skills.length > 0) {
                addText('SKILLS', 14, true);
                addSpace(5);
                addText(resumeData.skills.join(' • '), 10);
                addSpace(15);
            }
            
            // Projects
            if (resumeData.projects.length > 0) {
                addText('PROJECTS', 14, true);
                addSpace(5);
                
                resumeData.projects.forEach(proj => {
                    addText(proj.name || 'Project Name', 12, true);
                    if (proj.technologies) addText(`Technologies: ${proj.technologies}`, 9);
                    if (proj.description) addText(proj.description, 10);
                    addSpace(10);
                });
                addSpace(5);
            }
            
            // Certifications
            if (resumeData.certifications.length > 0) {
                addText('CERTIFICATIONS', 14, true);
                addSpace(5);
                
                resumeData.certifications.forEach(cert => {
                    const certText = `${cert.name || 'Certification'}${cert.issuer ? ` - ${cert.issuer}` : ''}${cert.date ? ` (${cert.date})` : ''}`;
                    addText(certText, 10);
                    addSpace(5);
                });
                addSpace(10);
            }
            
            // Languages
            if (resumeData.languages.length > 0) {
                addText('LANGUAGES', 14, true);
                addSpace(5);
                const langText = resumeData.languages.map(lang => `${lang.name} (${lang.proficiency})`).join(' • ');
                addText(langText, 10);
            }
            
            pdf.save(this.sanitizeFilename(filename));
            
            this.showLoading(false);
            return { success: true, message: 'ATS-friendly PDF generated!' };
        } catch (error) {
            console.error('ATS PDF generation error:', error);
            this.showLoading(false);
            return { success: false, message: 'Failed to generate ATS-friendly PDF.' };
        }
    }
}

// Initialize PDF Generator
window.PDFGenerator = new PDFGenerator();

// Export functionality
window.exportResume = {
    asPDF: async (element, filename) => {
        return await window.PDFGenerator.generatePDF(element, filename);
    },
    
    asHighQualityPDF: async (element, filename) => {
        return await window.PDFGenerator.generateHighQualityPDF(element, filename);
    },
    
    asATSFriendlyPDF: async (resumeData, filename) => {
        return await window.PDFGenerator.generateATSFriendlyPDF(resumeData, filename);
    },
    
    asJSON: (resumeData, filename = 'resume.json') => {
        const dataStr = JSON.stringify(resumeData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    }
};
