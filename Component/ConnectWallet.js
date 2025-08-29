"use client";
import React from "react";
import NavBar from "./NavBar";
import Image from "next/image";
import styles from "./ConnectWallet.module.css";
const ConnectWallet = () => {
  return (
    <>
      <div className={styles.connect_wallet_main}>
        <NavBar />
        <h1 className={styles.connect_head}>
          CONNECT YOUR WALLET TO START EXPLORING
        </h1>
        <div className={styles.connect_page_content}>
          <div className={styles.wallet_connect_btn}>
            <div className={styles.wallet_btn} id="metaMask">
              <Image
                src="/metamasklogo.png"
                alt="MetaMask Logo"
                width={50}
                height={50}
                className={styles.logo}
              />
              <h4 className={styles.logo_text}>MetaMask</h4>
            </div>
            <div className={styles.wallet_btn} id="walletConnect">
              <Image
                src="/walletconnectlogo.png"
                alt="MetaMask Logo"
                width={50}
                height={50}
                className={styles.logo}
              />
              <h4 className={styles.logo_text}>Wallet Connect</h4>
            </div>
            <div className={styles.wallet_btn} id="coinBase">
              <Image
                src="/coinbaselogo.png"
                alt="MetaMask Logo"
                width={50}
                height={50}
                className={styles.logo}
              />
              <h4 className={styles.logo_text}>CoinBase</h4>
            </div>
          </div>
          <Image
            className={styles.connect_img}
            src="/connect_img.png"
            width={500}
            height={500}
            alt="connect_img"
          ></Image>
        </div>
      </div>
    </>
  );
};

export default ConnectWallet;
