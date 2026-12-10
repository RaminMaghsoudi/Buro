"use client";

import { useState } from "react";
import classess from "./accordion-menu.module.css";
import { ServicesPrice } from "@/data/DATA";
import { IoChevronDownOutline } from "react-icons/io5";

export default function AccordionMenu() {
  const [selectedService, setSelectedService] = useState("all");

  return (
    <div className={classess["table-filters"]}>
      <span>{selectedService}</span>
      <IoChevronDownOutline className={classess.down} />
      {/* <select
        value={selectedService}
        onChange={(e) => setSelectedService(e.target.value)}
        className={classess["service-select"]}
      >
        {services.map((service) => (
          <option key={service.id} value={service.id}>
            {service.title}
          </option>
        ))}
      </select> */}
      <div className={classess["table-filters-sub"]}>
        {ServicesPrice.map((service) => (
          <div key={service.id} className={classess.sub}>
            {service.title}
          </div>
        ))}
      </div>
    </div>
  );
}
