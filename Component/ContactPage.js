"use client";
import React from "react";
import styles from "./ContactPage.module.css";
import Image from "next/image";
import Link from "next/link";

export function Contact() {
  async function handleSubmit(e) {
    e.preventDefault();
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "YOUR_ACCESS_KEY_HERE",
        name: e.target.name.value,
        email: e.target.email.value,
        message: e.target.message.value,
      }),
    });
    const result = await response.json();
    if (result.success) {
      alert("Message sent succesfully");
    }
  }

  return (
    <>
      <div id="contact" className={styles.contact_page_container}>
        <div className={styles.heading_backToTopBtn}>
          <h1 className={styles.contact_head}>Contact Us</h1>
          <Link
            href="#Home"
            className={styles.back_to_top_btn}
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("Home")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            Back to top
          </Link>
        </div>
        <div className={styles.contact_page_content}>
          <form onSubmit={handleSubmit} className={styles.formm}>
            <div>
              <input
                className={styles.name_input}
                type="text"
                name="name"
                required
                placeholder="Your name"
              />
            </div>
            <div>
              <input
                className={styles.email_input}
                type="email"
                name="email"
                required
                placeholder="email@example.com"
              />
            </div>
            <div>
              <textarea
                className={styles.text_area}
                name="message"
                required
                rows="3"
                placeholder="Enter Message"
              ></textarea>
            </div>
            <button className={styles.submit_btn} type="submit">
              Submit Form
            </button>
          </form>
          <Image
            className={styles.contact_img}
            src="/contact_page_img.png"
            alt="Contact form iamge"
            width={2000}
            height={2000}
          />
        </div>
      </div>
    </>
  );
}
