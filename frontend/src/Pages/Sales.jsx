import React, { useState, useEffect } from "react";
import {
  FiLayout,
  FiUsers,
  FiPackage,
  FiShoppingCart,
  FiShoppingBag,
  FiPercent,
  FiFileText,
  FiBarChart2,
  FiSettings,
  FiPaperclip,
  FiEdit2,
  FiChevronDown,
  FiX,
  FiMoreHorizontal,
} from "react-icons/fi";
import { FaLandmark, FaBarcode } from "react-icons/fa";

const SidebarItem = ({ icon: Icon, label, active = false }) => (
  <div
    className={`flex items-center space-x-3 px-4 py-3 cursor-pointer ${
      active
        ? "bg-white text-slate-800 border-l-4 border-blue-600"
        : "text-slate-300 hover:bg-slate-700 hover:text-white"
    }`}
  >
    <Icon size={18} />
    <span className="font-medium text-sm">{label}</span>
  </div>
);

const TabItem = ({ label, active = false }) => (
  <div
    className={`px-4 py-3 cursor-pointer text-sm font-medium ${
      active
        ? "text-blue-600 border-b-2 border-blue-600"
        : "text-slate-500 hover:text-slate-700"
    }`}
  >
    {label}
  </div>
);

const InputGroup = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  width = "w-full",
  redLabel = false,
  hasSettings = false,
}) => (
  <div className={`flex flex-col space-y-1 ${width}`}>
    <label
      className={`text-xs font-semibold ${
        redLabel ? "text-black-400" : "text-slate-500"
      } flex items-center gap-1`}
    >
      {label}
      {hasSettings && <FiSettings size={12} className="text-slate-400" />}
    </label>
    <div className="relative">
      <input
        type={type}
        className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-700 placeholder-slate-400"
        placeholder={placeholder}
        {...(onChange ? { value, onChange } : { defaultValue: value })}
      />
      {Icon && (
        <Icon className="absolute right-2 top-2 text-slate-400" size={14} />
      )}
    </div>
  </div>
);

const App = () => {
  const [items, setItems] = useState([
    {
      id: Date.now(),
      name: "",
      description: "",
      qty: 1,
      stock: 0,
      mrp: 0,
      rate: 0,
      discount: 0,
      tax: 10, // 10%
      taxAmt: 0,
      total: 0,
    },
  ]);
  const [adjustment, setAdjustment] = useState(0.01);
  const [inventory, setInventory] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/inventory")
      .then((res) => res.json())
      .then((data) => setInventory(data))
      .catch((e) => console.log(e));

    // Fetch Customers
    fetch("http://localhost:5000/api/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data))
      .catch((e) => console.log(e));
  }, []);

  const handleItemChange = (id, field, value) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const newItem = { ...item, [field]: value };

          if (field === "name") {
            const product = inventory.find((p) => p.name === value);
            if (product) {
              newItem.rate = product.price;
              newItem.mrp = product.price;
              newItem.stock = product.quantity;
              newItem.description = product.description || "";
            }
          }

          // Recalculate totals
          const qty = parseFloat(newItem.qty) || 0;
          const rate = parseFloat(newItem.rate) || 0;
          const discount = parseFloat(newItem.discount) || 0;
          const taxRate = parseFloat(newItem.tax) || 0;

          // Logic: Rate * Qty - Discount = Total (Tax Inclusive)
          const baseAmount = qty * rate;
          const discountAmount = baseAmount * (discount / 100);
          const totalInclusive = baseAmount - discountAmount;

          // Back calculate tax from the inclusive total
          const taxAmount =
            totalInclusive - totalInclusive / (1 + taxRate / 100);

          return { ...newItem, total: totalInclusive, taxAmt: taxAmount };
        }
        return item;
      })
    );
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: "",
      description: "",
      qty: 1,
      stock: 0,
      mrp: 0,
      rate: 0,
      discount: 0,
      tax: 10,
      taxAmt: 0,
      total: 0,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Calculate Footer Totals
  const subtotal = items.reduce((sum, item) => sum + (item.total || 0), 0);
  const totalTax = items.reduce((sum, item) => sum + (item.taxAmt || 0), 0);
  const grandTotal = subtotal + (parseFloat(adjustment) || 0);

  const printInvoice = (data) => {
    const now = new Date();
    const timeString = now.toTimeString().split(" ")[0].replace(/:/g, "-");
    const fileName = `${data.customerName}_${data.date}_${timeString}`;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>${fileName}</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; }
            .header { display: flex; justify-content: space-between; margin-bottom: 40px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
            .company-name { font-size: 28px; font-weight: bold; color: #2563eb; }
            .invoice-title { font-size: 24px; font-weight: bold; text-align: right; margin-bottom: 10px; }
            .meta-data { text-align: right; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            th { background: #f8fafc; padding: 12px; text-align: left; border-bottom: 2px solid #e2e8f0; font-weight: 600; }
            td { padding: 12px; border-bottom: 1px solid #e2e8f0; }
            .text-right { text-align: right; }
            .totals { width: 300px; margin-left: auto; }
            .row { display: flex; justify-content: space-between; padding: 8px 0; }
            .grand-total { font-weight: bold; font-size: 18px; border-top: 2px solid #333; margin-top: 10px; padding-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="company-name">Janta Automobile</div>
              <div>Kadgaon, 416210</div>
              <div>Phone: 9150929090</div>
            </div>
            <div>
              <div class="invoice-title">INVOICE</div>
              <div class="meta-data">
                <div><strong>Invoice #:</strong> ${data.invoiceNo}</div>
                <div><strong>Invoice Date:</strong> ${data.date}</div>
                <div><strong>Due Date:</strong> ${data.dueDate || "-"}</div>
                <div><strong>Customer:</strong> ${data.customerName}</div>
              </div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Description</th>
                <th class="text-right">Qty</th>
                <th class="text-right">Rate</th>
                <th class="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              ${data.items
                .map(
                  (item) => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.description || "-"}</td>
                  <td class="text-right">${item.qty}</td>
                  <td class="text-right">${Number(item.rate).toFixed(2)}</td>
                  <td class="text-right">${Number(item.total).toFixed(2)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>

          <div class="totals">
            <div class="row">
              <span>Subtotal:</span>
              <span>${Number(data.subtotal).toFixed(2)}</span>
            </div>
            <div class="row">
              <span>Tax:</span>
              <span>${Number(data.totalTax).toFixed(2)}</span>
            </div>
            <div class="row">
              <span>Adjustment:</span>
              <span>${Number(data.adjustment).toFixed(2)}</span>
            </div>
            <div class="row grand-total">
              <span>Grand Total:</span>
              <span>${Number(data.grandTotal).toFixed(2)}</span>
            </div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleSave = async () => {
    const invoiceData = {
      invoiceNo: "INV-96", // Dynamic in real app
      date: invoiceDate,
      dueDate: dueDate,
      customerName: selectedCustomer || "Walk-in Customer",
      items: items,
      subtotal,
      totalTax,
      adjustment,
      grandTotal,
    };

    try {
      const response = await fetch("http://localhost:5000/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoiceData),
      });
      if (response.ok) {
        alert("Invoice saved successfully!");
        printInvoice(invoiceData);
        setItems([
          {
            id: Date.now(),
            name: "",
            description: "",
            qty: 1,
            stock: 0,
            mrp: 0,
            rate: 0,
            discount: 0,
            tax: 10,
            taxAmt: 0,
            total: 0,
          },
        ]);
      }
    } catch (err) {
      console.error("Error saving invoice:", err);
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navigation Tabs */}

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="bg-white shadow-sm rounded-lg border border-slate-200 min-h-full flex flex-col relative pb-20">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
              <h1 className="text-xl font-bold text-slate-800">Add Invoice</h1>
            </div>

            <div className="p-6 space-y-6 flex-1">
              {/* Form Top Section */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-3">
                  <div className="flex flex-col space-y-1">
                    <label className="text-xs font-semibold text-slate-500">
                      Customer Name
                    </label>
                    <div className="relative">
                      <select
                        value={selectedCustomer}
                        onChange={(e) => setSelectedCustomer(e.target.value)}
                        className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm bg-slate-50 text-slate-600 appearance-none focus:outline-none focus:border-blue-500"
                      >
                        <option value="">Select Customer</option>
                        {customers.map((c) => (
                          <option key={c._id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <FiChevronDown
                        className="absolute right-2 top-2 text-slate-400 pointer-events-none"
                        size={14}
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <InputGroup
                    label="Invoice Date"
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <InputGroup
                    label="Due Date"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <InputGroup
                    label="Invoice #"
                    value="INV-96"
                    hasSettings={true}
                  />
                </div>

                <div className="md:col-span-1">
                  <InputGroup label="Order #" />
                </div>

                <div className="md:col-span-2">
                  <div className="flex flex-col space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-slate-500">
                        Place of Supply
                      </label>
                    </div>
                    <div className="flex gap-2 items-center">
                      <div className="relative w-full">
                        <select className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm bg-slate-50 text-slate-600 appearance-none focus:outline-none focus:border-blue-500">
                          <option>State/Province</option>
                        </select>
                        <FiChevronDown
                          className="absolute right-2 top-2 text-slate-400 pointer-events-none"
                          size={14}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <a
                        href="#"
                        className="text-xs text-blue-500 hover:underline"
                      >
                        more details..
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price List Row */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pt-2">
                <div className="w-full md:w-64">
                  <div className="flex flex-col space-y-1">
                    <label className="text-xs font-semibold text-slate-500">
                      Price List
                    </label>
                    <div className="relative">
                      <select className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm bg-slate-50 text-slate-600 appearance-none focus:outline-none focus:border-blue-500">
                        <option>Search Price List</option>
                      </select>
                      <FiChevronDown
                        className="absolute right-2 top-2 text-slate-400 pointer-events-none"
                        size={14}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Item Rates Are
                  </span>
                  <div className="relative w-32">
                    <select className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm bg-slate-50 text-slate-600 appearance-none focus:outline-none focus:border-blue-500">
                      <option>Tax Inclusive</option>
                    </select>
                    <FiChevronDown
                      className="absolute right-2 top-2 text-slate-400 pointer-events-none"
                      size={14}
                    />
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="mt-4 overflow-x-auto border border-slate-200 rounded-lg">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-3 py-3 text-left text-xs font-bold text-slate-600 tracking-wider w-40">
                        Item{" "}
                        <FaBarcode
                          className="inline ml-1 text-slate-400"
                          size={16}
                        />
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-bold text-slate-600 tracking-wider">
                        Description
                      </th>
                      <th className="px-3 py-3 text-right text-xs font-bold text-slate-600 tracking-wider w-20">
                        Qty
                      </th>
                      <th className="px-3 py-3 text-right text-xs font-bold text-slate-600 tracking-wider w-20">
                        MRP
                      </th>
                      <th className="px-3 py-3 text-right text-xs font-bold text-slate-600 tracking-wider w-24">
                        Rate
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-bold text-slate-600 tracking-wider w-24">
                        Account
                      </th>
                      <th className="px-3 py-3 text-right text-xs font-bold text-blue-600 tracking-wider w-16">
                        Disc(%)
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-bold text-slate-600 tracking-wider w-24">
                        Tax Rate
                      </th>
                      <th className="px-3 py-3 text-right text-xs font-bold text-slate-600 tracking-wider w-20">
                        Tax Amt
                      </th>
                      <th className="px-3 py-3 text-right text-xs font-bold text-slate-600 tracking-wider w-24">
                        Total
                      </th>
                      <th className="px-2 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {items.map((item) => (
                      <tr key={item.id} className="align-top">
                        <td className="px-3 py-2">
                          <select
                            value={item.name}
                            onChange={(e) =>
                              handleItemChange(item.id, "name", e.target.value)
                            }
                            className="w-full text-sm border-none focus:ring-0 p-0 text-slate-700 bg-transparent"
                          >
                            <option value="">Select Item</option>
                            {inventory.map((p) => (
                              <option key={p._id} value={p.name}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "description",
                                e.target.value
                              )
                            }
                            className="w-full text-sm border-none focus:ring-0 p-0 text-slate-600"
                            placeholder=""
                          />
                          <div className="flex justify-end mt-4">
                            <span className="text-slate-300 text-[10px]">
                              ///
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <input
                            type="text"
                            value={item.qty}
                            onChange={(e) =>
                              handleItemChange(item.id, "qty", e.target.value)
                            }
                            className="w-full text-right text-sm border-none focus:ring-0 p-0 text-slate-700"
                          />
                          <div className="text-[10px] text-slate-400 mt-1 whitespace-nowrap">
                            ({item.stock} nos)
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <input
                            type="text"
                            value={item.mrp}
                            onChange={(e) =>
                              handleItemChange(item.id, "mrp", e.target.value)
                            }
                            className="w-full text-right text-sm border-none focus:ring-0 p-0 text-slate-700"
                          />
                        </td>
                        <td className="px-3 py-2 text-right">
                          <input
                            type="text"
                            value={item.rate}
                            onChange={(e) =>
                              handleItemChange(item.id, "rate", e.target.value)
                            }
                            className="w-full text-right text-sm border-none focus:ring-0 p-0 text-slate-700"
                          />
                          <div className="text-[10px] text-slate-400 mt-1">
                            per nos
                          </div>
                        </td>
                        <td className="px-3 py-2">
                          <div className="text-sm text-slate-700">Sales</div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <input
                            type="text"
                            value={item.discount}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "discount",
                                e.target.value
                              )
                            }
                            className="w-full text-right text-sm border-none focus:ring-0 p-0 text-slate-700"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <div className="text-xs text-slate-600 flex items-center gap-1">
                            GST @ {item.tax}%{" "}
                            <FiX size={10} className="text-slate-400" />
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <div className="text-sm text-slate-600">
                            {item.taxAmt.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <div className="text-sm text-slate-800 font-medium">
                            {item.total.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-2 py-2 text-right">
                          <FiX
                            size={14}
                            onClick={() => removeItem(item.id)}
                            className="text-slate-400 cursor-pointer hover:text-red-500 rounded-full border border-slate-300 p-0.5"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Actions */}
              <div className="flex justify-between mt-4">
                <div className="flex gap-4 items-start">
                  <button
                    onClick={addItem}
                    className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded shadow-sm hover:bg-slate-50"
                  >
                    Add Item
                  </button>
                  <a
                    href="#"
                    className="text-blue-500 text-sm mt-2 hover:underline"
                  >
                    Terms Condition and Notes..
                  </a>
                </div>

                {/* Calculation Section */}
                <div className="w-80 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 font-medium">
                      Subtotal{" "}
                      <span className="text-slate-400 text-xs font-normal">
                        (Tax Inclusive)
                      </span>
                    </span>
                    <span className="text-slate-800 font-bold">
                      {subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">SGST</span>
                    <span className="text-slate-600">
                      {(totalTax / 2).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">CGST</span>
                    <span className="text-slate-600">
                      {(totalTax / 2).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm items-center">
                    <span className="text-slate-600">Adjustments</span>
                    <div className="w-24">
                      <input
                        type="text"
                        value={adjustment}
                        onChange={(e) => setAdjustment(e.target.value)}
                        className="w-full text-right border-b border-slate-300 focus:border-blue-500 focus:outline-none text-slate-600"
                      />
                    </div>
                    <span className="text-slate-600">
                      {parseFloat(adjustment || 0).toFixed(2)}
                    </span>
                  </div>

                  <div className="border-t border-slate-200 my-4 pt-4"></div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-800 font-medium text-lg">
                      TOTAL
                    </span>
                    <span className="text-slate-800 font-bold text-2xl">
                      {grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Footer for Save Actions */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex justify-end gap-4 rounded-b-lg">
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-8 py-2 text-sm font-medium text-white bg-blue-700 rounded-l-md hover:bg-blue-800 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-white"
                >
                  Save & Print
                </button>
              </div>
              <button className="p-2 text-blue-700 bg-slate-100 hover:bg-slate-200 rounded-md">
                <FiMoreHorizontal size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
