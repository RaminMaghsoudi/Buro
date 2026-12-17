"use client";

import classess from "./price-form.module.css";
import { RiLoopRightFill } from "react-icons/ri";
import { IoSaveSharp } from "react-icons/io5";
import { useActionState } from "react";
import { SavePrice } from "@/lib/actions";

export default function PriceFormDetect() {
  const [state, formAction] = useActionState(SavePrice, { message: null });

  return (
    <form id="preis-form" action={formAction}>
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
            type="number"
            id="pricevalue"
            name="pricevalue"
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
            required
          />
        </div>
        <input type="hidden" id="slug" name="slug" required />
        <input
          type="hidden"
          id="instructions"
          name="instructions"
          required
          value="1"
        />
        <input type="hidden" id="creator" name="creator" required value="1" />
        <input type="hidden" id="image" name="image" required value="1" />
        <input type="hidden" id="date" name="date" required value="1" />
        <input type="hidden" id="detailes" name="detailes" required value="1" />
      </div>
      {state.message && <p>{state.message}</p>}
      <div className={classess["bodi-form-botton"]}>
        <button className={classess.reset}>
          <RiLoopRightFill size={16} />
          Zurücksetzen
        </button>
        <button className={classess.save}>
          <IoSaveSharp size={16} />
          Speichern
        </button>
      </div>
    </form>
  );
}
