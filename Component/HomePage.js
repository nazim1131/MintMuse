"use client";
import React from "react";
import styles from "./HomePage.module.css";
import Image from "next/image";
import NavBar from "./NavBar";
import {Contact} from "./ContactPage";
import FeaturedNftPage from "./FeaturedNftPage";
import Link from "next/link";

const HomePage = () => {
  return (
    <>
      <main id="Home" className={styles.HomePage_main}>
        <NavBar />
        <div className={styles.content}>
          <div className={styles.background_text}>
            <div className="styles backG_text">N</div>
            <div className="styles backG_text">F</div>
            <div className="styles backG_text">T</div>
          </div>
          <div className={styles.image_container}>
            <Image className={styles.landing_page_img} src="/landing_page_img.png"alt="NFT Artwork" width={2000} height={2000} />
          </div>
          <Link href="/MarketPlace" className={styles.Explore_nft_btn} id="explore_btn">Explore NFT's <span className={styles.spann}>↓</span></Link>
        </div>
      </main>
      <FeaturedNftPage/>
      <Contact/>
    </>
  );
};

export default HomePage;
