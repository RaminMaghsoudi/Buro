"use client";

import classess from "./price-form.module.css";
import { RiLoopRightFill } from "react-icons/ri";
import { IoSaveSharp } from "react-icons/io5";
import { useActionState } from "react";
import { SavePrice } from "@/lib/actions";

export default function PriceFormDetect({ encodedSlug }) {
  const [state, formAction] = useActionState(SavePrice, { message: null });
  const today = new Date();
  const datefa = today.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const timenow =
    today.getMonth() +
    "-" +
    today.getDate() +
    "-" +
    today.getFullYear() +
    "(" +
    datefa +
    ")" +
    " | " +
    today.getHours() +
    ":" +
    today.getMinutes() +
    ":" +
    today.getSeconds();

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
        <input type="hidden" id="date" name="date" value={timenow} />
        <input type="hidden" id="status" name="detailes" value="" />
        <input type="hidden" id="detailes" name="detailes" value="" />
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
