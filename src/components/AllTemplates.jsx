import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTemplates } from '../context/TemplateContext';
import { INITIAL_RECORDS } from '../data/templateRecords';
import {
  FileText, Users, Building2, UserCircle, Package, CreditCard,
  Layers, ArrowRight, Settings, Download
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Each template category gets its own icon, accent color, and description
const TEMPLATE_THEMES = {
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
  description: 'Configure this template module by adding and managing its fields.',
};

const SAMPLE_TEMPLATE_RECORDS = {
  'Document Details': [
    { label: 'Document Number', value: 'DOC-10001' },
    { label: 'Upload Date', value: '13-Jun-2026' },
    { label: 'Status', value: 'Approved' },
  ],
  'Employee Details': [
    { label: 'Employee Name', value: 'John Smith' },
    { label: 'Employee ID', value: 'EMP001' },
    { label: 'Department', value: 'Finance' },
    { label: 'Joining Date', value: '10-Jan-2026' },
  ],
  'Vendor Details': [
    { label: 'Vendor ID', value: 'VND-2048' },
    { label: 'Contract Status', value: 'Active' },
    { label: 'Primary Contact', value: 'Ava Patel' },
  ],
  'Customer Details': [
    { label: 'Customer Name', value: 'Maya Johnson' },
    { label: 'Customer ID', value: 'CUST-9001' },
    { label: 'Segment', value: 'Enterprise' },
  ],
  'Shipment Details': [
    { label: 'Shipment ID', value: 'SHIP-7721' },
    { label: 'Delivery Status', value: 'In Transit' },
    { label: 'Destination', value: 'Singapore' },
  ],
  'Payment Details': [
    { label: 'Payment Reference', value: 'PAY-5012' },
    { label: 'Amount', value: '$24,500.00' },
    { label: 'Status', value: 'Completed' },
  ],
};

export default function AllTemplates() {
  const navigate = useNavigate();
  const { templates, fields } = useTemplates();

  const handleTemplateClick = (templateId) => {
    const selected = templates.find(template => template.id === templateId);
    if (selected) {
      const slug = selected.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      navigate(`/templates/${slug}`);
    }
  };


  const exportToPDF = () => {
    try {
      const doc = new jsPDF('p', 'pt', 'a4');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.text('Dynamic Templates Report', 14, 22);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 36);

      let startY = 52;

      templates.forEach((template) => {
        if (startY > 760) {
          doc.addPage();
          startY = 40;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(`Section: ${template.name}`, 14, startY);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(80, 80, 80);
        doc.text(`Status: ${template.status} | Created: ${template.createdDate} | Last Modified: ${template.modifiedDate}`, 14, startY + 14);

        const templateFields = fields.filter(f => f.templateId === template.id);
        const recordRows = (INITIAL_RECORDS[template.name] || []).map(record => {
          const values = Object.entries(record).filter(([key]) => !['id', 'name'].includes(key));
          return [record.id || 'Record', values.map(([, value]) => value).join(' | ')];
        });

        if (templateFields.length > 0) {
          autoTable(doc, {
            startY: startY + 18,
            head: [['Field Name', 'Field Type', 'Required', 'Options / Default']],
            body: templateFields.map(field => {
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
          startY = doc.lastAutoTable.finalY + 18;
        } else {
          doc.setFontSize(9);
          doc.setTextColor(120, 120, 120);
          doc.text('No configured fields for this section.', 14, startY + 18);
          startY += 28;
        }

        if (recordRows.length > 0) {
          if (startY > 740) {
            doc.addPage();
            startY = 40;
          }
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(10);
          doc.setTextColor(0, 0, 0);
          doc.text('Records in this section', 14, startY + 6);
          autoTable(doc, {
            startY: startY + 12,
            head: [['Record ID', 'Details']],
            body: recordRows,
            theme: 'grid',
            headStyles: { fillColor: [79, 168, 168] },
            styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak' },
            columnStyles: { 0: { cellWidth: 80 }, 1: { cellWidth: 430 } },
            margin: { left: 14, right: 14 },
          });
          startY = doc.lastAutoTable.finalY + 18;
        }
      });

      doc.save('templates_section_report.pdf');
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
              All Templates Directory
            </h1>
            <p className="text-[#6B7280]">Browse configurable business structures. Click any template to manage its fields.</p>
          </div>
          <button 
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#DCEAEA] hover:bg-[#F1F8F8] text-[#0891B2] rounded-[10px] font-semibold transition-colors shadow-sm"
          >
            <Download size={18} /> Export PDF
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map(template => {
            const theme = TEMPLATE_THEMES[template.name] || DEFAULT_THEME;
            const Icon = theme.icon;

            return (
              <article
                key={template.id}
                className="bg-white/95 backdrop-blur-md rounded-2xl border border-[#E2E8F0] shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Template Header & Body */}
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
                          {template.name}
                        </h3>
                        <p className="text-[11px] text-[#94A3B8] mt-0.5">Last updated {template.modifiedDate}</p>
                      </div>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed mb-4">
                      {theme.description}
                    </p>
                  </div>
                </div>

                {/* Template Footer */}
                <div className="px-5 pb-4">
                  <button
                    onClick={() => handleTemplateClick(template.id)}
                    className="w-full text-xs font-semibold text-[#334155] bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] py-2 px-3 rounded-xl flex items-center justify-between transition-colors shadow-xs"
                  >
                    <span className="flex items-center gap-1.5">
                      <Settings size={13} className="text-[#64748B]" />
                      View Details
                    </span>
                    <ArrowRight size={13} className="text-[#94A3B8] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}

          {templates.length === 0 && (
            <div className="col-span-full py-16 text-center text-[#6B7280] border-2 border-dashed border-[#DCEAEA] rounded-xl">
              <Layers size={48} className="mx-auto mb-4 text-[#DCEAEA]" />
              <p className="text-lg font-semibold text-[#1F2937]">No templates found.</p>
              <p className="text-sm mt-1 mb-5">Create your first template module to get started.</p>
              <button
                onClick={() => setActiveView('Configuration')}
                className="btn-primary"
              >
                Create Template
              </button>
            </div>
          )}
        </div>


      </div>
    </div>
  );
}
