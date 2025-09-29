import React, { useState } from 'react';
import './App.css';

function App() {
  // From Section
  const [fromName, setFromName] = useState('');
  const [fromEmail, setFromEmail] = useState('');
  const [fromAddress, setFromAddress] = useState('');
  const [fromPhone, setFromPhone] = useState('');

  // To Section
  const [toName, setToName] = useState('');
  const [toEmail, setToEmail] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [toPhone, setToPhone] = useState('');

  // Invoice Details
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState('');
  const [dueDate, setDueDate] = useState('');

  // Items
  const [items, setItems] = useState([
    { description: '', quantity: '', price: '', discount: '', tax: '' }
  ]);

  // Other Details
  const [currency, setCurrency] = useState('USD');
  const [shipping, setShipping] = useState('0');
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [paymentDetails, setPaymentDetails] = useState('');
  const [terms, setTerms] = useState('');
  const [notes, setNotes] = useState('');
  const [signature, setSignature] = useState('');
  const [logo, setLogo] = useState(null);

  // Handle Logo Upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  // Add new item
  const addItem = () => {
    setItems([...items, { description: '', quantity: '', price: '', discount: '', tax: '' }]);
  };

  // Remove item
  const removeItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  // Update item
  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  // Calculate item total
  const calculateItemTotal = (item) => {
    const quantity = parseFloat(item.quantity) || 0;
    const price = parseFloat(item.price) || 0;
    const discount = parseFloat(item.discount) || 0;
    const tax = parseFloat(item.tax) || 0;

    const subtotal = quantity * price;
    const afterDiscount = subtotal - (subtotal * discount / 100);
    const total = afterDiscount + (afterDiscount * tax / 100);

    return total;
  };

  // Calculate totals
  const calculateTotals = () => {
    const itemsTotal = items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
    const shippingCost = parseFloat(shipping) || 0;
    const grandTotal = itemsTotal + shippingCost;

    return {
      subtotal: itemsTotal,
      shipping: shippingCost,
      total: grandTotal
    };
  };

  // Generate PDF
  const generatePDF = async () => {
    const totals = calculateTotals();

    // Create invoice HTML
    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
            .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #2c3e50; padding-bottom: 20px; }
            .header h1 { color: #2c3e50; margin: 0; font-size: 36px; }
            .invoice-details { text-align: center; margin: 20px 0; color: #666; }
            .two-column { display: flex; justify-content: space-between; margin: 30px 0; }
            .column { width: 48%; }
            .section-title { font-weight: bold; color: #2c3e50; margin-bottom: 10px; border-bottom: 2px solid #2c3e50; padding-bottom: 5px; font-size: 16px; }
            .info-block { background: #f9f9f9; padding: 15px; border-radius: 5px; }
            table { width: 100%; border-collapse: collapse; margin: 30px 0; }
            th { background-color: #2c3e50; color: white; padding: 12px; text-align: left; font-size: 14px; }
            td { padding: 12px; border-bottom: 1px solid #ddd; }
            tr:hover { background-color: #f5f5f5; }
            .totals { margin-top: 30px; text-align: right; }
            .totals-table { display: inline-block; min-width: 300px; }
            .totals-row { display: flex; justify-content: space-between; margin: 8px 0; padding: 8px; }
            .grand-total { font-size: 1.3em; color: #2c3e50; border-top: 3px solid #2c3e50; padding-top: 15px; margin-top: 15px; font-weight: bold; }
            .payment-section { margin: 30px 0; padding: 15px; background: #f0f8ff; border-left: 4px solid #3498db; }
            .terms-section { margin-top: 30px; padding: 20px; background-color: #fff9e6; border-left: 4px solid #f39c12; border-radius: 5px; }
            .signature-section { margin-top: 40px; padding-top: 20px; border-top: 2px solid #eee; }
            .notes-section { margin-top: 30px; padding: 15px; background: #f0f0f0; border-radius: 5px; }
            .logo { max-width: 150px; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            ${logo ? `<img src="${logo}" alt="Logo" class="logo" />` : ''}
            <h1>INVOICE</h1>
            <div class="invoice-details">
              <p><strong>Invoice #:</strong> ${invoiceNumber || 'N/A'}</p>
              <p><strong>Date:</strong> ${invoiceDate || 'N/A'} | <strong>Due Date:</strong> ${dueDate || 'N/A'}</p>
            </div>
          </div>

          <div class="two-column">
            <div class="column">
              <div class="section-title">FROM</div>
              <div class="info-block">
                <p><strong>${fromName || 'N/A'}</strong></p>
                <p>${fromEmail || ''}</p>
                <p>${fromPhone || ''}</p>
                <p>${fromAddress || ''}</p>
              </div>
            </div>
            <div class="column">
              <div class="section-title">BILL TO</div>
              <div class="info-block">
                <p><strong>${toName || 'N/A'}</strong></p>
                <p>${toEmail || ''}</p>
                <p>${toPhone || ''}</p>
                <p>${toAddress || ''}</p>
              </div>
            </div>
          </div>

          <div class="section-title">ITEMS</div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Description</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Price</th>
                <th style="text-align: right;">Discount</th>
                <th style="text-align: right;">Tax</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((item, index) => {
                const itemTotal = calculateItemTotal(item);
                return `
                  <tr>
                    <td>${index + 1}</td>
                    <td><strong>${item.description || '-'}</strong></td>
                    <td style="text-align: center;">${item.quantity || 0}</td>
                    <td style="text-align: right;">${currency} ${parseFloat(item.price || 0).toFixed(2)}</td>
                    <td style="text-align: right;">${item.discount || 0}%</td>
                    <td style="text-align: right;">${item.tax || 0}%</td>
                    <td style="text-align: right;"><strong>${currency} ${itemTotal.toFixed(2)}</strong></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <div class="totals">
            <div class="totals-table">
              <div class="totals-row">
                <span>Subtotal:</span>
                <span><strong>${currency} ${totals.subtotal.toFixed(2)}</strong></span>
              </div>
              <div class="totals-row">
                <span>Shipping:</span>
                <span><strong>${currency} ${totals.shipping.toFixed(2)}</strong></span>
              </div>
              <div class="totals-row grand-total">
                <span>TOTAL:</span>
                <span>${currency} ${totals.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div class="payment-section">
            <div class="section-title">PAYMENT METHOD</div>
            <p><strong>${paymentMethod}</strong></p>
            ${paymentDetails ? `<p>${paymentDetails}</p>` : ''}
          </div>

          ${notes ? `
            <div class="notes-section">
              <div class="section-title">NOTES</div>
              <p>${notes}</p>
            </div>
          ` : ''}

          ${signature ? `
            <div class="signature-section">
              <div class="section-title">AUTHORIZED SIGNATURE</div>
              <p style="font-style: italic; font-size: 20px; margin-top: 20px;">${signature}</p>
            </div>
          ` : ''}

          ${terms ? `
            <div class="terms-section">
              <div class="section-title">TERMS & CONDITIONS</div>
              <p>${terms}</p>
            </div>
          ` : ''}
        </body>
      </html>
    `;

    // Open in new window for download
    const printWindow = window.open('', '_blank');
    printWindow.document.write(invoiceHTML);
    printWindow.document.close();
    printWindow.focus();

    // Wait a bit then print
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  // Send via Email
  const sendEmail = () => {
    const totals = calculateTotals();
    const subject = `Invoice ${invoiceNumber || 'N/A'}`;
    const body = `
Dear ${toName},

Please find your invoice details below:

Invoice Number: ${invoiceNumber}
Date: ${invoiceDate}
Due Date: ${dueDate}

Total Amount: ${currency} ${totals.total.toFixed(2)}

Payment Method: ${paymentMethod}
${paymentDetails ? `Details: ${paymentDetails}` : ''}

${notes ? `Notes: ${notes}` : ''}

Best regards,
${fromName}
    `.trim();

    window.location.href = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const totals = calculateTotals();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Simple Invoice Generator</h1>
        <p>Create professional invoices in seconds (Built by Samuel Ajibola)</p>
      </header>

      <div className="container">
        {/* Logo Upload */}
        <div className="section">
          <h2>🏢 Company Logo</h2>
          <input type="file" accept="image/*" onChange={handleLogoUpload} />
          {logo && (
            <div style={{ marginTop: '10px' }}>
              <img src={logo} alt="Logo" style={{ maxWidth: '150px', maxHeight: '150px' }} />
            </div>
          )}
        </div>

        {/* Invoice Details */}
        <div className="section">
          <h2>📋 Invoice Details</h2>
          <div className="form-row">
            <input
              type="text"
              placeholder="Invoice Number (e.g., INV-001)"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
            />
            <input
              type="date"
              placeholder="Invoice Date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
            />
            <input
              type="date"
              placeholder="Due Date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        {/* From and To Sections */}
        <div className="two-column-grid">
          {/* From Section */}
          <div className="section">
            <h2>👤 From (Your Details)</h2>
            <input
              type="text"
              placeholder="Name/Company Name"
              value={fromName}
              onChange={(e) => setFromName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={fromEmail}
              onChange={(e) => setFromEmail(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={fromPhone}
              onChange={(e) => setFromPhone(e.target.value)}
            />
            <textarea
              placeholder="Address"
              value={fromAddress}
              onChange={(e) => setFromAddress(e.target.value)}
              rows="3"
            />
          </div>

          {/* To Section */}
          <div className="section">
            <h2>👥 Bill To (Client Details)</h2>
            <input
              type="text"
              placeholder="Name/Company Name"
              value={toName}
              onChange={(e) => setToName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={toEmail}
              onChange={(e) => setToEmail(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={toPhone}
              onChange={(e) => setToPhone(e.target.value)}
            />
            <textarea
              placeholder="Address"
              value={toAddress}
              onChange={(e) => setToAddress(e.target.value)}
              rows="3"
            />
          </div>
        </div>

        {/* Items Section */}
        <div className="section">
          <h2>🛒 Items</h2>
          {items.map((item, index) => (
            <div key={index} className="item-card">
              <div className="item-header">
                <h3>Item {index + 1}</h3>
                {items.length > 1 && (
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(index)}
                  >
                    ✕ Remove
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Description"
                value={item.description}
                onChange={(e) => updateItem(index, 'description', e.target.value)}
              />
              <div className="form-row">
                <input
                  type="number"
                  placeholder="Quantity"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={item.price}
                  onChange={(e) => updateItem(index, 'price', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Discount %"
                  value={item.discount}
                  onChange={(e) => updateItem(index, 'discount', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Tax %"
                  value={item.tax}
                  onChange={(e) => updateItem(index, 'tax', e.target.value)}
                />
              </div>
              <div className="item-total">
                Item Total: {currency} {calculateItemTotal(item).toFixed(2)}
              </div>
            </div>
          ))}
          <button className="add-btn" onClick={addItem}>
            + Add Item
          </button>
        </div>

        {/* Additional Details */}
        <div className="section">
          <h2>💰 Additional Details</h2>
          <div className="form-row">
            <div>
              <label>Currency</label>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="NGN">NGN (₦)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>
            <div>
              <label>Shipping Cost</label>
              <input
                type="number"
                placeholder="0.00"
                value={shipping}
                onChange={(e) => setShipping(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Totals Display */}
        <div className="totals-section">
          <div className="totals-row">
            <span>Subtotal:</span>
            <span>{currency} {totals.subtotal.toFixed(2)}</span>
          </div>
          <div className="totals-row">
            <span>Shipping:</span>
            <span>{currency} {totals.shipping.toFixed(2)}</span>
          </div>
          <div className="totals-row grand-total">
            <span>Total:</span>
            <span>{currency} {totals.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="section">
          <h2>💳 Payment Method</h2>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="PayPal">PayPal</option>
          </select>
          <textarea
            placeholder="Enter payment details (e.g., Bank account info or PayPal email)"
            value={paymentDetails}
            onChange={(e) => setPaymentDetails(e.target.value)}
            rows="3"
          />
        </div>

        {/* Notes, Terms, Signature */}
        <div className="section">
          <h2>📝 Notes & Terms</h2>
          <textarea
            placeholder="Add additional notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="3"
          />
          <textarea
            placeholder="Enter terms and conditions"
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
            rows="3"
          />
          <input
            type="text"
            placeholder="Authorized Signature"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
          />
        </div>

        {/* Actions */}
        <div className="actions">
          <button className="download-btn" onClick={generatePDF}>
            ⬇️ Download Invoice (PDF)
          </button>
          <button className="email-btn" onClick={sendEmail}>
            ✉️ Send via Email
          </button>
        </div>
      </div>

      <footer className="footer">
        <p>⚡ Happy Invoicing </p>

      </footer>
    </div>
  );
}

export default App;
