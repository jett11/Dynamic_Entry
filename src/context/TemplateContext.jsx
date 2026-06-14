import React, { createContext, useContext, useState } from 'react';

const TemplateContext = createContext();

export const useTemplates = () => useContext(TemplateContext);

export const TemplateProvider = ({ children }) => {
  const [templates, setTemplates] = useState([
    { id: 'c1', name: 'Document Details', createdDate: '2026-06-13', modifiedDate: '2026-06-13', status: 'Active' },
    { id: 'c2', name: 'Employee Details', createdDate: '2026-06-13', modifiedDate: '2026-06-13', status: 'Active' },
    { id: 'c3', name: 'Vendor Details', createdDate: '2026-06-12', modifiedDate: '2026-06-13', status: 'Active' },
    { id: 'c4', name: 'Customer Details', createdDate: '2026-06-11', modifiedDate: '2026-06-12', status: 'Draft' },
    { id: 'c5', name: 'Shipment Details', createdDate: '2026-06-10', modifiedDate: '2026-06-11', status: 'Active' },
    { id: 'c6', name: 'Payment Details', createdDate: '2026-06-09', modifiedDate: '2026-06-09', status: 'Draft' }
  ]);

  const [fields, setFields] = useState([
    { id: 'f1', templateId: 'c1', name: 'Document Number', type: 'Textbox', required: true },
    { id: 'f2', templateId: 'c1', name: 'Upload Date', type: 'Date Picker', required: true },
    { id: 'f3', templateId: 'c1', name: 'Status', type: 'Radio Button', required: false, options: ['Approved', 'Rejected', 'Pending'] },
    { id: 'f4', templateId: 'c2', name: 'First Name', type: 'Textbox', required: true },
    { id: 'f5', templateId: 'c2', name: 'Last Name', type: 'Textbox', required: true },
    { id: 'f6', templateId: 'c3', name: 'Vendor ID', type: 'Number', required: true },
    { id: 'f7', templateId: 'c3', name: 'Contract Status', type: 'Dropdown', required: false, options: ['Active', 'Expired', 'Pending'] },
  ]);

  const [activity, setActivity] = useState([
    { id: 'a1', message: 'Created Template "Document Details"', time: '2026-06-13' },
    { id: 'a2', message: 'Added Field "Status" to Document Details', time: '2026-06-13' },
    { id: 'a3', message: 'Created Template "Employee Details"', time: '2026-06-13' },
    { id: 'a4', message: 'Added Field "First Name" to Employee Details', time: '2026-06-13' },
    { id: 'a5', message: 'Created Template "Vendor Details"', time: '2026-06-12' },
  ]);

  const [activeView, setActiveView] = useState('Dashboard');
  const [selectedTemplateId, setSelectedTemplateId] = useState('c1');

  const logActivity = (message) => {
    const entry = {
      id: `a${Date.now()}`,
      message,
      time: new Date().toISOString().split('T')[0],
    };
    setActivity(prev => [entry, ...prev].slice(0, 20));
  };

  const addTemplate = (name) => {
    const newTemplate = {
      id: `c${Date.now()}`,
      name,
      createdDate: new Date().toISOString().split('T')[0],
      modifiedDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    setTemplates(prev => [...prev, newTemplate]);
    setSelectedTemplateId(newTemplate.id);
    logActivity(`Created Template "${name}"`);
  };

  const updateTemplate = (id, newName) => {
    const template = templates.find(t => t.id === id);
    setTemplates(prev => prev.map(t => t.id === id
      ? { ...t, name: newName, modifiedDate: new Date().toISOString().split('T')[0] }
      : t
    ));
    if (template) logActivity(`Renamed Template "${template.name}" to "${newName}"`);
  };

  const deleteTemplate = (id) => {
    const template = templates.find(t => t.id === id);
    setTemplates(prev => prev.filter(t => t.id !== id));
    setFields(prev => prev.filter(f => f.templateId !== id));
    if (selectedTemplateId === id) {
      const remaining = templates.filter(t => t.id !== id);
      setSelectedTemplateId(remaining.length > 0 ? remaining[0].id : null);
    }
    if (template) logActivity(`Deleted Template "${template.name}"`);
  };

  const addField = (fieldData) => {
    const newField = { id: `f${Date.now()}`, ...fieldData };
    setFields(prev => [...prev, newField]);
    const template = templates.find(t => t.id === fieldData.templateId);
    logActivity(`Added Field "${fieldData.name}" to ${template ? template.name : 'a template'}`);
  };

  const updateField = (id, fieldData) => {
    const field = fields.find(f => f.id === id);
    setFields(prev => prev.map(f => f.id === id ? { ...f, ...fieldData } : f));
    if (field && fieldData.type && field.type !== fieldData.type) {
      logActivity(`Updated Field Type "${field.name}" from ${field.type} to ${fieldData.type}`);
    } else if (field) {
      logActivity(`Updated Field "${field.name}"`);
    }
  };

  const deleteField = (id) => {
    const field = fields.find(f => f.id === id);
    setFields(prev => prev.filter(f => f.id !== id));
    if (field) logActivity(`Deleted Field "${field.name}"`);
  };

  const value = {
    templates,
    fields,
    activity,
    activeView,
    setActiveView,
    selectedTemplateId,
    setSelectedTemplateId,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    addField,
    updateField,
    deleteField,
  };

  return (
    <TemplateContext.Provider value={value}>
      {children}
    </TemplateContext.Provider>
  );
};
