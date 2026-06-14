import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTemplates } from '../context/TemplateContext';
import { useCards } from '../context/CardContext';
import { ArrowLeft, Plus, Layers } from 'lucide-react';
import { INITIAL_RECORDS, getRecordLabel } from '../data/templateRecords';

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function TemplateDetailsPage() {
  const { templateSlug } = useParams();
  const navigate = useNavigate();
  const { templates, fields } = useTemplates();
  const { fields: cardFields } = useCards();
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [isAdding, setIsAdding] = useState(false);
  const [draft, setDraft] = useState({});

  const template = useMemo(() => {
    return templates.find(item => slugify(item.name) === templateSlug) || null;
  }, [templateSlug, templates]);

  const templateFields = useMemo(() => {
    if (!template) return [];

    const configuredFields = cardFields.filter(field => field.cardId === template.id);
    if (configuredFields.length > 0) {
      return configuredFields;
    }

    return fields.filter(field => field.templateId === template.id);
  }, [cardFields, fields, template]);

  const recordList = template ? (records[template.name] || []) : [];

  const displayColumns = useMemo(() => {
    return templateFields.map(field => field.name);
  }, [templateFields]);

  const addRecord = () => {
    setIsAdding(true);
    const initialDraft = Object.fromEntries(templateFields.map(field => [field.name, field.defaultValue || '']));
    setDraft(initialDraft);
  };

  const saveRecord = () => {
    if (!template) return;

    const nextIndex = (records[template.name] || []).length + 1;
    const recordValues = Object.fromEntries(
      templateFields.map(field => [field.name, draft[field.name] ?? field.defaultValue ?? ''])
    );

    const fallbackName = Object.values(recordValues)
      .find(value => typeof value === 'string' && value.trim()) || `Record ${nextIndex}`;

    const newRecord = {
      id: `${template.name.split(' ')[0].toUpperCase()}-${String(nextIndex).padStart(3, '0')}`,
      name: fallbackName,
      ...recordValues,
    };

    setRecords(prev => ({
      ...prev,
      [template.name]: [...(prev[template.name] || []), newRecord],
    }));
    setIsAdding(false);
  };

  const openRecord = (record) => {
    navigate(`/templates/${templateSlug}/${record.id}`, { state: { record, templateName: template.name } });
  };

  if (!template) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)] text-[#0F172A]">
        <p className="rounded-2xl border border-[#E2E8F0] bg-white/90 p-6 shadow-sm">Template not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)] p-6 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl border border-[#E2E8F0] bg-white/90 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
          <button onClick={() => navigate('/')} className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#0891B2] hover:text-[#0E7490]">
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#4FA8A8] font-extrabold">Template Details</p>
              <h1 className="mt-1 text-3xl font-bold text-[#0F172A]">{template.name}</h1>
              <p className="mt-1 text-sm text-[#64748B]">Business records for this template. Configuration is handled in the Configuration Workspace.</p>
            </div>
            <button onClick={addRecord} className="inline-flex items-center gap-2 rounded-xl bg-[#0891B2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0E7490]">
              <Plus size={16} /> Add Record
            </button>
          </div>
        </header>

        <section className="rounded-3xl border border-[#E2E8F0] bg-white/90 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-2xl bg-[#ECFEFF] p-3 text-[#0891B2] border border-[#CFFAFE]">
              <Layers size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">Business Records</h2>
              <p className="text-sm text-[#64748B]">View and manage submitted data for this template.</p>
            </div>
          </div>

          {recordList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center text-[#64748B]">No records yet. Add the first record for this template.</div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0]">
              <table className="min-w-full divide-y divide-[#E2E8F0] bg-white text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[#475569]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Record</th>
                    {displayColumns.map(column => <th key={column} className="px-4 py-3 font-semibold">{column}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {recordList.map(record => (
                    <tr key={record.id} className="hover:bg-[#F8FAFC] cursor-pointer" onClick={() => openRecord(record)}>
                      <td className="px-4 py-3 font-semibold text-[#0F172A]">{getRecordLabel(record)}</td>
                      {displayColumns.map(column => (
                        <td key={`${record.id}-${column}`} className="px-4 py-3 text-[#475569]">{record[column] || '—'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
            <div className="w-full max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.18)]">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#4FA8A8] font-extrabold">Add Record</p>
                  <h3 className="text-xl font-bold text-[#0F172A]">{template.name}</h3>
                </div>
                <button onClick={() => setIsAdding(false)} className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-sm text-[#475569]">Close</button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {templateFields.map(field => (
                  <label key={field.id} className="space-y-1 text-sm text-[#334155]">
                    <span className="font-semibold">{field.name}</span>
                    {field.type === 'Dropdown' || field.type === 'Radio Button' ? (
                      <select
                        value={draft[field.name] ?? ''}
                        onChange={(e) => setDraft(prev => ({ ...prev, [field.name]: e.target.value }))}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                      >
                        <option value="">Select</option>
                        {(field.options || []).map(option => <option key={option} value={option}>{option}</option>)}
                      </select>
                    ) : field.type === 'Checkbox' ? (
                      <label className="flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-[#0F172A]">
                        <input
                          type="checkbox"
                          checked={Boolean(draft[field.name])}
                          onChange={(e) => setDraft(prev => ({ ...prev, [field.name]: e.target.checked }))}
                        />
                        <span>{field.placeholder || 'Yes / No'}</span>
                      </label>
                    ) : field.type === 'TextArea' ? (
                      <textarea
                        value={draft[field.name] ?? ''}
                        onChange={(e) => setDraft(prev => ({ ...prev, [field.name]: e.target.value }))}
                        rows={4}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                      />
                    ) : (
                      <input
                        type={field.type === 'Number' ? 'number' : field.type === 'Date Picker' ? 'date' : 'text'}
                        value={draft[field.name] ?? ''}
                        onChange={(e) => setDraft(prev => ({ ...prev, [field.name]: e.target.value }))}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                      />
                    )}
                  </label>
                ))}
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button onClick={() => setIsAdding(false)} className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#475569]">Cancel</button>
                <button onClick={saveRecord} className="rounded-xl bg-[#0891B2] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0E7490]">Save Record</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
