import { Rocket, CheckCircle2, ArrowRight, Lock } from 'lucide-react';
import { LESSONS, ROADMAP_AREAS } from '../data/curriculum';
import type { UserProgress } from '../types/quest';
import { isLessonUnlocked } from '../utils/progressStore';

interface Props {
  progress: UserProgress;
  onOpenLesson: (lessonId: string) => void;
}

const CAPSTONE_PORTFOLIO = [
  {
    title: 'Docs Assistant for a Real Company',
    spec: 'RAG over 200+ real documents, hybrid search, citations, an eval suite with 50 questions, deployed behind auth.',
    lessonId: 'day-10-rag-prod',
  },
  {
    title: 'Agent That Does a Real Job',
    spec: 'An agent with 3–5 tools (one of them your own MCP server), approvals for risky steps, traces, and a step budget.',
    lessonId: 'day-12-agents-prod',
  },
  {
    title: 'Multi-Model AI Gateway',
    spec: 'One API in front of several models: routing, fallbacks, semantic cache, per-user budgets, and a cost dashboard.',
    lessonId: 'day-19-sysdesign-prod',
  },
];

export function ProjectsView({ progress, onOpenLesson }: Props) {
  const masteredSet = new Set(progress.masteredConceptIds);

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="ink-card">
        <span className="pill-tag pill-amber">Six Small Shipped Projects Beat Sixty Tutorials</span>
        <h2 style={{ marginTop: 10, fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>
          Area Builds &amp; Final Portfolio Capstones
        </h2>
        <p style={{ color: '#d5dde7', marginTop: 8, maxWidth: '64ch' }}>
          After every area on the roadmap, build one small real project. Then polish 1–2 into portfolio capstones with live demos, evals, cost metrics, and security checks.
        </p>
      </div>

      <section>
        <h3 style={{ marginBottom: 12, fontSize: '1.2rem' }}>8 Area Mini-Projects</h3>
        <div className="two-col">
          {ROADMAP_AREAS.map((area) => {
            const areaMasteredCount = Array.from(masteredSet).filter((id) =>
              id.startsWith(
                area.id === 'llm'
                  ? 'llm-'
                  : area.id === 'rag'
                    ? 'rag-'
                    : area.id === 'agents'
                      ? 'agt-'
                      : area.id === 'evals'
                        ? 'evl-'
                        : area.id === 'sysdesign'
                          ? 'sys-'
                          : area.id === 'security'
                            ? 'sec-'
                            : area.id === 'deployment'
                              ? 'ops-'
                              : 'api-'
              )
            ).length;

            const lessonTarget =
              area.id === 'llm'
                ? 'day-08-llm-prod'
                : area.id === 'rag'
                  ? 'day-10-rag-prod'
                  : area.id === 'agents'
                    ? 'day-12-agents-prod'
                    : area.id === 'evals'
                      ? 'day-14-evals-prod'
                      : area.id === 'sysdesign'
                        ? 'day-19-sysdesign-prod'
                        : area.id === 'security'
                          ? 'day-21-security-prod'
                          : area.id === 'deployment'
                            ? 'day-17-deploy-prod'
                            : 'day-15-backend-prod';

            return (
              <div key={area.id} className="surface-card" style={{ display: 'grid', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="pill-tag pill-sky">{area.code}</span>
                  <span className="pill-tag pill-emerald">{areaMasteredCount} / 20 concepts</span>
                </div>
                <h4>{area.buildThisTitle}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{area.buildThisDescription}</p>
                <div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={!isLessonUnlocked(lessonTarget, progress, LESSONS)}
                    onClick={() => onOpenLesson(lessonTarget)}
                  >
                    {isLessonUnlocked(lessonTarget, progress, LESSONS) ? (
                      <>
                        Open Area Build Lesson <ArrowRight size={14} />
                      </>
                    ) : (
                      <>
                        <Lock size={14} /> Complete Previous Days First
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h3 style={{ marginBottom: 12, fontSize: '1.2rem' }}>Finish Line: 3 Portfolio Capstones</h3>
        <div className="three-col">
          {CAPSTONE_PORTFOLIO.map((cap) => (
            <div key={cap.title} className="surface-card" style={{ display: 'grid', gap: 10 }}>
              <Rocket size={20} style={{ color: 'var(--accent-amber)' }} />
              <h4>{cap.title}</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{cap.spec}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={!isLessonUnlocked(cap.lessonId, progress, LESSONS)}
                onClick={() => onOpenLesson(cap.lessonId)}
              >
                {isLessonUnlocked(cap.lessonId, progress, LESSONS) ? (
                  <>
                    Related Lesson <ArrowRight size={14} />
                  </>
                ) : (
                  <>
                    <Lock size={14} /> Locked Until Earlier Days Done
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card">
        <h3>What Every Project README Must Prove</h3>
        <div className="two-col" style={{ marginTop: 12 }}>
          {[
            'Live demo link + short working walkthrough video',
            'Eval results: what you measured and scores before/after changes',
            'Cost & P95 latency per request, and how you brought them down',
            'Security verification: injection tests, least-privilege permissions, secrets protection',
          ].map((item) => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={17} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.94rem' }}>{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
