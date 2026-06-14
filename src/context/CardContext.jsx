import React, { createContext, useContext, useState } from 'react';

const CardContext = createContext();

export const useCards = () => useContext(CardContext);

export const CardProvider = ({ children }) => {
  const [cards, setCards] = useState([
    { id: 'c1', name: 'Document Details', createdDate: '2026-06-13', modifiedDate: '2026-06-13', status: 'Active' },
    { id: 'c2', name: 'Employee Details', createdDate: '2026-06-13', modifiedDate: '2026-06-13', status: 'Active' },
    { id: 'c3', name: 'Vendor Details', createdDate: '2026-06-12', modifiedDate: '2026-06-13', status: 'Active' },
    { id: 'c4', name: 'Customer Details', createdDate: '2026-06-11', modifiedDate: '2026-06-12', status: 'Draft' },
    { id: 'c5', name: 'Shipment Details', createdDate: '2026-06-10', modifiedDate: '2026-06-11', status: 'Active' },
    { id: 'c6', name: 'Payment Details', createdDate: '2026-06-09', modifiedDate: '2026-06-09', status: 'Draft' }
  ]);

  const [fields, setFields] = useState([
    { id: 'f1', cardId: 'c1', name: 'Document Number', type: 'Textbox', required: true },
    { id: 'f2', cardId: 'c1', name: 'Upload Date', type: 'Date Picker', required: true },
    { id: 'f3', cardId: 'c1', name: 'Status', type: 'Radio Button', required: false, options: ['Approved', 'Rejected', 'Pending'] },
    { id: 'f4', cardId: 'c2', name: 'First Name', type: 'Textbox', required: true },
    { id: 'f5', cardId: 'c2', name: 'Last Name', type: 'Textbox', required: true },
    { id: 'f6', cardId: 'c3', name: 'Vendor ID', type: 'Number', required: true },
    { id: 'f7', cardId: 'c3', name: 'Contract Status', type: 'Dropdown', required: false, options: ['Active', 'Expired', 'Pending'] },
  ]);

  const [activity, setActivity] = useState([
    { id: 'a1', message: 'Created Card "Document Details"', time: '2026-06-13' },
    { id: 'a2', message: 'Added Field "Status" to Document Details', time: '2026-06-13' },
    { id: 'a3', message: 'Created Card "Employee Details"', time: '2026-06-13' },
    { id: 'a4', message: 'Added Field "First Name" to Employee Details', time: '2026-06-13' },
    { id: 'a5', message: 'Created Card "Vendor Details"', time: '2026-06-12' },
  ]);

  const [activeView, setActiveView] = useState('Dashboard');
  const [selectedCardId, setSelectedCardId] = useState('c1');

  const logActivity = (message) => {
    const entry = {
      id: `a${Date.now()}`,
      message,
      time: new Date().toISOString().split('T')[0],
    };
    setActivity(prev => [entry, ...prev].slice(0, 20));
  };

  const addCard = (name) => {
    const newCard = {
      id: `c${Date.now()}`,
      name,
      createdDate: new Date().toISOString().split('T')[0],
      modifiedDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    setCards(prev => [...prev, newCard]);
    setSelectedCardId(newCard.id);
    logActivity(`Created Card "${name}"`);
  };

  const updateCard = (id, newName) => {
    const card = cards.find(c => c.id === id);
    setCards(prev => prev.map(c => c.id === id
      ? { ...c, name: newName, modifiedDate: new Date().toISOString().split('T')[0] }
      : c
    ));
    if (card) logActivity(`Renamed Card "${card.name}" to "${newName}"`);
  };

  const deleteCard = (id) => {
    const card = cards.find(c => c.id === id);
    setCards(prev => prev.filter(c => c.id !== id));
    setFields(prev => prev.filter(f => f.cardId !== id));
    if (selectedCardId === id) {
      const remaining = cards.filter(c => c.id !== id);
      setSelectedCardId(remaining.length > 0 ? remaining[0].id : null);
    }
    if (card) logActivity(`Deleted Card "${card.name}"`);
  };

  const addField = (fieldData) => {
    const newField = { id: `f${Date.now()}`, ...fieldData };
    setFields(prev => [...prev, newField]);
    const card = cards.find(c => c.id === fieldData.cardId);
    logActivity(`Added Field "${fieldData.name}" to ${card ? card.name : 'a card'}`);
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
    cards,
    fields,
    activity,
    activeView,
    setActiveView,
    selectedCardId,
    setSelectedCardId,
    addCard,
    updateCard,
    deleteCard,
    addField,
    updateField,
    deleteField,
  };

  return (
    <CardContext.Provider value={value}>
      {children}
    </CardContext.Provider>
  );
};
