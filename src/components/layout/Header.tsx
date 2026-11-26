import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Scale, BookOpen, FileSpreadsheet, BarChart3, Menu, X, Info, Globe, Shield, ShieldCheck } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SecurityAccessModal } from '../auth/SecurityAccessModal';

interface HeaderProps {
  currentLanguage: 'en' | 'hi';
  onLanguageChange: (lang: 'en' | 'hi') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);

  const navItems = [
    { name: 'Analyze', path: '/', icon: Scale },
    { name: 'Bilingual Review', path: '/bilingual', icon: Globe },
    { name: 'Batch Analysis', path: '/batch', icon: FileSpreadsheet },
    { name: 'Research & Evaluation', path: '/research', icon: BarChart3 },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            <div className="flex items-center gap-6">
              <NavLink to="/" className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center shadow-subtle group-hover:bg-primary-hover transition-colors">
                  <Scale className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="font-editorial text-lg tracking-tight font-semibold text-text-primary">
                      LegalLens
                    </span>
                    <span className="text-[10px] font-mono uppercase bg-primary-subtle text-primary px-1.5 py-0.5 rounded border border-primary-border">
                      Academic NLP
                    </span>
                  </div>
                  <span className="text-[11px] text-text-secondary -mt-1 hidden sm:inline">
                    Explainable Legal Meaning Preservation
                  </span>
                </div>
              </NavLink>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-1 ml-4 border-l border-border pl-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-primary-subtle text-primary border border-primary-border shadow-subtle'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface-subtle border border-transparent'
                        }`
                      }
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              {/* Security Shield & Access Credentials Button */}
              <button
                type="button"
                onClick={() => setSecurityModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg bg-surface border border-border hover:border-primary/50 text-text-primary shadow-subtle transition-all cursor-pointer"
                title="Airgap Security & Researcher Credentials"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span>Airgap Shield</span>
              </button>

              {/* Language Selector */}
              <div className="flex items-center bg-surface-subtle p-0.5 rounded-lg border border-border">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-all ${
                    currentLanguage === 'en'
                      ? 'bg-surface text-text-primary shadow-subtle font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  aria-label="Set language to English"
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('hi')}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-all ${
                    currentLanguage === 'hi'
                      ? 'bg-surface text-text-primary shadow-subtle font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  aria-label="Set language to Hindi"
                >
                  हिन्दी
                </button>
              </div>

              {/* Research Information Button */}
              <button
                type="button"
                onClick={() => setInfoModalOpen(true)}
                className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-subtle rounded-lg border border-transparent hover:border-border transition-colors"
                title="Project Information & Disclaimer"
                aria-label="Open project information modal"
              >
                <Info className="w-4 h-4" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-subtle rounded-lg"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border bg-surface px-4 pt-2 pb-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-primary-subtle text-primary font-semibold'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-subtle'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        )}
      </header>

      {/* About & Disclaimer Modal */}
      <Modal
        isOpen={infoModalOpen}
        onClose={() => setInfoModalOpen(false)}
        title="About LegalLens Research Prototype"
        description="CSET 346 Natural Language Processing · Bennett University"
      >
        <div className="space-y-4 text-xs text-text-secondary leading-relaxed">
          <div className="p-3 bg-primary-subtle rounded-lg border border-primary-border flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div className="text-text-primary">
              <strong className="block font-semibold">Research Objectives</strong>
              LegalLens evaluates whether simplified legal text preserves legal meaning
              relative to the original statutory or contractual formulation. It inspects modal verbs
              (shall vs. may), conditions, exceptions, entities, deadlines, and monetary amounts across
              English and Hindi legal corpora.
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-text-primary mb-1">Academic NLP Scope</h5>
            <p>
              Developed under course CSET 346 (Natural Language Processing). Inspired by JUDGEBERT,
              the system targets tenancy law (Model Tenancy Act / Rent Control frameworks) and employment agreements.
            </p>
          </div>

          <div className="p-3 bg-status-amber-subtle rounded-lg border border-status-amber-border flex items-start gap-2.5">
            <Shield className="w-4 h-4 text-status-amber shrink-0 mt-0.5" />
            <div>
              <strong className="block text-status-amber font-semibold">Academic Disclaimer</strong>
              <span className="text-text-primary">
                LegalLens is strictly an academic NLP evaluation tool and research-support prototype. It does not
                provide legal advice, establish attorney-client relationships, or definitively determine legal rights or liabilities.
              </span>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-text-primary mb-1">Phase 1 Frontend Architecture</h5>
            <p>
              This client-side application contains the complete interface, validation rules, demonstration pairs,
              and data schemas. Model weights and inference pipelines are trained separately in Google Colab and are
              intentionally decoupled from the frontend repository.
            </p>
          </div>
        </div>
      </Modal>

      {/* Institutional Researcher Security & Privacy Modal */}
      <SecurityAccessModal
        isOpen={securityModalOpen}
        onClose={() => setSecurityModalOpen(false)}
      />
    </>
  );
};
