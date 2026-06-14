import React from 'react';
import { useTemplates } from '../context/TemplateContext';
import { Plus, Settings, Layers, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

function getRelativeDate(dateStr) {
  if (dateStr === today) return 'Updated Today';
  if (dateStr === yesterday) return 'Updated Yesterday';
  return `Updated ${dateStr}`;
}

export default function Dashboard() {
  const { templates, activity, setActiveView, setSelectedTemplateId } = useTemplates();

  const recentTemplates = [...templates]
    .sort((a, b) => new Date(b.modifiedDate) - new Date(a.modifiedDate))
    .slice(0, 6);

  const handleGoToTemplate = (templateId) => {
    setSelectedTemplateId(templateId);
    setActiveView('Configuration');
  };

  return (
    <div className="flex-1 p-8 overflow-auto relative bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)]">
      <div className="max-w-5xl mx-auto space-y-10 relative z-10">



        {/* Quick Actions */}
        <section>
          <p className="uppercase text-[11px] font-extrabold tracking-widest text-[#334155] mb-4">Quick Actions</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Create Template */}
            <button
              onClick={() => setActiveView('Configuration')}
              className="group relative overflow-hidden rounded-[24px] p-6 text-left shadow-[0_8px_30px_rgba(20,184,166,0.15)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(20,184,166,0.25)] transition-all duration-300 w-full flex flex-col justify-between h-[140px]"
              style={{ background: 'linear-gradient(90deg, #14B8A6 40%, #0D9488 40%)' }}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
                    <Plus size={20} className="text-white drop-shadow-sm" />
                  </div>
                  <span className="font-semibold text-white text-[17px] tracking-wide drop-shadow-sm">Create Template</span>
                </div>
                <div className="w-8 h-8 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/5 transition-colors flex items-center justify-center">
                  <ArrowRight size={16} className="text-white opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between w-full px-0.5">
                  <span className="text-white/95 font-semibold text-[15px] drop-shadow-sm">New Module</span>
                  <span className="text-white/70 text-[13px] tracking-wide font-medium">Build structure</span>
                </div>
              </div>
            </button>

            {/* Configuration Workspace */}
            <button
              onClick={() => setActiveView('Configuration')}
              className="group relative overflow-hidden rounded-[24px] p-6 text-left shadow-[0_8px_30px_rgba(129,140,248,0.15)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(129,140,248,0.25)] transition-all duration-300 w-full flex flex-col justify-between h-[140px]"
              style={{ background: 'linear-gradient(90deg, #818CF8 55%, #6366F1 55%)' }}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
                    <Settings size={20} className="text-white drop-shadow-sm" />
                  </div>
                  <span className="font-semibold text-white text-[17px] tracking-wide drop-shadow-sm">Workspace</span>
                </div>
                <div className="w-8 h-8 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/5 transition-colors flex items-center justify-center">
                  <ArrowRight size={16} className="text-white opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between w-full px-0.5">
                  <span className="text-white/95 font-semibold text-[15px] drop-shadow-sm">Config</span>
                  <span className="text-white/70 text-[13px] tracking-wide font-medium">Manage fields</span>
                </div>
              </div>
            </button>

            {/* View All Templates */}
            <button
              onClick={() => setActiveView('AllTemplates')}
              className="group relative overflow-hidden rounded-[24px] p-6 text-left shadow-[0_8px_30px_rgba(251,191,36,0.12)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(251,191,36,0.22)] transition-all duration-300 w-full flex flex-col justify-between h-[140px]"
              style={{ background: 'linear-gradient(90deg, #FBBF24 70%, #F59E0B 70%)' }}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
                    <Layers size={20} className="text-white drop-shadow-sm" />
                  </div>
                  <span className="font-semibold text-white text-[17px] tracking-wide drop-shadow-sm">Template Directory</span>
                </div>
                <div className="w-8 h-8 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/5 transition-colors flex items-center justify-center">
                  <ArrowRight size={16} className="text-white opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between w-full px-0.5">
                  <span className="text-white/95 font-semibold text-[15px] drop-shadow-sm">Registry</span>
                  <span className="text-white/70 text-[13px] tracking-wide font-medium">Browse templates</span>
                </div>
              </div>
            </button>

          </div>
        </section>


        {/* Recently Modified + Activity side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Recently Modified Templates */}
          <section>
            <p className="uppercase text-[11px] font-extrabold tracking-widest text-[#334155] mb-4 flex items-center">
              <Clock size={13} className="mr-1.5 text-[#334155]" /> Recently Modified Templates
            </p>
            <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.04)] overflow-hidden">
              {templates.length === 0 ? (
                <div className="py-12 text-center px-6">
                  <Layers size={36} className="mx-auto mb-3 text-[#DCEAEA]" />
                  <p className="font-semibold text-[#1F2937]">No templates available.</p>
                  <p className="text-sm text-[#6B7280] mt-1 mb-4">Create your first template to get started.</p>
                  <button onClick={() => setActiveView('Configuration')} className="btn-primary text-sm">
                    Create Template
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#E2E8F0]/80">
                  {recentTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => handleGoToTemplate(template.id)}
                      className="w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-white/60 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#ECFEFF] border border-[#CFFAFE] flex items-center justify-center text-[#0891B2] flex-shrink-0 shadow-sm">
                        <Layers size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-[#0F172A] text-[15px] truncate">{template.name}</p>
                        <p className="text-xs text-[#94A3B8] mt-0.5">Created {template.createdDate}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-semibold text-[#64748B] bg-[#F1F5F9] px-2.5 py-1 rounded-lg border border-[#E2E8F0]">
                          {getRelativeDate(template.modifiedDate)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Recent Activity */}
          <section>
            <p className="uppercase text-[11px] font-extrabold tracking-widest text-[#334155] mb-4 flex items-center">
              <CheckCircle size={13} className="mr-1.5 text-[#334155]" /> Recent Activity
            </p>
            <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.04)] p-6">
              {activity.length === 0 ? (
                <div className="py-12 text-center px-6">
                  <p className="text-sm text-[#6B7280]">No recent activity yet.</p>
                </div>
              ) : (
                <div className="relative border-l border-[#E2E8F0] ml-3 pl-6 space-y-6 py-2">
                  {activity.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="relative group animate-in fade-in duration-300"
                    >
                      {/* Timeline Dot */}
                      <div className="absolute -left-[35px] top-0.5 w-[22px] h-[22px] rounded-full bg-white border-2 border-[#0D9488] flex items-center justify-center shadow-sm">
                        <CheckCircle size={10} className="text-[#0D9488]" />
                      </div>
                      
                      <div>
                        <p className="text-sm font-semibold text-[#334155] leading-relaxed group-hover:text-[#0F172A] transition-colors">{item.message}</p>
                        <p className="text-[11px] text-[#94A3B8] font-medium mt-0.5">
                          {item.time === today ? 'Today' : item.time === yesterday ? 'Yesterday' : item.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

        </div>

      </div>
    </div>
  );
}
