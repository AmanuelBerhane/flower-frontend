import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const {
    items,
    packages,
    categories,
    theme,
    addItem,
    updateItem,
    deleteItem,
    addPackage,
    deletePackage,
    addCategory,
    deleteCategory,
    updateTheme,
  } = useAppContext();

  const [activeTab, setActiveTab] = useState("items");
  const [newItem, setNewItem] = useState({ name: "", price: "", category: "" });
  const [newPackage, setNewPackage] = useState({ name: "", price: "", category: "" });
  const [newCategory, setNewCategory] = useState("");
  const [editingItem, setEditingItem] = useState(null);

  const handleAddItem = (e) => {
    e.preventDefault();
    if (newItem.name && newItem.price && newItem.category) {
      addItem({ ...newItem, price: parseFloat(newItem.price) });
      setNewItem({ name: "", price: "", category: "" });
    }
  };

  const handleAddPackage = (e) => {
    e.preventDefault();
    if (newPackage.name && newPackage.price && newPackage.category) {
      addPackage({ ...newPackage, price: parseFloat(newPackage.price), items: [] });
      setNewPackage({ name: "", price: "", category: "" });
    }
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      setNewCategory("");
    }
  };

  const handleUpdateItem = (id, field, value) => {
    updateItem(id, { [field]: field === "price" ? parseFloat(value) : value });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>📊 Dashboard</h1>

      <div className={styles.tabs}>
        <button
          className={activeTab === "items" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("items")}
        >
          Items
        </button>
        <button
          className={activeTab === "packages" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("packages")}
        >
          Packages
        </button>
        <button
          className={activeTab === "categories" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("categories")}
        >
          Categories
        </button>
        <button
          className={activeTab === "theme" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("theme")}
        >
          Theme
        </button>
      </div>

      {activeTab === "items" && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Manage Items</h2>
          
          <form onSubmit={handleAddItem} className={styles.form}>
            <input
              type="text"
              placeholder="Item name"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              className={styles.input}
            />
            <input
              type="number"
              placeholder="Price"
              value={newItem.price}
              onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
              className={styles.input}
            />
            <select
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
              className={styles.select}
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button type="submit" className={styles.addButton}>
              Add Item
            </button>
          </form>

          <div className={styles.list}>
            {items.map((item) => (
              <div key={item.id} className={styles.listItem}>
                {editingItem === item.id ? (
                  <>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleUpdateItem(item.id, "name", e.target.value)}
                      className={styles.editInput}
                    />
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => handleUpdateItem(item.id, "price", e.target.value)}
                      className={styles.editInput}
                    />
                    <button
                      onClick={() => setEditingItem(null)}
                      className={styles.saveButton}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemPrice}>${item.price}</span>
                    <span className={styles.itemCategory}>{item.category}</span>
                    <div className={styles.actions}>
                      <button
                        onClick={() => setEditingItem(item.id)}
                        className={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "packages" && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Manage Packages</h2>
          
          <form onSubmit={handleAddPackage} className={styles.form}>
            <input
              type="text"
              placeholder="Package name"
              value={newPackage.name}
              onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })}
              className={styles.input}
            />
            <input
              type="number"
              placeholder="Price"
              value={newPackage.price}
              onChange={(e) => setNewPackage({ ...newPackage, price: e.target.value })}
              className={styles.input}
            />
            <select
              value={newPackage.category}
              onChange={(e) => setNewPackage({ ...newPackage, category: e.target.value })}
              className={styles.select}
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button type="submit" className={styles.addButton}>
              Add Package
            </button>
          </form>

          <div className={styles.list}>
            {packages.map((pkg) => (
              <div key={pkg.id} className={styles.listItem}>
                <span className={styles.itemName}>{pkg.name}</span>
                <span className={styles.itemPrice}>${pkg.price}</span>
                <span className={styles.itemCategory}>{pkg.category}</span>
                <button
                  onClick={() => deletePackage(pkg.id)}
                  className={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "categories" && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Manage Categories</h2>
          
          <form onSubmit={handleAddCategory} className={styles.form}>
            <input
              type="text"
              placeholder="Category name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className={styles.input}
            />
            <button type="submit" className={styles.addButton}>
              Add Category
            </button>
          </form>

          <div className={styles.list}>
            {categories.map((cat) => (
              <div key={cat} className={styles.listItem}>
                <span className={styles.itemName}>{cat}</span>
                <button
                  onClick={() => deleteCategory(cat)}
                  className={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "theme" && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Customize Theme</h2>
          
          <div className={styles.themeGrid}>
            <div className={styles.colorPicker}>
              <label>Primary Color</label>
              <input
                type="color"
                value={theme.primary}
                onChange={(e) => updateTheme({ primary: e.target.value })}
              />
              <span>{theme.primary}</span>
            </div>
            <div className={styles.colorPicker}>
              <label>Secondary Color</label>
              <input
                type="color"
                value={theme.secondary}
                onChange={(e) => updateTheme({ secondary: e.target.value })}
              />
              <span>{theme.secondary}</span>
            </div>
            <div className={styles.colorPicker}>
              <label>Background Color</label>
              <input
                type="color"
                value={theme.background}
                onChange={(e) => updateTheme({ background: e.target.value })}
              />
              <span>{theme.background}</span>
            </div>
            <div className={styles.colorPicker}>
              <label>Accent Yellow</label>
              <input
                type="color"
                value={theme.accentYellow}
                onChange={(e) => updateTheme({ accentYellow: e.target.value })}
              />
              <span>{theme.accentYellow}</span>
            </div>
            <div className={styles.colorPicker}>
              <label>Accent Pink</label>
              <input
                type="color"
                value={theme.accentPink}
                onChange={(e) => updateTheme({ accentPink: e.target.value })}
              />
              <span>{theme.accentPink}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
