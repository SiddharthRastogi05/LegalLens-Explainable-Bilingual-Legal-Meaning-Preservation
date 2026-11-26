import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import {
  ShieldCheck,
  Key,
  Copy,
  Check,
  RefreshCw,
  Lock,
  UserCheck,
} from 'lucide-react';
import {
  getStoredSession,
  saveStoredSession,
  generateNewApiKey,
  type ResearcherSession,
} from '../../utils/security';

interface SecurityAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSessionUpdated?: (session: ResearcherSession) => void;
}

export const SecurityAccessModal: React.FC<SecurityAccessModalProps> = ({
  isOpen,
  onClose,
  onSessionUpdated,
}) => {
  const [session, setSession] = useState<ResearcherSession>(getStoredSession());
  const [copiedKey, setCopiedKey] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'privacy'>('profile');

  const handleCopyKey = () => {
    navigator.clipboard.writeText(session.apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleRegenerateKey = () => {
    const updated: ResearcherSession = {
      ...session,
      apiKey: generateNewApiKey(),
      sessionStartedAt: new Date().toISOString(),
    };
    setSession(updated);
    saveStoredSession(updated);
    if (onSessionUpdated) onSessionUpdated(updated);
  };

  const handleToggleAirgap = () => {
    const updated: ResearcherSession = {
      ...session,
      airgapMode: !session.airgapMode,
    };
    setSession(updated);
    saveStoredSession(updated);
    if (onSessionUpdated) onSessionUpdated(updated);
  };

  const handleRoleChange = (role: ResearcherSession['role']) => {
    const updated: ResearcherSession = {
      ...session,
      role,
    };
    setSession(updated);
    saveStoredSession(updated);
    if (onSessionUpdated) onSessionUpdated(updated);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="LegalLens Security Shield & Researcher Credentials"
      description="Zero-Data-Retention airgap governance, cryptographic evaluation keys, and institutional session access."
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 border-b border-border pb-2 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === 'profile'
                ? 'bg-primary text-white shadow-subtle'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface-subtle'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Researcher Identity</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === 'security'
                ? 'bg-primary text-white shadow-subtle'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface-subtle'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Evaluation Key & API</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === 'privacy'
                ? 'bg-primary text-white shadow-subtle'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface-subtle'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Air-Gap Privacy Shield</span>
          </button>
        </div>

        {/* Tab 1: Profile */}
        {activeTab === 'profile' && (
          <div className="space-y-3.5">
            <div className="p-3 bg-surface-subtle/70 rounded-lg border border-border flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-text-primary text-xs">{session.name}</h4>
                  <Badge variant="subtle" size="sm">
                    {session.role}
                  </Badge>
                </div>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Institution: <strong className="text-text-primary">{session.institution}</strong> · ID:{' '}
                  <span className="font-mono">{session.researcherId}</span>
                </p>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary-subtle text-primary flex items-center justify-center font-serif font-bold text-sm">
                BU
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1.5">
                Switch Evaluation Role / Perspective:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    'Academic Evaluator',
                    'Principal Researcher',
                    'Legal Reviewer',
                    'Guest Reviewer',
                  ] as ResearcherSession['role'][]
                ).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRoleChange(r)}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${
                      session.role === r
                        ? 'border-primary bg-primary-subtle/50 font-semibold text-primary shadow-subtle'
                        : 'border-border bg-surface hover:bg-surface-subtle/50 text-text-secondary'
                    }`}
                  >
                    <span>{r}</span>
                    {session.role === r && <Check className="w-3.5 h-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Security & API Key */}
        {activeTab === 'security' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Local Programmatic Evaluation Key:
              </label>
              <p className="text-[11px] text-text-secondary mb-2">
                Use this cryptographic token in HTTP requests (<code className="font-mono">Authorization: Bearer</code>) to access the Python backend engine.
              </p>

              <div className="flex items-center gap-2 bg-surface-subtle p-2 rounded-lg border border-border">
                <Key className="w-3.5 h-3.5 text-text-muted shrink-0" />
                <span className="font-mono text-xs text-text-primary flex-1 truncate select-all">
                  {session.apiKey}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyKey}
                  className="!px-2.5 !py-1 text-xs"
                >
                  {copiedKey ? (
                    <Check className="w-3 h-3 text-primary" />
                  ) : (
                    <Copy className="w-3 h-3 text-text-secondary" />
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleRegenerateKey}
                  title="Generate New Evaluation Key"
                  className="!px-2 !py-1"
                >
                  <RefreshCw className="w-3 h-3 text-text-secondary" />
                </Button>
              </div>
            </div>

            <div className="p-3 bg-surface-subtle/50 rounded-lg border border-border/80 text-xs text-text-secondary space-y-1">
              <strong className="text-text-primary block">CURL Programmatic Test:</strong>
              <pre className="font-mono text-[10px] bg-surface p-2 rounded border border-border overflow-x-auto text-text-primary">
                {`curl -X POST http://localhost:5000/api/evaluate \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${session.apiKey}" \\
  -d '{"original": "The tenant shall pay rent.", "simplified": "The tenant may pay rent."}'`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 3: Air-Gap Privacy Shield */}
        {activeTab === 'privacy' && (
          <div className="space-y-3.5">
            <div className="p-3.5 bg-primary-subtle rounded-lg border border-primary-border flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-xs text-text-primary space-y-1">
                <strong className="block font-semibold">
                  Zero Data Egress & Confidentiality Guarantee
                </strong>
                <p className="leading-relaxed text-text-secondary">
                  LegalLens processes all statutory clauses, tenant deeds, and confidential service contracts strictly inside this browser session and your local Python runtime. No clauses are ever transmitted to third-party proprietary LLMs (OpenAI, Anthropic, or external cloud telemetry).
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-surface rounded-lg border border-border shadow-subtle">
              <div>
                <span className="text-xs font-semibold text-text-primary block">
                  Strict Air-Gap Isolation Mode
                </span>
                <span className="text-[11px] text-text-secondary">
                  Blocks any external web analytics or remote script loading
                </span>
              </div>
              <button
                type="button"
                onClick={handleToggleAirgap}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  session.airgapMode ? 'bg-primary' : 'bg-border-dark'
                }`}
                role="switch"
                aria-checked={session.airgapMode}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    session.airgapMode ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="text-[11px] text-text-muted space-y-1 border-t border-border pt-2">
              <div className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-primary" />
                <span>CSV Formula Injection Defense active (DDE command prefixing)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-primary" />
                <span>Payload buffer bounded to 5,000 characters per clause</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-primary" />
                <span>Pure text-node sanitization (Zero arbitrary HTML execution)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
