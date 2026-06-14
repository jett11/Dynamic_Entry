import React, { useState } from 'react';
import { useCards } from '../context/CardContext';
import { 
  Settings, Plus, Edit2, Trash2, ChevronDown, X, Layers, 
  CreditCard, LayoutTemplate, CheckCircle2, XCircle, 
  Calendar, Clock, History, FileText, Check 
} from 'lucide-react';

export default function ConfigurationWorkspace() {
  const { 
    cards, fields, selectedCardId, setSelectedCardId, 
    addCard, updateCard, deleteCard, addField, deleteField, updateField, 
    activity 
  } = useCards();

  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardName, setNewCardName] = useState('');
  
  const [isAddingField, setIsAddingField] = useState(false);
  const [formMode, setFormMode] = useState('add'); // 'add' or 'edit'
  const [fieldForm, setFieldForm] = useState({ 
    name: '', 
    type: 'Textbox', 
    required: false, 
    placeholder: '', 
    defaultValue: '', 
    options: ['Option 1', 'Option 2'] 
  });

  const [isEditingCardName, setIsEditingCardName] = useState(false);
  const [editCardNameValue, setEditCardNameValue] = useState('');

  const activeCardData = cards.find(c => c.id === selectedCardId);
  const activeFields = fields.filter(f => f.cardId === selectedCardId);

  // Filter activities to show only recent changes related to this card
  const recentChanges = activeCardData 
    ? activity.filter(act => act.message.toLowerCase().includes(activeCardData.name.toLowerCase()))
    : [];

  const handleAddCard = () => {
    if (newCardName.trim()) {
      addCard(newCardName);
      setNewCardName('');
      setIsAddingCard(false);
    }
  };

  const handleAddField = () => {
    if (fieldForm.name.trim() && selectedCardId) {
      if (formMode === 'add') {
        addField({ ...fieldForm, cardId: selectedCardId });
      } else {
        updateField(fieldForm.id, fieldForm);
      }
      setFieldForm({ name: '', type: 'Textbox', required: false, placeholder: '', defaultValue: '', options: ['Option 1', 'Option 2'] });
      setIsAddingField(false);
    }
  };

  const handleEditClick = (field) => {
    setFormMode('edit');
    setFieldForm({ ...field });
    setIsAddingField(true);
  };

  const handleStartRename = () => {
    if (activeCardData) {
      setEditCardNameValue(activeCardData.name);
      setIsEditingCardName(true);
    }
  };

  const handleSaveRename = () => {
    if (editCardNameValue.trim() && activeCardData) {
      updateCard(activeCardData.id, editCardNameValue.trim());
      setIsEditingCardName(false);
    }
  };

  const handleAddOption = () => {
    setFieldForm(prev => ({ ...prev, options: [...prev.options, `Option ${prev.options.length + 1}`] }));
  };

  const handleRemoveOption = (indexToRemove) => {
    setFieldForm(prev => ({ ...prev, options: prev.options.filter((_, index) => index !== indexToRemove) }));
  };

  const handleOptionChange = (index, value) => {
    setFieldForm(prev => {
      const newOptions = [...prev.options];
      newOptions[index] = value;
      return { ...prev, options: newOptions };
    });
  };

  const showOptionsManager = fieldForm.type === 'Dropdown' || fieldForm.type === 'Radio Button';

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      
      {/* Top Header - White */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-5 flex justify-between items-center z-20 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-[#CCFBF1] bg-[#F0FDFA]">
            <Settings className="text-[#0D9488]" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A] font-serif tracking-tight">Configuration</h1>
            <p className="text-[#64748B] text-sm font-medium">Manage card templates & fields</p>
          </div>
        </div>
        <button 
          onClick={() => setIsAddingCard(!isAddingCard)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#0891B2] hover:bg-[#0E7490] text-white rounded-[10px] font-semibold transition-colors shadow-sm"
        >
          <Plus size={18} /> Create Card
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Grey Workspace (70% width) */}
        <div className="w-[70%] flex flex-col overflow-y-auto border-r border-[#E2E8F0] bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)]">
          
          <div className="p-8 max-w-3xl mx-auto w-full relative z-10">
            
            {/* Create Card Form Overlay */}
            {isAddingCard && (
              <div className="mb-8 bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-sm animate-in fade-in duration-200">
                <p className="text-sm font-bold text-[#475569] mb-3 uppercase tracking-wider">New Card Name</p>
                <div className="flex gap-3">
                  <input 
                    type="text" 
                    value={newCardName}
                    onChange={(e) => setNewCardName(e.target.value)}
                    placeholder="e.g. Supplier Details"
                    className="flex-1 px-4 py-2.5 bg-white border border-[#CBD5E1] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:border-transparent text-[#0F172A]"
                    autoFocus
                  />
                  <button onClick={handleAddCard} className="px-6 py-2.5 bg-[#0891B2] text-white rounded-[10px] font-medium">Save</button>
                  <button onClick={() => setIsAddingCard(false)} className="px-5 py-2.5 bg-white text-[#475569] border border-[#CBD5E1] rounded-[10px] font-medium hover:bg-[#F1F5F9]">Cancel</button>
                </div>
              </div>
            )}

            {/* Select Card Section */}
            <div className="mb-8">
              <h3 className="text-[12px] font-bold text-[#64748B] uppercase tracking-wider mb-3">Select Card</h3>
              <div className="bg-white p-3 rounded-2xl border border-[#E2E8F0] shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#ECFEFF] border border-[#CFFAFE] flex items-center justify-center flex-shrink-0">
                  <CreditCard size={20} className="text-[#0891B2]" />
                </div>
                <div className="flex-1 relative">
                  <select 
                    className="w-full appearance-none bg-transparent font-semibold text-[#0F172A] text-[15px] focus:outline-none cursor-pointer"
                    value={selectedCardId || ''}
                    onChange={(e) => {
                      setSelectedCardId(e.target.value);
                      setIsEditingCardName(false);
                    }}
                  >
                    {cards.map(card => (
                      <option key={card.id} value={card.id}>{card.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#94A3B8] pointer-events-none" size={18} />
                </div>
              </div>
            </div>

            {selectedCardId ? (
              <>
                {/* Add/Edit Field Form */}
                {isAddingField ? (
                  <div className="bg-white p-7 rounded-2xl border border-[#E2E8F0] shadow-sm mb-8 animate-in fade-in duration-200">
                    <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-4 mb-5">
                      <h4 className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">
                        {formMode === 'add' ? 'New Field Configuration' : 'Edit Field Configuration'}
                      </h4>
                      <button onClick={() => setIsAddingField(false)} className="text-[#94A3B8] hover:text-[#0F172A] transition-colors bg-[#F1F5F9] p-1.5 rounded-full">
                        <X size={18} />
                      </button>
                    </div>
                    
                    <div className="space-y-5">
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[13px] font-bold text-[#475569] mb-1.5">Field Name <span className="text-[#EF4444]">*</span></label>
                          <input 
                            type="text" 
                            value={fieldForm.name}
                            onChange={(e) => setFieldForm({...fieldForm, name: e.target.value})}
                            className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#0891B2] text-[#0F172A]"
                            placeholder="e.g. Upload Date"
                          />
                        </div>
                        <div>
                          <label className="block text-[13px] font-bold text-[#475569] mb-1.5">Field Type</label>
                          <select 
                            value={fieldForm.type}
                            onChange={(e) => setFieldForm({...fieldForm, type: e.target.value})}
                            className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#0891B2] text-[#0F172A]"
                          >
                            <option>Textbox</option>
                            <option>Number</option>
                            <option>Date Picker</option>
                            <option>Radio Button</option>
                            <option>Dropdown</option>
                            <option>Checkbox</option>
                            <option>TextArea</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[13px] font-bold text-[#475569] mb-1.5">Placeholder</label>
                          <input 
                            type="text" 
                            value={fieldForm.placeholder || ''}
                            onChange={(e) => setFieldForm({...fieldForm, placeholder: e.target.value})}
                            className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#0891B2] text-[#0F172A]"
                            placeholder="e.g. dd/mm/yyyy"
                          />
                        </div>
                        <div>
                          <label className="block text-[13px] font-bold text-[#475569] mb-1.5">Default Value</label>
                          <input 
                            type="text" 
                            value={fieldForm.defaultValue || ''}
                            onChange={(e) => setFieldForm({...fieldForm, defaultValue: e.target.value})}
                            className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#0891B2] text-[#0F172A]"
                            placeholder="Default value"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <label className="flex items-center space-x-3 cursor-pointer w-fit group">
                          <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${fieldForm.required ? 'bg-[#0891B2] border-[#0891B2]' : 'bg-white border-[#CBD5E1] group-hover:border-[#0891B2]'}`}>
                            {fieldForm.required && <CheckCircle2 size={14} className="text-white" />}
                          </div>
                          <input 
                            type="checkbox" 
                            className="hidden"
                            checked={fieldForm.required}
                            onChange={(e) => setFieldForm({...fieldForm, required: e.target.checked})}
                          />
                          <span className="text-[14px] font-semibold text-[#334155]">Make this field required</span>
                        </label>
                      </div>

                      {showOptionsManager && (
                        <div className="mt-5 p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl animate-in slide-in-from-top-2 duration-200">
                          <h5 className="font-bold text-[13px] text-[#475569] mb-3 uppercase tracking-wider">Radio / Dropdown Options</h5>
                          <div className="space-y-2 mb-4">
                            {(fieldForm.options || []).map((opt, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <input 
                                  type="text"
                                  value={opt}
                                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                                  className="flex-1 px-3 py-2 bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891B2] text-sm"
                                />
                                <button 
                                  onClick={() => handleRemoveOption(idx)}
                                  disabled={(fieldForm.options || []).length <= 1}
                                  className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-[#EF4444] hover:bg-[#FEF2F2] disabled:opacity-50 transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            ))}
                          </div>
                          <button 
                            onClick={handleAddOption}
                            className="text-sm text-[#0891B2] font-semibold flex items-center bg-white border border-[#CFFAFE] px-4 py-2 rounded-lg hover:bg-[#ECFEFF] transition-colors"
                          >
                            <Plus size={16} className="mr-1.5" /> Add Option
                          </button>
                        </div>
                      )}

                      <div className="flex justify-end gap-3 pt-5 border-t border-[#E2E8F0] mt-6">
                        <button onClick={() => setIsAddingField(false)} className="px-5 py-2.5 bg-white text-[#475569] border border-[#CBD5E1] rounded-[10px] font-medium hover:bg-[#F1F5F9]">Cancel</button>
                        <button onClick={handleAddField} className="px-6 py-2.5 bg-[#0891B2] hover:bg-[#0E7490] text-white rounded-[10px] font-medium">Save Field</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Current Fields Header
                  <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
                    <div className="p-5 flex justify-between items-center border-b border-[#E2E8F0]">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#0891B2]"></div>
                        <h3 className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Current Fields</h3>
                        <span className="px-2.5 py-0.5 rounded-full border border-[#CFFAFE] bg-[#ECFEFF] text-[#0891B2] text-xs font-bold">{activeFields.length}</span>
                      </div>
                      <button 
                        onClick={() => {
                          setFormMode('add');
                          setFieldForm({ name: '', type: 'Textbox', required: false, placeholder: '', defaultValue: '', options: ['Option 1', 'Option 2'] });
                          setIsAddingField(true);
                        }}
                        className="flex items-center gap-1.5 px-4 py-2 bg-[#F0FDFA] border border-[#A7F3D0] text-[#0D9488] rounded-[10px] text-[13px] font-bold hover:bg-[#ECFDF5] transition-colors"
                      >
                        <Plus size={16} /> Add Field
                      </button>
                    </div>

                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E2E8F0]">
                          <th className="py-3 px-6 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider w-[35%]">Field Name</th>
                          <th className="py-3 px-4 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider w-[25%]">Field Type</th>
                          <th className="py-3 px-4 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider w-[20%]">Required</th>
                          <th className="py-3 px-6 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider text-right w-[20%]">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeFields.length === 0 ? (
                          <tr>
                            <td colSpan="4" className="py-12 text-center text-[#94A3B8]">
                              <LayoutTemplate size={32} className="mx-auto mb-3 opacity-50" />
                              <p className="font-medium text-[#475569]">No fields configured</p>
                              <p className="text-sm mt-1">Click "Add Field" to build your card.</p>
                            </td>
                          </tr>
                        ) : (
                          activeFields.map((field) => (
                            <tr key={field.id} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors last:border-b-0 group">
                              <td className="py-4 px-6">
                                <span className="font-bold text-[#0F172A] text-[15px]">{field.name}</span>
                              </td>
                              <td className="py-4 px-4 whitespace-nowrap">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#CFFAFE] bg-[#ECFEFF] text-[#0891B2] text-[13px] font-semibold whitespace-nowrap">
                                  <LayoutTemplate size={14} /> {field.type}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                {field.required ? (
                                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[13px] font-semibold">
                                    <CheckCircle2 size={14} /> Yes
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FEF2F2] text-[#DC2626] text-[13px] font-semibold">
                                    <XCircle size={14} /> No
                                  </span>
                                )}
                              </td>
                              <td className="py-4 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button 
                                    onClick={() => handleEditClick(field)}
                                    className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#0F172A] transition-colors" 
                                    title="Edit"
                                  >
                                    <Edit2 size={14} />
                                  </button>
                                  <button 
                                    onClick={() => deleteField(field.id)}
                                    className="w-8 h-8 rounded-full bg-[#FEF2F2] flex items-center justify-center text-[#EF4444] hover:bg-[#FEE2E2] transition-colors"
                                    title="Delete"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-[#94A3B8] bg-white rounded-2xl border border-[#E2E8F0] border-dashed">
                <CreditCard size={40} className="mb-4 opacity-50" />
                <p className="font-semibold text-[#475569]">Select or create a card</p>
                <p className="text-sm mt-1">Choose a module to start configuring fields.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Compact Card Information (30% width) */}
        <div className="w-[30%] flex flex-col bg-white border-l border-[#E2E8F0] p-6 overflow-y-auto">
          {activeCardData ? (
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Header section with Name & Editing state */}
              <div>
                <span className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider block mb-1">Active Template</span>
                {isEditingCardName ? (
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      value={editCardNameValue}
                      onChange={(e) => setEditCardNameValue(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:border-transparent text-[#0F172A] text-sm font-semibold"
                      autoFocus
                    />
                    <button 
                      onClick={handleSaveRename}
                      className="p-1.5 bg-[#ECFEFF] text-[#0891B2] border border-[#CFFAFE] rounded-lg hover:bg-[#CFFAFE] transition-colors"
                      title="Save"
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      onClick={() => setIsEditingCardName(false)}
                      className="p-1.5 bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0] rounded-lg hover:bg-[#F1F5F9] transition-colors"
                      title="Cancel"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between group">
                    <h2 className="text-xl font-bold text-[#0F172A] font-serif leading-tight">{activeCardData.name}</h2>
                    <button 
                      onClick={handleStartRename}
                      className="p-1.5 text-[#94A3B8] hover:text-[#0891B2] hover:bg-[#F0FDFA] rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Rename Template"
                    >
                      <Edit2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Metadata list */}
              <div className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-5 space-y-4 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                <h4 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider border-b border-[#E2E8F0] pb-2 mb-3">Template Metadata</h4>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
                    <Calendar size={14} className="text-[#94A3B8]" /> Created
                  </span>
                  <span className="text-xs font-bold text-[#334155]">{activeCardData.createdDate || 'N/A'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
                    <Clock size={14} className="text-[#94A3B8]" /> Last Updated
                  </span>
                  <span className="text-xs font-bold text-[#334155]">{activeCardData.modifiedDate || 'N/A'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
                    <FileText size={14} className="text-[#94A3B8]" /> Total Fields
                  </span>
                  <span className="text-xs font-bold text-[#0891B2] bg-[#ECFEFF] px-2.5 py-0.5 rounded-full border border-[#CFFAFE]">
                    {activeFields.length}
                  </span>
                </div>
              </div>

              {/* Recent Changes timeline */}
              <div>
                <h4 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider flex items-center gap-1.5 mb-4 border-b border-[#E2E8F0] pb-2">
                  <History size={14} className="text-[#94A3B8]" /> Recent Changes
                </h4>
                {recentChanges.length > 0 ? (
                  <div className="space-y-4">
                    {recentChanges.slice(0, 5).map((change, idx) => (
                      <div key={change.id || idx} className="flex gap-2.5 items-start">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-[#ECFDF5] border border-[#D1FAE5] flex items-center justify-center flex-shrink-0 shadow-sm">
                          <CheckCircle2 size={12} className="text-[#059669]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#334155] leading-relaxed">{change.message}</p>
                          <span className="text-[10px] text-[#94A3B8] font-medium">{change.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#94A3B8] italic">No recent changes recorded for this template.</p>
                )}
              </div>

              {/* Quick Actions */}
              <div className="pt-6 border-t border-[#E2E8F0] space-y-3">
                <h4 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-3">Quick Actions</h4>
                
                <button
                  onClick={handleStartRename}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#CBD5E1] hover:border-[#0891B2] hover:text-[#0891B2] text-[#475569] rounded-[10px] text-xs font-bold transition-all shadow-sm"
                >
                  <Edit2 size={14} /> Rename Card
                </button>
                
                <button
                  onClick={() => deleteCard(activeCardData.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#FCA5A5] hover:bg-[#FEF2F2] text-[#EF4444] rounded-[10px] text-xs font-bold transition-colors shadow-sm"
                >
                  <Trash2 size={14} /> Delete Card
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-[#94A3B8] py-12">
              <CreditCard size={40} className="mb-4 opacity-50" />
              <p className="font-semibold text-[#475569] text-sm">No Active Template</p>
              <p className="text-xs mt-1 text-center">Select or create a card to view its metadata overview.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
