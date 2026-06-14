import React from 'react';
import { useCards } from '../context/CardContext';

export default function LivePreview() {
  const { cards, fields, selectedCardId } = useCards();

  const activeCard = cards.find(c => c.id === selectedCardId);
  const activeFields = fields.filter(f => f.cardId === selectedCardId);

  if (!activeCard) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#F8FAFC]">
        <p className="text-[#94A3B8] font-medium text-[15px]">Preview will appear here</p>
      </div>
    );
  }

  const renderField = (field) => {
    switch (field.type) {
      case 'Textbox':
      case 'Number':
        return (
          <input 
            type={field.type === 'Number' ? 'number' : 'text'} 
            placeholder={field.placeholder || 'Enter value...'} 
            defaultValue={field.defaultValue || ''}
            className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891B2] transition-all text-[#0F172A] placeholder-[#94A3B8] text-[15px]" 
            readOnly
          />
        );
      case 'Date Picker':
        return (
          <div className="relative">
            <input 
              type="date" 
              className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891B2] transition-all text-[#0F172A] text-[15px]" 
              placeholder={field.placeholder || "dd/mm/yyyy"}
              readOnly 
            />
          </div>
        );
      case 'Radio Button':
        return (
          <div className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl overflow-hidden py-1">
            {(field.options || ['Option 1', 'Option 2']).map((opt, i) => (
              <label key={i} className="flex items-center space-x-3 px-4 py-3 cursor-default">
                <div className="w-5 h-5 rounded-full border-2 border-[#0891B2] flex items-center justify-center bg-white flex-shrink-0">
                  {i === 0 && <div className="w-2.5 h-2.5 rounded-full bg-[#0891B2]"></div>}
                </div>
                <span className="text-[#0F172A] font-medium text-[15px]">{opt}</span>
              </label>
            ))}
          </div>
        );
      case 'Dropdown':
        return (
          <select className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891B2] transition-all text-[#0F172A] text-[15px] appearance-none" readOnly>
            {(field.options || ['Select an option']).map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        );
      case 'Checkbox':
        return (
          <label className="flex items-center space-x-3 cursor-default">
            <div className="w-5 h-5 rounded border border-[#0891B2] flex items-center justify-center bg-white">
              <div className="w-3 h-3 bg-[#0891B2] rounded-sm"></div>
            </div>
            <span className="text-[#0F172A] font-medium text-[15px]">{field.name}</span>
          </label>
        );
      case 'TextArea':
        return (
          <textarea 
            placeholder={field.placeholder || 'Enter details...'} 
            defaultValue={field.defaultValue || ''}
            className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891B2] transition-all text-[#0F172A] placeholder-[#94A3B8] text-[15px]" 
            rows="3" 
            readOnly
          />
        );
      default:
        return <input type="text" className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl" readOnly />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F8FAFC]">
      
      {/* Top Header Badge */}
      <div className="px-8 py-5 flex items-center gap-4 border-b border-[#E2E8F0] bg-white flex-shrink-0">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-full shadow-sm">
          <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
          <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Live Preview</span>
        </div>
        <span className="font-bold text-[#334155] text-[15px]">{activeCard.name}</span>
      </div>

      {/* Preview Canvas */}
      <div className="flex-1 overflow-auto p-8 relative">
        <div className="max-w-md mx-auto relative z-10">
          
          {/* Card Container */}
          <div className="bg-white rounded-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden border border-[#E2E8F0] flex flex-col min-h-[500px]">
            
            {/* Card Graphic Header */}
            <div className="bg-[#ECFEFF] px-8 pt-10 pb-8 border-b border-[#E2E8F0]/50 relative overflow-hidden">
              <h2 className="text-3xl font-bold text-[#0F172A] font-serif tracking-tight relative z-10">{activeCard.name}</h2>
              <p className="text-[#475569] font-medium text-sm mt-2 relative z-10">Fill in the details below</p>
              {/* Decorative faint circle */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#CCFBF1] rounded-full opacity-50 blur-2xl"></div>
            </div>

            {/* Card Form Content */}
            <div className="p-8 flex-1 flex flex-col">
              <form className="space-y-6 flex-1" onSubmit={(e) => e.preventDefault()}>
                {activeFields.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-50 pt-10">
                    <p className="text-[#64748B] font-medium text-[15px]">No fields added</p>
                    <p className="text-sm text-[#94A3B8] mt-1">Fields you add will instantly appear here.</p>
                  </div>
                ) : (
                  activeFields.map(field => (
                    <div key={field.id} className="space-y-2">
                      {field.type !== 'Checkbox' && (
                        <label className="block font-bold text-[#334155] text-[14px]">
                          {field.name} {field.required && <span className="text-[#EF4444] ml-0.5">*</span>}
                        </label>
                      )}
                      {renderField(field)}
                    </div>
                  ))
                )}
              </form>
              
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
