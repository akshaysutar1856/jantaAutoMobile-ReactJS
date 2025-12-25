import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiX,
  FiChevronUp,
  FiChevronDown,
} from "react-icons/fi";

const InputGroup = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  width = "w-full",
  required = false,
}) => (
  <div className={`flex flex-col space-y-1 ${width}`}>
    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full border border-slate-200 dark:border-slate-600 rounded px-3 py-1.5 text-sm bg-slate-50 dark:bg-slate-700 focus:outline-none focus:border-blue-500 text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500"
      placeholder={placeholder}
    />
  </div>
);

const SelectGroup = ({
  label,
  name,
  value,
  onChange,
  children,
  width = "w-full",
}) => (
  <div className={`flex flex-col space-y-1 ${width}`}>
    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
      {label}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="w-full border border-slate-200 dark:border-slate-600 rounded px-3 py-1.5 text-sm bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
    >
      {children}
    </select>
  </div>
);

const Inventory = () => {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    description: "",
    category: "",
    vendor: "",
    price: "",
    quantity: "",
    compatibleModels: "",
    imageUrl: "",
    customerName: "",
    dueDate: "",
  });
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      retrieveInventory();
      retrieveCategories();
      retrieveVendors();
    }
  }, [navigate]);

  const onChangeSearchTitle = (e) => {
    const searchTitle = e.target.value;
    setSearchTitle(searchTitle);
  };

  const retrieveInventory = () => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/api/inventory", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => {
        setInventory(data);
      })
      .catch((e) => console.log(e));
  };

  const retrieveCategories = () => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/api/categories", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((e) => console.log(e));
  };

  const retrieveVendors = () => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/api/vendors", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => setVendors(data))
      .catch((e) => console.log(e));
  };

  const findByTitle = () => {
    const token = localStorage.getItem("token");
    fetch(`http://localhost:5000/api/inventory?title=${searchTitle}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => setInventory(data))
      .catch((e) => console.log(e));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  const handleEdit = (product) => {
    setNewProduct({
      name: product.name,
      sku: product.sku,
      description: product.description,
      category: product.category,
      vendor: product.vendor,
      price: product.price,
      quantity: product.quantity,
      compatibleModels: product.compatibleModels
        ? product.compatibleModels.join(", ")
        : "",
      imageUrl: product.imageUrl,
      customerName: product.customerName || "",
      dueDate: product.dueDate ? product.dueDate.split("T")[0] : "",
    });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setNewProduct({
      name: "",
      sku: "",
      description: "",
      category: "",
      vendor: "",
      price: "",
      quantity: "",
      compatibleModels: "",
      imageUrl: "",
      customerName: "",
      dueDate: "",
    });
    setEditingId(null);
  };

  const saveProduct = () => {
    var data = {
      name: newProduct.name,
      sku: newProduct.sku,
      description: newProduct.description,
      category: newProduct.category,
      vendor: newProduct.vendor,
      price: newProduct.price,
      quantity: newProduct.quantity,
      compatibleModels: newProduct.compatibleModels
        ? newProduct.compatibleModels.split(",").map((item) => item.trim())
        : [],
      imageUrl: newProduct.imageUrl,
      customerName: newProduct.customerName,
      dueDate: newProduct.dueDate,
    };

    const url = editingId
      ? `http://localhost:5000/api/inventory/${editingId}`
      : "http://localhost:5000/api/inventory";
    const method = editingId ? "PUT" : "POST";

    const token = localStorage.getItem("token");
    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
      .then((response) => response.json())
      .then((data) => {
        resetForm();
        retrieveInventory();
      })
      .catch((e) => console.log(e));
  };

  const deleteInventory = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      const token = localStorage.getItem("token");
      fetch(`http://localhost:5000/api/inventory/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((response) => response.json())
        .then((data) => {
          retrieveInventory();
        })
        .catch((e) => console.log(e));
    }
  };

  const getStatus = (quantity) => {
    if (quantity === 0)
      return {
        label: "Out of Stock",
        color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      };
    if (quantity < 10)
      return {
        label: "Low Stock",
        color:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
      };
    return {
      label: "In Stock",
      color:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    };
  };

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const sortedInventory = useMemo(() => {
    let sortableItems = [...inventory];
    if (searchTitle) {
      const query = searchTitle.toLowerCase();
      sortableItems = sortableItems.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(query)) ||
          (item.category && item.category.toLowerCase().includes(query)) ||
          (item.sku && item.sku.toLowerCase().includes(query))
      );
    }
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        if (sortConfig.key === "price" || sortConfig.key === "quantity") {
          aValue = parseFloat(aValue) || 0;
          bValue = parseFloat(bValue) || 0;
        } else {
          aValue = aValue ? aValue.toString().toLowerCase() : "";
          bValue = bValue ? bValue.toString().toLowerCase() : "";
        }
        if (aValue < bValue)
          return sortConfig.direction === "ascending" ? -1 : 1;
        if (aValue > bValue)
          return sortConfig.direction === "ascending" ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [inventory, sortConfig, searchTitle]);

  return (
    <div className="p-4 md:p-6">
      <div className="bg-white dark:bg-slate-800 shadow-sm rounded-lg border border-slate-200 dark:border-slate-700 min-h-full flex flex-col relative pb-20 transition-colors duration-200">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">
            Inventory
          </h1>
          <div className="flex gap-2">
            <div className="relative">
              <input
                type="text"
                value={searchTitle}
                onChange={onChangeSearchTitle}
                className="pl-9 pr-3 py-1.5 border border-slate-200 dark:border-slate-600 rounded text-sm bg-slate-50 dark:bg-slate-700 focus:outline-none focus:border-blue-500 text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500"
                placeholder="Search products..."
              />
              <FiSearch
                className="absolute left-3 top-2 text-slate-400"
                size={14}
              />
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6 flex-1">
          {/* Add Product Form */}
          <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                {editingId ? (
                  <>
                    <FiEdit2 className="text-blue-600" /> Edit Product
                  </>
                ) : (
                  <>
                    <FiPlus className="text-blue-600" /> Add New Product
                  </>
                )}
              </h2>
              {editingId && (
                <button
                  onClick={resetForm}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-red-500 flex items-center gap-1"
                >
                  <FiX /> Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <InputGroup
                  label="Product Name"
                  name="name"
                  value={newProduct.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <InputGroup
                  label="SKU"
                  name="sku"
                  value={newProduct.sku}
                  onChange={handleInputChange}
                />
              </div>
              <div className="md:col-span-2">
                <SelectGroup
                  label="Category"
                  name="category"
                  value={newProduct.category}
                  onChange={handleInputChange}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </SelectGroup>
              </div>
              <div className="md:col-span-2">
                <SelectGroup
                  label="Vendor"
                  name="vendor"
                  value={newProduct.vendor}
                  onChange={handleInputChange}
                >
                  <option value="">Select Vendor</option>
                  {vendors.map((vendor) => (
                    <option key={vendor._id} value={vendor.name}>
                      {vendor.name}
                    </option>
                  ))}
                </SelectGroup>
              </div>
              <div className="md:col-span-1">
                <InputGroup
                  label="Price"
                  name="price"
                  type="number"
                  value={newProduct.price}
                  onChange={handleInputChange}
                />
              </div>
              <div className="md:col-span-1">
                <InputGroup
                  label="Qty"
                  name="quantity"
                  type="number"
                  value={newProduct.quantity}
                  onChange={handleInputChange}
                />
              </div>
              <div className="md:col-span-1">
                <div className="flex flex-col space-y-1 h-full justify-end">
                  <button
                    onClick={saveProduct}
                    className="w-full py-1.5 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
                  >
                    {editingId ? "Update" : "Save"}
                  </button>
                </div>
              </div>
              <div className="md:col-span-3">
                <InputGroup
                  label="Customer Name"
                  name="customerName"
                  value={newProduct.customerName}
                  onChange={handleInputChange}
                  placeholder="Customer Name"
                />
              </div>
              <div className="md:col-span-2">
                <InputGroup
                  label="Due Date"
                  name="dueDate"
                  type="date"
                  value={newProduct.dueDate}
                  onChange={handleInputChange}
                />
              </div>
              <div className="md:col-span-3">
                <InputGroup
                  label="Compatible Models"
                  name="compatibleModels"
                  value={newProduct.compatibleModels}
                  onChange={handleInputChange}
                  placeholder="Comma separated"
                />
              </div>
              <div className="md:col-span-4">
                <InputGroup
                  label="Description"
                  name="description"
                  value={newProduct.description}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
              <thead className="bg-slate-50 dark:bg-slate-700">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600"
                    onClick={() => requestSort("name")}
                  >
                    <div className="flex items-center gap-1">
                      Product
                      {sortConfig.key === "name" &&
                        (sortConfig.direction === "ascending" ? (
                          <FiChevronUp />
                        ) : (
                          <FiChevronDown />
                        ))}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600"
                    onClick={() => requestSort("category")}
                  >
                    <div className="flex items-center gap-1">
                      Category
                      {sortConfig.key === "category" &&
                        (sortConfig.direction === "ascending" ? (
                          <FiChevronUp />
                        ) : (
                          <FiChevronDown />
                        ))}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600"
                    onClick={() => requestSort("dueDate")}
                  >
                    <div className="flex items-center gap-1">
                      Due Date
                      {sortConfig.key === "dueDate" &&
                        (sortConfig.direction === "ascending" ? (
                          <FiChevronUp />
                        ) : (
                          <FiChevronDown />
                        ))}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600"
                    onClick={() => requestSort("quantity")}
                  >
                    <div className="flex items-center gap-1">
                      Status
                      {sortConfig.key === "quantity" &&
                        (sortConfig.direction === "ascending" ? (
                          <FiChevronUp />
                        ) : (
                          <FiChevronDown />
                        ))}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600"
                    onClick={() => requestSort("price")}
                  >
                    <div className="flex items-center gap-1">
                      Price
                      {sortConfig.key === "price" &&
                        (sortConfig.direction === "ascending" ? (
                          <FiChevronUp />
                        ) : (
                          <FiChevronDown />
                        ))}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-600"
                    onClick={() => requestSort("quantity")}
                  >
                    <div className="flex items-center gap-1">
                      Stock
                      {sortConfig.key === "quantity" &&
                        (sortConfig.direction === "ascending" ? (
                          <FiChevronUp />
                        ) : (
                          <FiChevronDown />
                        ))}
                    </div>
                  </th>
                  <th scope="col" className="relative px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                {sortedInventory.map((product) => {
                  const status = getStatus(product.quantity);
                  return (
                    <tr
                      key={product._id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <img
                              className="h-10 w-10 rounded-full object-cover bg-slate-100 dark:bg-slate-700"
                              src={
                                product.imageUrl ||
                                "https://via.placeholder.com/100"
                              }
                              alt=""
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
                              {product.name}
                            </div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">
                              SKU: {product.sku}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900">
                          <span className="text-slate-900 dark:text-slate-200">
                            {product.category}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                        {product.dueDate ? product.dueDate.split("T")[0] : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${status.color}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                        ₹{product.price}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                        {product.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleEdit(product)}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4 inline-block"
                        >
                          <FiEdit2 size={16} />
                        </button>
                        <button
                          onClick={() => deleteInventory(product._id)}
                          className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 inline-block"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between sm:px-6">
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Showing <span className="font-medium">1</span> to{" "}
                  <span className="font-medium">{inventory.length}</span> of{" "}
                  <span className="font-medium">{inventory.length}</span>{" "}
                  results
                </p>
              </div>
              <div>
                <nav
                  className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                  aria-label="Pagination"
                >
                  <a
                    href="#"
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    <span className="sr-only">Previous</span>
                    <FiChevronLeft className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    aria-current="page"
                    className="z-10 bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-500 text-blue-600 dark:text-blue-400 relative inline-flex items-center px-4 py-2 border text-sm font-medium"
                  >
                    1
                  </a>
                  <a
                    href="#"
                    className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 relative inline-flex items-center px-4 py-2 border text-sm font-medium"
                  >
                    2
                  </a>
                  <a
                    href="#"
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    <span className="sr-only">Next</span>
                    <FiChevronRight className="h-4 w-4" />
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
