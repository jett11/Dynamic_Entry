import React from 'react';
import { useCards } from '../context/CardContext';
import {
  FileText, Users, Building2, UserCircle, Package, CreditCard,
  Layers, ArrowRight, Settings, Download
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Each card category gets its own icon, accent color, and description
const CARD_THEMES = {
  'Document Details': {
    icon: FileText,
    accent: '#4FA8A8',
    accentBg: '#EAF6F5',
    borderColor: '#7CC8C8',
    description: 'Manage document metadata, upload workflows, and classification fields.',
  },
  'Employee Details': {
    icon: Users,
    accent: '#6366F1',
    accentBg: '#EEF2FF',
    borderColor: '#A5B4FC',
    description: 'Configure employee profile fields, roles, and HR data structures.',
  },
  'Vendor Details': {
    icon: Building2,
    accent: '#0891B2',
    accentBg: '#ECFEFF',
    borderColor: '#67E8F9',
    description: 'Define vendor onboarding fields, contract types, and compliance data.',
  },
  'Customer Details': {
    icon: UserCircle,
    accent: '#059669',
    accentBg: '#ECFDF5',
    borderColor: '#6EE7B7',
    description: 'Capture customer information, segments, and relationship data.',
  },
  'Shipment Details': {
    icon: Package,
    accent: '#D97706',
    accentBg: '#FFFBEB',
    borderColor: '#FCD34D',
    description: 'Track shipment metadata, delivery status, and logistics fields.',
  },
  'Payment Details': {
    icon: CreditCard,
    accent: '#DC2626',
    accentBg: '#FEF2F2',
    borderColor: '#FCA5A5',
    description: 'Configure payment fields, transaction types, and approval workflows.',
  },
};

const DEFAULT_THEME = {
  icon: Layers,
  accent: '#4FA8A8',
  accentBg: '#EAF6F5',
  borderColor: '#7CC8C8',
  description: 'Configure this card module by adding and managing its fields.',
};

export default function AllCards() {
  const { cards, fields, setActiveView, setSelectedCardId } = useCards();

  const handleCardClick = (cardId) => {
    setSelectedCardId(cardId);
    setActiveView('Configuration');
  };

  const exportToPDF = () => {
    try {
      const doc = new jsPDF('p', 'pt', 'a4');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.text('Dynamic Cards Section Report', 14, 22);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 36);

      let startY = 52;

      cards.forEach((card) => {
        if (startY > 760) {
          doc.addPage();
          startY = 40;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(`Section: ${card.name}`, 14, startY);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(80, 80, 80);
        doc.text(`Status: ${card.status} | Created: ${card.createdDate} | Last Modified: ${card.modifiedDate}`, 14, startY + 14);

        const cardFields = fields.filter(f => f.cardId === card.id);

        if (cardFields.length > 0) {
          autoTable(doc, {
            startY: startY + 18,
            head: [['Field Name', 'Field Type', 'Required', 'Options / Default']],
            body: cardFields.map(field => {
              let extraInfo = '';
              if (field.type === 'Dropdown' || field.type === 'Radio Button') {
                extraInfo = field.options ? field.options.join(', ') : '';
              } else if (field.defaultValue) {
                extraInfo = `Default: ${field.defaultValue}`;
              }
              return [field.name, field.type, field.required ? 'Yes' : 'No', extraInfo];
            }),
            theme: 'grid',
            headStyles: { fillColor: [8, 145, 178] },
            styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak' },
            columnStyles: { 0: { cellWidth: 100 }, 1: { cellWidth: 60 }, 2: { cellWidth: 40 }, 3: { cellWidth: 320 } },
            margin: { left: 14, right: 14 },
          });
          startY = doc.lastAutoTable.finalY + 12;
        } else {
          doc.setFontSize(9);
          doc.setTextColor(120, 120, 120);
          doc.text('No configured fields for this section.', 14, startY + 18);
          startY += 30;
        }
      });

      doc.save('cards_section_report.pdf');
    } catch (error) {
      console.error("PDF Generation Error:", error);
      alert("There was an error generating the PDF. Please check the console.");
    }
  };

  return (
    <div className="flex-1 p-8 overflow-auto relative bg-[linear-gradient(135deg,#99F6E4_0%,#C7D2FE_50%,#FFFBEB_100%)]">
      <div className="max-w-6xl mx-auto space-y-8 relative z-10">

        <header className="border-b border-[#DCEAEA] pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-[#1F2937] mb-1 flex items-center gap-3">
              <Layers className="text-[#4FA8A8]" size={30} />
              All Cards Directory
            </h1>
            <p className="text-[#6B7280]">Browse configurable business modules. Click any card to manage its fields.</p>
          </div>
          <button 
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#DCEAEA] hover:bg-[#F1F8F8] text-[#0891B2] rounded-[10px] font-semibold transition-colors shadow-sm"
          >
            <Download size={18} /> Export PDF
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(card => {
            const theme = CARD_THEMES[card.name] || DEFAULT_THEME;
            const Icon = theme.icon;

            return (
              <div
                key={card.id}
                className="bg-white/95 backdrop-blur-md rounded-2xl border-l-[5px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col overflow-hidden group"
                style={{
                  borderLeftColor: theme.accent,
                  borderTop: '1px solid #E2E8F0',
                  borderRight: '1px solid #E2E8F0',
                  borderBottom: '1px solid #E2E8F0',
                }}
              >
                {/* Card Header & Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-xs"
                        style={{ background: theme.accentBg }}
                      >
                        <Icon size={18} style={{ color: theme.accent }} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-[#0F172A] text-[15px] leading-tight truncate">
                          {card.name}
                        </h3>
                        <p className="text-[11px] text-[#94A3B8] mt-0.5">Last updated {card.modifiedDate}</p>
                      </div>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed mb-4">
                      {theme.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 pb-4">
                  <button
                    onClick={() => handleCardClick(card.id)}
                    className="w-full text-xs font-semibold text-[#334155] bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] py-2 px-3 rounded-xl flex items-center justify-between transition-colors shadow-xs"
                  >
                    <span className="flex items-center gap-1.5">
                      <Settings size={13} className="text-[#64748B]" />
                      Open Workspace
                    </span>
                    <ArrowRight size={13} className="text-[#94A3B8] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}

          {cards.length === 0 && (
            <div className="col-span-full py-16 text-center text-[#6B7280] border-2 border-dashed border-[#DCEAEA] rounded-xl">
              <Layers size={48} className="mx-auto mb-4 text-[#DCEAEA]" />
              <p className="text-lg font-semibold text-[#1F2937]">No cards found.</p>
              <p className="text-sm mt-1 mb-5">Create your first card module to get started.</p>
              <button
                onClick={() => setActiveView('Configuration')}
                className="btn-primary"
              >
                Create Card
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
