import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import styles from "./Order.module.css";

function Order() {
  const { items, packages } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedItems = [], selectedPackages = [] } = location.state || {};

  const [orderType, setOrderType] = useState("pickup");
  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: "",
    address: "",
    city: "",
    zipCode: "",
    phone: "",
    deliveryDate: "",
    notes: "",
  });

  const getItemById = (id) => items.find((item) => item.id === id);
  const getPackageById = (id) => packages.find((pkg) => pkg.id === id);

  const calculateTotal = () => {
    let total = 0;
    selectedItems.forEach((id) => {
      const item = getItemById(id);
      if (item) total += item.price;
    });
    selectedPackages.forEach((id) => {
      const pkg = getPackageById(id);
      if (pkg) total += pkg.price;
    });
    return total;
  };

  const handleDeliveryInfoChange = (field, value) => {
    setDeliveryInfo({ ...deliveryInfo, [field]: value });
  };

  const handlePlaceOrder = () => {
    if (orderType === "delivery") {
      if (!deliveryInfo.fullName || !deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.phone) {
        alert("Please fill in all required delivery information.");
        return;
      }
    }
    
    const orderDetails = {
      total: calculateTotal(),
      type: orderType,
      ...(orderType === "delivery" && { delivery: deliveryInfo }),
    };
    
    alert(
      `Order placed successfully!\nTotal: $${orderDetails.total}\nType: ${orderType.toUpperCase()}`
    );
    navigate("/browse");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>🛒 Your Order</h1>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Selected Items</h2>
        <ul className={styles.list}>
          {selectedItems.map((id) => {
            const item = getItemById(id);
            return (
              <li key={id} className={styles.listItem}>
                {item ? `${item.name} - $${item.price}` : "Unknown Item"}
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Selected Packages</h2>
        <ul className={styles.list}>
          {selectedPackages.map((id) => {
            const pkg = getPackageById(id);
            return (
              <li key={id} className={styles.listItem}>
                {pkg ? `${pkg.name} - $${pkg.price}` : "Unknown Package"}
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.orderTypeSection}>
        <h2 className={styles.sectionTitle}>Order Type</h2>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              value="pickup"
              checked={orderType === "pickup"}
              onChange={() => setOrderType("pickup")}
            />
            🏪 Pickup
          </label>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              value="delivery"
              checked={orderType === "delivery"}
              onChange={() => setOrderType("delivery")}
            />
            🚚 Delivery
          </label>
        </div>
      </div>

      {orderType === "delivery" && (
        <div className={styles.deliveryForm}>
          <h2 className={styles.sectionTitle}>Delivery Information</h2>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>Full Name *</label>
              <input
                type="text"
                value={deliveryInfo.fullName}
                onChange={(e) => handleDeliveryInfoChange("fullName", e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Phone Number *</label>
              <input
                type="tel"
                value={deliveryInfo.phone}
                onChange={(e) => handleDeliveryInfoChange("phone", e.target.value)}
                placeholder="Enter your phone number"
                required
              />
            </div>
            <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
              <label>Delivery Address *</label>
              <input
                type="text"
                value={deliveryInfo.address}
                onChange={(e) => handleDeliveryInfoChange("address", e.target.value)}
                placeholder="Street address"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>City *</label>
              <input
                type="text"
                value={deliveryInfo.city}
                onChange={(e) => handleDeliveryInfoChange("city", e.target.value)}
                placeholder="City"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Zip Code</label>
              <input
                type="text"
                value={deliveryInfo.zipCode}
                onChange={(e) => handleDeliveryInfoChange("zipCode", e.target.value)}
                placeholder="Zip code"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Preferred Delivery Date</label>
              <input
                type="date"
                value={deliveryInfo.deliveryDate}
                onChange={(e) => handleDeliveryInfoChange("deliveryDate", e.target.value)}
              />
            </div>
            <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
              <label>Special Instructions</label>
              <textarea
                value={deliveryInfo.notes}
                onChange={(e) => handleDeliveryInfoChange("notes", e.target.value)}
                placeholder="Any special delivery instructions..."
                rows="3"
              />
            </div>
          </div>
        </div>
      )}

      <h3 className={styles.total}>Total: ${calculateTotal()}</h3>

      <button className={styles.placeOrderButton} onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Order;
