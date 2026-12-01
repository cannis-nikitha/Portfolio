import { useState } from 'react';
import { FileText, ExternalLink, ZoomIn, ZoomOut, Eye, EyeOff } from 'lucide-react';
import { personal } from '../data/portfolioData';

export default function ResumeSection({ isVisible, onToggleVisible }) {
  const [zoom, setZoom] = useState(100);

  return (
    <section id="resume" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-secondary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-mono text-primary-500 text-sm mb-2 font-semibold">// resume</p>
          <h2 className="section-title">My Resume</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            A full overview of my education, technical skills, projects, and achievements.
          </p>
        </div>

        {/* Viewer Card */}
        <div className="glass-card rounded-2xl overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-white/2 gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary-500/15 flex items-center justify-center text-primary-400">
                <FileText size={16} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Cannis_Nikitha_KP_Resume.pdf</p>
                <p className="text-slate-500 text-xs">Integrated M.Sc. Software Systems | PSG College of Technology</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isVisible ? (
                <>
                  {/* Zoom Controls */}
                  <button
                    type="button"
                    onClick={() => setZoom(z => Math.max(60, z - 10))}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                    title="Zoom out"
                    aria-label="Zoom out"
                  >
                    <ZoomOut size={15} />
                  </button>
                  <span className="text-slate-400 text-xs w-12 text-center">{zoom}%</span>
                  <button
                    type="button"
                    onClick={() => setZoom(z => Math.min(150, z + 10))}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                    title="Zoom in"
                    aria-label="Zoom in"
                  >
                    <ZoomIn size={15} />
                  </button>

                  {/* Separator */}
                  <div className="w-px h-4 bg-white/10 mx-1" />

                  {/* Open in new tab */}
                  <a
                    href={personal.resumePdf}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-primary-400 border border-primary-500/25 hover:bg-primary-500/10 transition-all"
                  >
                    <ExternalLink size={12} />
                    Open
                  </a>

                  {/* Hide Resume */}
                  <button
                    type="button"
                    onClick={() => onToggleVisible(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 border border-white/10 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <EyeOff size={12} />
                    Hide
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onToggleVisible(true)}
                  className="btn-primary text-xs px-4 py-1.5"
                >
                  <Eye size={13} />
                  View Resume
                </button>
              )}
            </div>
          </div>

          {isVisible ? (
            <>
              {/* PDF Embed (Only rendered after clicking View Resume) */}
              <div
                className="relative bg-[#1a1a2e] flex justify-center"
                style={{ minHeight: '80vh', padding: '24px 0' }}
              >
                <object
                  data={`${personal.resumePdf}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                  type="application/pdf"
                  aria-label="Cannis Nikitha KP Resume PDF"
                  style={{
                    width: `${zoom}%`,
                    maxWidth: '900px',
                    minHeight: '75vh',
                    borderRadius: '8px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                    transition: 'width 0.3s ease',
                  }}
                >
                  {/* Fallback if browser cannot render inline PDF */}
                  <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
                    <div className="w-20 h-20 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-5">
                      <FileText size={36} />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">Resume Document</h3>
                    <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">
                      Your browser does not support inline PDF previews. Open the resume in a new tab to view the full document.
                    </p>
                    <a
                      href={personal.resumePdf}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary text-sm"
                    >
                      <ExternalLink size={15} />
                      Open Resume
                    </a>
                  </div>
                </object>
              </div>

              {/* Footer Bar */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-white/5 bg-white/2">
                <p className="text-slate-500 text-xs">
                  {personal.name} · {personal.email}
                </p>
                <a
                  href={personal.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1"
                >
                  Open in new tab <ExternalLink size={11} />
                </a>
              </div>
            </>
          ) : (
            /* Hidden state until View Resume is clicked */
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 mb-5">
                <FileText size={28} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Resume Ready to View
              </h3>
              <p className="text-slate-400 text-sm max-w-md mb-6 leading-relaxed">
                Click the button below to open my resume covering my M.Sc. Software Systems coursework, projects, technical skills, and athletics achievements.
              </p>
              <button
                type="button"
                onClick={() => onToggleVisible(true)}
                className="btn-primary text-sm"
              >
                <Eye size={15} />
                View Resume
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
