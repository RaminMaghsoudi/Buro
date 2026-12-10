import classess from "./price-form.module.css";
import { RiLoopRightFill } from "react-icons/ri";
import { IoSaveSharp } from "react-icons/io5";

export default function PriceFormDetect() {
  return (
    <form id="preis-form" action={""}>
      <div className={classess["bodi-form-up"]}>
        <div className={classess["input-wrap"]}>
          <strong>Die Aktivität.</strong>
          <input
            className={classess.input}
            placeholder="Bitte geben Sie den Namen der Aktivität ein."
            type="text"
            id="activate"
            name="activate"
            // value={""}
            // onChange={""}
            required
          />
        </div>
        <div className={classess["input-wrap"]}>
          <strong>Die Art der Aktivität</strong>
          <input
            className={classess.input}
            placeholder="Bitte geben Sie die Art der Aktivität an."
            type="text"
            id="activate"
            name="activate"
            // value={""}
            // onChange={""}
            required
          />
        </div>
        <div className={classess["input-wrap"]}>
          <strong>Den Stückpreis.</strong>
          <input
            className={classess.input}
            placeholder="Geben Sie den Stückpreis an."
            type="number"
            id="activate"
            name="activate"
            // value={""}
            // onChange={""}
            required
          />
        </div>
      </div>
      <div className={classess["bodi-form-down"]}>
        <div className={classess["input-wrap-description"]}>
          <strong>Erklärung.</strong>
          <textarea
            className={classess.textarea}
            placeholder="Falls du eine Erklärung hast, füge sie hinzu."
            type="text"
            id="activate"
            name="activate"
            // value={""}
            // onChange={""}
            required
          />
        </div>
      </div>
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
