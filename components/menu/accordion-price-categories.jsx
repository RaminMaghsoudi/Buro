"use client";

import { useEffect, useRef, useState } from "react";
import classess from "./accordion-menu.module.css";
import { ServicesPrice } from "@/data/DATA";
import { IoChevronDownOutline } from "react-icons/io5";

export default function AccordionPriceCategories() {
  const [isOpen, setIsOpen] = useState(false);
  const filterRef = useRef(null);
  const [selectedService, setSelectedService] = useState(
    ServicesPrice[0].title,
  );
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
