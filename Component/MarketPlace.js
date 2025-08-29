"use client";
import React from "react";
import Image from "next/image";
import styles from "./MarketPlace.module.css";
import Link from "next/link";
import NavBar from "./NavBar";
const MarketPlace = () => {
  return (
    <>
      <div className={styles.marketplace_main}>
        <NavBar />
      </div>
    </>
  );
};

export default MarketPlace;
