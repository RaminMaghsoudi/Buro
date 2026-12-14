"use client";

import { useEffect, useRef, useState } from "react";
import classess from "./price-list-categories.module.css";
import { ServicesPrice } from "@/data/DATA";
import { IoChevronDownOutline } from "react-icons/io5";
import squre from "@/assets/images/squre.png";
import Image from "next/image";

export default function PriceListCategories() {
  const [isOpen, setIsOpen] = useState(false);
  const filterRef = useRef(null);
  const [selectedService, setSelectedService] = useState("Alle Kategorien");
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  return (
    <div
      className={classess["table-filters"]}
      onClick={() => setIsOpen(!isOpen)}
      ref={filterRef}
    >
      <Image src={squre} alt="" width={17} height={17} />
      <div className={classess["table-filters-title"]}>{selectedService}</div>
      <div className={classess["table-filters-icon"]}>
        <IoChevronDownOutline className={classess.down} />
      </div>
      {isOpen && (
        <div className={classess["table-filters-sub"]}>
          {ServicesPrice.map((service) => (
            <div
              key={service.id}
              className={
                selectedService === service.title
                  ? `${classess.sub} ${classess.active}`
                  : classess.sub
              }
              onClick={() => setSelectedService(service.title)}
            >
              <span>{service.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
