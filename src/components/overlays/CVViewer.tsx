import { AnimatePresence, motion } from 'framer-motion'
import { X, Download } from 'lucide-react'
import { personalInfo, skills, projects, experience, education, certifications, featuredProjectTitles } from '../../data/portfolio'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { track } from '@vercel/analytics'
import { useDialog } from '../../hooks/useDialog'

const cvProjects = featuredProjectTitles.flatMap((title) => projects.filter((project) => project.title === title))

interface CVViewerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CVViewer({ isOpen, onClose }: CVViewerProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  useDialog(dialogRef, onClose, isOpen)

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) track('CV Viewed')
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return createPortal(
    <AnimatePresence>
    {isOpen && (
    <motion.div
      key="cv-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="cv-overlay fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-end justify-center sm:items-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-title"
        onClick={(e) => e.stopPropagation()}
        className="cv-dialog bg-white rounded-t-[28px] sm:rounded-[28px] shadow-2xl max-h-[92vh] overflow-y-auto relative w-full sm:max-w-[90vw] md:max-w-[210mm]"
      >
        {/* Header Controls */}
        <div className="cv-controls sticky top-0 bg-white border-b border-gray-200 p-2 pt-5 sm:p-3 sm:pt-5 md:p-4 md:pt-6 flex justify-between items-center z-10">
          <span aria-hidden="true" className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-gray-300" />
          <h2 id="cv-title" className="text-sm sm:text-base md:text-xl font-bold text-gray-800">Resume Preview</h2>
          <div className="flex gap-1 sm:gap-2">
            <a
              href={personalInfo.cvFile}
              download
              onClick={() => track('CV Downloaded')}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Download className="w-3 h-3 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1 sm:p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close CV preview"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* CV Content */}
        <div className="p-4 sm:p-6 md:p-8 bg-gray-50 text-gray-900" id="cv-content" style={{ fontSize: '11px', lineHeight: '1.4' }}>
          {/* Header */}
          <div className="mb-3 sm:mb-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide">{personalInfo.name}</h1>
            <div className="flex flex-wrap gap-1 sm:gap-2 text-gray-700 border-b-2 border-gray-800 pb-2 sm:pb-3 text-xs sm:text-sm">
              <a href={`mailto:${personalInfo.email}`} className="underline break-all text-black hover:text-gray-700">
                {personalInfo.email}
              </a>
              <span>|</span>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="underline text-black hover:text-gray-700">
                LinkedIn
              </a>
              <span>|</span>
              <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="underline text-black hover:text-gray-700">
                GitHub
              </a>
              <span>|</span>
              <span className="whitespace-nowrap">{personalInfo.phone}</span>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide border-b-2 border-black pb-1">Summary</h2>
            <p className="text-gray-800 leading-relaxed text-xs sm:text-sm">{personalInfo.cvSummary}</p>
          </div>

          {/* Experience */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide border-b-2 border-black pb-1">Professional Experience</h2>
            <div className="space-y-2 sm:space-y-3">
              {experience.map((exp) => (
                <div key={exp.title + exp.company} style={{ pageBreakInside: 'avoid' }}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{exp.title}</h3>
                      <p className="text-gray-700 italic text-xs sm:text-sm">{exp.company}</p>
                    </div>
                    <span className="text-gray-700 font-semibold whitespace-nowrap text-xs sm:text-sm sm:ml-4">{exp.period}</span>
                  </div>
                  <ul className="ml-4 sm:ml-5 mt-1">
                    <li className="text-gray-800 leading-relaxed list-disc text-xs sm:text-sm">{exp.description}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide border-b-2 border-black pb-1">Projects</h2>
            <div className="space-y-2 sm:space-y-3">
              {cvProjects.map((project) => (
                <div key={project.title} style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{project.title} ({project.tech.join(', ')})</h3>
                  <ul className="ml-4 sm:ml-5 mt-1">
                    <li className="text-gray-800 leading-relaxed list-disc text-xs sm:text-sm">{project.description}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide border-b-2 border-black pb-1">Technical Skills</h2>
            <p className="text-gray-800 leading-relaxed text-xs sm:text-sm">
              {skills.map(s => s.name).join(', ')}
            </p>
          </div>

          {/* Education */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide border-b-2 border-black pb-1">Education</h2>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.title + edu.institution} style={{ pageBreakInside: 'avoid' }}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{edu.institution}</h3>
                      <p className="text-gray-700 text-xs sm:text-sm">{edu.title}</p>
                    </div>
                    <span className="text-gray-700 font-semibold whitespace-nowrap text-xs sm:text-sm sm:ml-4">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base font-bold text-black mb-1 sm:mb-2 uppercase tracking-wide border-b-2 border-black pb-1">Certifications</h2>
            <div className="space-y-2">
              {certifications.slice(0, 6).map((cert) => (
                <div key={cert.title + cert.issuer} style={{ pageBreakInside: 'avoid' }}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{cert.title}</h3>
                      <p className="text-gray-700 text-xs sm:text-sm">{cert.issuer}</p>
                    </div>
                    <span className="text-gray-700 font-semibold whitespace-nowrap text-xs sm:text-sm sm:ml-4">{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
    )}
    </AnimatePresence>,
    document.body
  )
}
