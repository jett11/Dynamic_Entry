import React, { useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { INITIAL_RECORDS } from '../data/templateRecords';

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function RecordDetailsPage() {
  const { templateSlug, recordId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const record = useMemo(() => {
    const passed = location.state?.record;
    if (passed) return passed;

    const templateName = Object.keys(INITIAL_RECORDS).find(name => slugify(name) === templateSlug);
    return (INITIAL_RECORDS[templateName] || []).find(item => item.id === recordId) || null;
  }, [location.state, recordId, templateSlug]);

  if (!record) {
    return <div className="min-h-screen bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)] p-8 text-[#0F172A]">Record not found.</div>;
  }

  const fields = Object.entries(record).filter(([key]) => !['id', 'name'].includes(key));

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)] p-6 md:p-8">
      <div className="mx-auto max-w-4xl rounded-3xl border border-[#E2E8F0] bg-white/95 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#0891B2] hover:text-[#0E7490]">
          <ArrowLeft size={16} /> Back to records
        </button>
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#4FA8A8] font-extrabold">Record Details</p>
        <h1 className="mt-1 text-3xl font-bold text-[#0F172A]">{record.name || record.id}</h1>
        <p className="mt-1 text-sm text-[#64748B]">A professional record view for this business entry.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(([label, value]) => (
            <article key={label} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#64748B]">{label}</p>
              <p className="mt-1 text-base font-semibold text-[#0F172A]">{value || '—'}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
