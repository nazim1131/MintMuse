"use client";
import React from "react";
import styles from "./AboutPage.module.css";
import NavBar from "./NavBar";
const AboutPage = () => {
  return (
    <>
      <div className={styles.AboutPage_main}>
        <NavBar />
        <h1 className={styles.About_head}>About Us</h1>
        <div className={styles.about_para}>
          <h3 className={styles.about_text_head}>
            “Empowering creators to share their art and connect with collectors
            globally.”
          </h3>
          <p className={styles.about_text}>
            Our vision is to revolutionize the digital economy by creating a
            decentralized, inclusive, and innovative NFT marketplace that
            empowers creators and collectors from every corner of the world. We
            aim to democratize access to art, creativity, and intellectual
            property by breaking down geographical, financial, and technical
            barriers. Our platform aspires to be the bridge between artists and
            global audiences, providing a space where creators can showcase
            their unique talents, earn fair compensation, and retain ownership
            of their work. By leveraging blockchain technology, we ensure that
            every transaction is secure, transparent, and immutable, fostering
            trust and confidence among our users. We envision a thriving
            ecosystem where creators of all kinds—artists, musicians, writers,
            and beyond—can monetize their passion while collectors can build
            meaningful, culturally rich portfolios that transcend mere
            investments. Beyond commerce, our goal is to cultivate a global
            community that values creativity, authenticity, and collaboration.
            As we innovate, we are committed to environmental sustainability by
            integrating eco-friendly blockchain solutions and contributing to a
            greener digital future. Ultimately, our platform seeks to redefine
            the NFT space as a hub of creativity, connection, and opportunity,
            driving a new era of empowerment for individuals and communities
            alike.
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
