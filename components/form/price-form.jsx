"use client";

import classess from "./price-form.module.css";
import { RiLoopRightFill } from "react-icons/ri";
import { IoSaveSharp } from "react-icons/io5";
import { useActionState, useState } from "react";
import { SavePrice } from "@/lib/actions";

export default function PriceFormDetect({ encodedSlug }) {
  const [state, formAction] = useActionState(SavePrice, { message: null });
  const [priceValue, setPriceValue] = useState("");

  const handlePriceChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPriceValue(value ? Number(value).toLocaleString("en-US") : "");
  };

  return (
    <form id="preis-form" action={formAction} onReset={() => setPriceValue("")}>
      <div className={classess["bodi-form-up"]}>
        <div className={classess["input-wrap"]}>
          <strong>Leistung.</strong>
          <input
            className={classess.input}
            placeholder="Bitte geben Sie den Namen der Aktivität ein."
            type="text"
            id="service"
            name="service"
            required
          />
        </div>
        <div className={classess["input-wrap"]}>
          <strong>Leistungsart.</strong>
          <input
            className={classess.input}
            placeholder="Bitte geben Sie die Art der Aktivität an."
            type="text"
            id="service_type"
            name="service_type"
            required
          />
        </div>
        <div className={classess["input-wrap"]}>
          <strong>Preis.</strong>
          <input
            className={classess.input}
            placeholder="Geben Sie den Stückpreis an."
            type="text"
            inputMode="numeric"
            id="pricevalue"
            name="pricevalue"
            value={priceValue}
            onChange={handlePriceChange}
            required
          />
        </div>
      </div>
      <div className={classess["bodi-form-down"]}>
        <div className={classess["input-wrap-description"]}>
          <strong>Beschreibung.</strong>
          <textarea
            className={classess.textarea}
            placeholder="Falls du eine Erklärung hast, füge sie hinzu."
            type="text"
            id="description"
            name="description"
          />
        </div>
        <input
          type="hidden"
          id="slug"
          name="slug"
          required
          value={encodedSlug}
        />
        <input type="hidden" id="instructions" name="instructions" value="" />
        <input type="hidden" id="creator" name="creator" value="" />
        <input type="hidden" id="image" name="image" value="" />
        <input type="hidden" id="date" name="date" value="" />
        <input type="hidden" id="detailes" name="detailes" value="" />
      </div>
      {state?.message && <p>{state.message}</p>}{" "}
      <div className={classess["bodi-form-botton"]}>
        <button type="reset" className={classess.reset}>
          <RiLoopRightFill size={16} />
          Zurücksetzen
        </button>
        <button type="submit" className={classess.save}>
          <IoSaveSharp size={16} />
          Speichern
        </button>
      </div>
    </form>
  );
}
