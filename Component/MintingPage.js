"use client";
import React from "react";
import NavBar from "./NavBar";
import styles from "./MintingPage.module.css";
import Image from "next/image";
const MintingPage = () => {
  return (
    <>
      <div className={styles.minting_main}>
        <NavBar />
        <h1 className={styles.mint_head}>MINT YOUR NFT</h1>
        <div className={styles.form_img}>
          <form className={styles.minting_form_div}>
            <div className={styles.details_field}>
              <input
                className={styles.input_type_text}
                type="text"
                required
                name="title"
                placeholder="Title"
              />
              <input
                className={styles.input_type_text}
                type="text"
                required
                name="price"
                placeholder="Price"
              />
              <textarea
                type="text"
                required
                name="description"
                rows="6"
                placeholder="Description"
              ></textarea>
              <div className="upload_mint">
                <input
                  className={styles.upload}
                  id="file-upload"
                  type="file"
                  accept="image/*"
                />

                <button className={styles.submit_btn}>MINT</button>
              </div>
            </div>
          </form>
          <Image className={styles.mint_img} src="/giraffe.png" width={1000} height={1000} alt="mint_img"/>
        </div>
      </div>
    </>
  );
};

export default MintingPage;
