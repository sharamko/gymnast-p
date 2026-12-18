"use client";

import { useEffect, useState } from "react";
import styles from "./Transform.module.scss";
import Image from "next/image";
import strapiConfig from "@/strapiConfig";
import IconArrowTab from "./IconArrowTab";

const Transform = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const url = strapiConfig.api;
  const totalSlides = data?.cards?.length || 5;
  const progressWidth = ((activeIndex + 1) / totalSlides) * 100;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    if (!isHovered && !isSmallScreen) {
      const interval = setInterval(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % totalSlides);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [activeIndex, isHovered, isSmallScreen]);

  return (
    <section id="transform" className={styles.transform}>
      <div className="container">
        <h2
          dangerouslySetInnerHTML={{ __html: data?.title }}
          className={styles.transform__title}
        />
        <ul className="accordionCustom">
          {data?.cards?.map((item, id) => (
            <li
              key={id}
              className={`accordionCustom-item ${activeIndex === id ? "active" : ""}`}
              onClick={() => setActiveIndex(id)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className={`accordionCustom-bg ${activeIndex === id ? "active" : ""}`}>
                <Image src={"/trans-bg.png"} alt="card" width={452} height={452} />
              </div>
              <div className="accordionCustom-content">
                {item?.imgSmall?.url && (
                  <Image
                    src={`${url}${item?.imgSmall?.url}`}
                    alt="card"
                    width={116}
                    height={116}
                    className={`accordionCustom-img-small ${activeIndex === id ? "active" : ""}`}
                  />
                )}
                {item?.img?.url && (
                  <Image
                    src={`${url}${item?.img?.url}`}
                    alt="card"
                    width={178}
                    height={178}
                    className={`accordionCustom-img ${activeIndex === id ? "active" : ""}`}
                  />
                )}

                <h3 className={`accordionCustom-content-h3 ${activeIndex === id ? "active" : ""}`}>
                  {item?.title}
                </h3>
                <IconArrowTab className="accordionCustom-arrow" />
                {activeIndex === id && <p dangerouslySetInnerHTML={{ __html: item?.description }} />}
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.transform__range}>
          <div className={styles.transform__progress} style={{ width: `${progressWidth}%` }}></div>
        </div>
      </div>
    </section>
  );
};

export default Transform;
