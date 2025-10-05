import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Landing.module.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>🌸 Welcome to Flower Shop</h1>
          <p className={styles.heroSubtitle}>
            Discover beautiful flowers and arrangements for every occasion
          </p>
          <div className={styles.heroButtons}>
            <button
              className={styles.primaryButton}
              onClick={() => navigate("/browse")}
            >
              Browse Flowers
            </button>
            <button
              className={styles.secondaryButton}
              onClick={() => navigate("/dashboard")}
            >
              Manage Store
            </button>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🌹</div>
          <h3>Fresh Flowers</h3>
          <p>Hand-picked daily for the best quality</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>📦</div>
          <h3>Custom Packages</h3>
          <p>Create your perfect arrangement</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🚚</div>
          <h3>Fast Delivery</h3>
          <p>Same-day delivery available</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🏪</div>
          <h3>Pickup Option</h3>
          <p>Convenient store pickup</p>
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready to brighten someone's day?</h2>
        <button
          className={styles.ctaButton}
          onClick={() => navigate("/browse")}
        >
          Start Shopping
        </button>
      </section>
    </div>
  );
}

export default Landing;
