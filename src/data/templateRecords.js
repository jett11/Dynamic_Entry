export const INITIAL_RECORDS = {
  'Employee Details': [
    { id: 'EMP001', name: 'John Smith', 'Employee ID': 'EMP001', 'First Name': 'John', 'Last Name': 'Smith', Department: 'Finance', Designation: 'Senior Analyst', 'Joining Date': '15-Jan-2022', Status: 'Active' },
    { id: 'EMP002', name: 'David Brown', 'Employee ID': 'EMP002', 'First Name': 'David', 'Last Name': 'Brown', Department: 'Human Resources', Designation: 'HR Manager', 'Joining Date': '10-Mar-2021', Status: 'Active' },
    { id: 'EMP003', name: 'Sarah Wilson', 'Employee ID': 'EMP003', 'First Name': 'Sarah', 'Last Name': 'Wilson', Department: 'Information Technology', Designation: 'Software Engineer', 'Joining Date': '05-Jul-2023', Status: 'Active' },
  ],
  'Document Details': [
    { id: 'DOC-10001', name: 'Quarterly Report', Category: 'Finance', 'Document Number': 'DOC-10001', 'Upload Date': '13-Jun-2026', Status: 'Approved', Owner: 'A. Sharma' },
    { id: 'DOC-10002', name: 'Policy Update', Category: 'HR', 'Document Number': 'DOC-10002', 'Upload Date': '15-Jun-2026', Status: 'Pending', Owner: 'L. Patel' },
  ],
  'Vendor Details': [
    { id: 'VND-2048', name: 'Ava Patel', 'Vendor ID': 'VND-2048', 'Vendor Name': 'Ava Patel', 'Contact Person': 'Ava Patel', Email: 'ava@northstar.com', Phone: '555-0102', Status: 'Active' },
  ],
  'Customer Details': [
    { id: 'CUST-9001', name: 'Maya Johnson', 'Customer ID': 'CUST-9001', 'Customer Name': 'Maya Johnson', Email: 'maya@sample.com', Phone: '555-0107', 'Account Type': 'Enterprise', Region: 'North America' },
  ],
  'Shipment Details': [
    { id: 'SHIP-7721', name: 'Shipment 7721', 'Shipment ID': 'SHIP-7721', 'Tracking Number': 'TRK-7721', Carrier: 'BlueExpress', Origin: 'Mumbai', Destination: 'Singapore', Status: 'In Transit' },
  ],
  'Payment Details': [
    { id: 'PAY-5012', name: 'Invoice 5012', 'Payment ID': 'PAY-5012', 'Invoice Number': 'INV-5012', Amount: '$24,500.00', 'Payment Method': 'Bank Transfer', 'Payment Date': '14-Jun-2026', Status: 'Completed' },
  ],
};

export const getRecordLabel = (record) => {
  if (record?.name) return record.name;

  const fallback = Object.entries(record || {}).find(([key, value]) =>
    !['id', 'name'].includes(key) && typeof value === 'string' && value.trim().length > 0
  );

  return fallback ? fallback[1] : record?.id || 'Record';
};
