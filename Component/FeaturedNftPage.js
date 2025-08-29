"use client";
import React, { useState } from "react";
import styles from "./FeaturedNftPage.module.css";
import Image from "next/image";

const FeaturedNftPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Arts");

  // NFT data for each category
  const nftData = {
    Arts: [
      { id: 1, name: "Hype AI", bid: "10 ETH", image: "/HypeAi.avif" },
      { id: 2, name: "Player", bid: "25 ETH", image: "/Player.avif" },
      { id: 3, name: "Women Art", bid: "30 ETH", image: "/womenart.avif" },
      { id: 4, name: "DeepBlack", bid: "10 ETH", image: "/deepblack.avif" },
      { id: 5, name: "Solitaire", bid: "25 ETH", image: "/solitaire.avif" },
      { id: 6, name: "Cryptomnesia", bid: "30 ETH", image: "/cryptom.avif" },
    ],
    Animals: [
      { id: 1, name: "Cat", bid: "10 ETH", image: "/cat.jpeg" },
      { id: 2, name: "Rabbit", bid: "25 ETH", image: "/rabbit.jpeg" },
      { id: 3, name: "Lion", bid: "30 ETH", image: "/lion.jpg" },
      { id: 4, name: "Monkey", bid: "10 ETH", image: "/monkey.png" },
      { id: 5, name: "Bear", bid: "25 ETH", image: "/bear.png" },
      { id: 6, name: "Penguin", bid: "30 ETH", image: "/penguin.png" },
    ],
    Gaming: [
      { id: 1, name: "Warrior", bid: "15 ETH", image: "/gaming_nft1.webp" },
      { id: 2, name: "Knight", bid: "20 ETH", image: "/knight.webp" },
      { id: 3, name: "Dragon", bid: "35 ETH", image: "/dragon.jpeg" },
      { id: 4, name: "Cyberpunk Robo", bid: "12 ETH", image: "/CyberpunkRobo.jpeg" },
      { id: 5, name: "Elf", bid: "18 ETH", image: "/elf.webp" },
      { id: 6, name: "Hunter", bid: "22 ETH", image: "/hunter.jpeg" },
    ],
    Music: [
      { id: 1, name: "Guitarist", bid: "12 ETH", image: "/guitarist.jpg" },
      { id: 2, name: "DJ", bid: "22 ETH", image: "/dj.jpeg" },
      { id: 3, name: "Singer", bid: "30 ETH", image: "/singer.jpeg" },
      { id: 4, name: "Producers", bid: "15 ETH", image: "/producers.avif" },
      { id: 5, name: "Drummer", bid: "18 ETH", image: "/drummer.png" },
      { id: 6, name: "AfterParty Utopians", bid: "20 ETH", image: "/after_party.avif" },
    ],
    Sports: [
      { id: 1, name: "Baller Boy", bid: "10 ETH", image: "/baller.avif" },
      { id: 2, name: "Baller Boy", bid: "15 ETH", image: "/baller.avif" },
      { id: 3, name: "Baller Boy", bid: "12 ETH", image: "/baller.avif" },
      { id: 4, name: "Baller Boy", bid: "18 ETH", image: "/baller.avif" },
      { id: 5, name: "Baller Boy", bid: "20 ETH", image: "/baller.avif" },
      { id: 6, name: "Baller Boy", bid: "22 ETH", image: "/baller.avif" },
    ],
  };

  // Handle category switching
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <>
      <main className={styles.featured_main_container}>
        {/* Header */}
        <div className={styles.featured_nft_head}>
          <h1 className={styles.featured}>Featured NFT's</h1>
          <h4 className={styles.featured_head_tagline}>
            Discover the most outstanding NFT's in all topics of life.
          </h4>
        </div>

        {/* Buttons */}
        <div className={styles.btn_div}>
          {Object.keys(nftData).map((category) => (
            <button
              key={category}
              className={`${styles.div_buttons} ${
                selectedCategory === category ? styles.active : ""
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* NFT Cards: 2 Rows with 3 Cards Each */}
        <div className={styles.featured_nft_grid}>
          {nftData[selectedCategory].slice(0, 3).map((nft, index) => (
            <div key={index} className={styles.row_elements}>
              <div className={styles.nft_name_div}>
                <h4 className={styles.name_of_nft}>
                  {nft.name}{" "}
                  <span className={styles.nft_number}>#{nft.id}</span>
                </h4>
                <span className={styles.like_heart}>&#9825;</span>
              </div>
              <div className={styles.nft_img_div}>
                <Image
                  className={styles.nft_image}
                  src={nft.image}
                  alt={nft.name}
                  width={500}
                  height={500}
                />
              </div>
              <div className={styles.bid_btn_div}>
                <button className={styles.bid_btn}>
                  Current Bid :{" "}
                  <span className={styles.bid_amount}>{nft.bid}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.featured_nft_grid}>
          {nftData[selectedCategory].slice(3, 6).map((nft, index) => (
            <div key={index} className={styles.row_elements}>
              <div className={styles.nft_name_div}>
                <h4 className={styles.name_of_nft}>
                  {nft.name}{" "}
                  <span className={styles.nft_number}>#{nft.id}</span>
                </h4>
                <span className={styles.like_heart}>&#9825;</span>
              </div>
              <div className={styles.nft_img_div}>
                <Image
                  className={styles.nft_image}
                  src={nft.image}
                  alt={nft.name}
                  width={500}
                  height={500}
                />
              </div>
              <div className={styles.bid_btn_div}>
                <button className={styles.bid_btn}>
                  Current Bid :{" "}
                  <span className={styles.bid_amount}>{nft.bid}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default FeaturedNftPage;


