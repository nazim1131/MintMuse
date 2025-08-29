"use client";
import React from "react";
import styles from "./Navbar.module.css";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavBar = () => {
  const pathname = usePathname();
  return (
    <>
      <nav className={styles.navBar_container}>
        <div className={styles.navBar_container_left}>
          <Image
            className={styles.logo}
            src="/logo.png"
            alt="logo"
            width={100}
            height={100}
          />
        </div>
        <div className={styles.navBar_container_right}>
          {pathname !== "/" && (
            <Link className={styles.CreateNft_btn} href="/" id="create_nft_btn">
              HOME
            </Link>
          )}
          {pathname !== "/Minting" && (
            <Link
              className={styles.CreateNft_btn}
              href="/Minting"
              id="create_nft_btn"
            >
              CREATE NFT
            </Link>
          )}
          {pathname !== "/About" && (
            <Link className={styles.about_btn} href="/About">
              ABOUT US
            </Link>
          )}

          {pathname !== "/Connect" && (
            <Link href="/Connect" className={styles.ConnectWallet_btn} id="connect_wallet_btn">
            Connect Wallet
          </Link>
          )}

          
        </div>
      </nav>
    </>
  );
};

export default NavBar;
