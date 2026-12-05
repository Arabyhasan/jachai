import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INCIDENTS, SEED_COMPLAINT } from './data';

const KEY = 'jachai-demo-v1';
const emptyDraft = () => ({
  step: 0, provider: '', incident: '', dateTime: '2026-12-05T11:30', amount: '', txnId: '',
  counterparty: '', description: '', evidence: [],
});

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const saved = useMemo(load, []);
  const [provider, setProvider] = useState(saved.provider || 'bKash');
  const [lastCheck, setLastCheck] = useState(null);
  const [draft, setDraft] = useState(saved.draft || emptyDraft());
  const [complaints, setComplaints] = useState(saved.complaints || [SEED_COMPLAINT]);
  const [activeId, setActiveId] = useState(saved.activeId || SEED_COMPLAINT.id);
  const [emergency, setEmergency] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ provider, draft, complaints, activeId })); } catch { /* ignore */ }
  }, [provider, draft, complaints, activeId]);

  const value = {
    provider, setProvider, lastCheck, setLastCheck,
    draft, patchDraft: (p) => setDraft((d) => ({ ...d, ...p })),
    resetDraft: (p = {}) => setDraft({ ...emptyDraft(), ...p }),
    complaints, activeId, setActiveId,
    saveComplaint: (c) => {
      const id = `JCH-2026-${String(149 + complaints.filter((x) => !x.seeded).length).padStart(4, '0')}`;
      setComplaints((list) => [{ ...c, id, stage: 1 }, ...list]);
      setActiveId(id);
      return id;
    },
    advance: (id) => setComplaints((l) => l.map((c) => (c.id === id ? { ...c, stage: Math.min(5, c.stage + 1) } : c))),
    resetDemo: () => { setComplaints([SEED_COMPLAINT]); setActiveId(SEED_COMPLAINT.id); setDraft(emptyDraft()); setLastCheck(null); },
    emergency, setEmergency,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const incidentOf = (id) => INCIDENTS.find((i) => i.id === id);
