"use client";

import { useEffect, useRef, useState } from "react";
import classess from "./price-list-sort.module.css";
import { ServicesSort } from "@/data/DATA";
import { IoChevronDownOutline } from "react-icons/io5";
import { RiArrowUpLongFill } from "react-icons/ri";

export default function PriceListSort() {
  const [isOpen, setIsOpen] = useState(false);
  const filterRef = useRef(null);
  const [selectedService, setSelectedService] = useState(ServicesSort[0].title);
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
      <RiArrowUpLongFill />
      <RiArrowUpLongFill className={classess.RiArrowUpLongFill} />
      <div className={classess["table-filters-title"]}>{selectedService}</div>
      <div className={classess["table-filters-icon"]}>
        <IoChevronDownOutline className={classess.down} />
      </div>
      {isOpen && (
        <div className={classess["table-filters-sub"]}>
          {ServicesSort.map((service) => (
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
