import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import styles from "./Home.module.css";

function Home() {
  const { items, packages } = useAppContext();
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedPackages, setSelectedPackages] = useState([]);
  const navigate = useNavigate();

  const toggleItem = (item) => {
    setSelectedItems((prev) => {
      if (prev.includes(item.id)) {
        return prev.filter((id) => id !== item.id);
      } else {
        return [...prev, item.id];
      }
    });
  };

  const togglePackage = (pkg) => {
    setSelectedPackages((prev) => {
      if (prev.includes(pkg.id)) {
        return prev.filter((id) => id !== pkg.id);
      } else {
        return [...prev, pkg.id];
      }
    });
  };

  const handleOrder = () => {
    if (selectedItems.length === 0 && selectedPackages.length === 0) {
      alert("Please select at least one item or package to order.");
      return;
    }
    // Pass selected items and packages to order page
    navigate("/order", { state: { selectedItems, selectedPackages } });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>🌸 Browse Our Collection</h1>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Individual Items</h2>
        <div className={styles.grid}>
          {items.map((item) => (
            <div
              key={item.id}
              className={`${styles.card} ${
                selectedItems.includes(item.id) ? styles.selected : ""
              }`}
              onClick={() => toggleItem(item)}
            >
              <div className={styles.imageContainer}>
                <img src={item.image} alt={item.name} className={styles.image} />
                {selectedItems.includes(item.id) && (
                  <div className={styles.checkmark}>✓</div>
                )}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.name}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.category}>{item.category}</span>
                  <span className={styles.price}>${item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Special Packages</h2>
        <div className={styles.grid}>
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`${styles.card} ${
                selectedPackages.includes(pkg.id) ? styles.selected : ""
              }`}
              onClick={() => togglePackage(pkg)}
            >
              <div className={styles.imageContainer}>
                <img src={pkg.image} alt={pkg.name} className={styles.image} />
                {selectedPackages.includes(pkg.id) && (
                  <div className={styles.checkmark}>✓</div>
                )}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{pkg.name}</h3>
                <p className={styles.cardDescription}>{pkg.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.category}>{pkg.category}</span>
                  <span className={styles.price}>${pkg.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {(selectedItems.length > 0 || selectedPackages.length > 0) && (
        <div className={styles.floatingCart}>
          <span>
            {selectedItems.length + selectedPackages.length} item(s) selected
          </span>
          <button className={styles.orderButton} onClick={handleOrder}>
            Continue to Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
