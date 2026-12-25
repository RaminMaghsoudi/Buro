import Image from "next/image";
import classess from "./page.module.css";
import scan from "@/assets/images/scan.jpg";
import { main_context } from "@/components/context/Context";
import { MdEmail } from "react-icons/md";
import { TfiWorld } from "react-icons/tfi";
import { FaLocationDot } from "react-icons/fa6";
import DIV from "../components/motion/DIV";

export default function Home() {
  return (
    <DIV
      className={classess["home-page"]}
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.9 }}
    >
      <section className={classess.section}>
        <Image
          src={scan}
          alt={main_context[0].GR}
          width={110}
          height={110}
          className={classess.scan}
        />
        <section className={classess.info}>
          <div className={classess.title}>
            <span className={classess.creattive}>{main_context[1].GR}</span>
            <div className={classess.circle}></div>
            <span className={classess.creattive}>{main_context[2].GR}</span>
            <div className={classess.circle}></div>
            <span className={classess.creattive}>{main_context[3].GR}</span>
          </div>
          <div className={classess.socials}>
            <div className={classess.wrap}>
              <div className={classess.iconWrap}>
                <MdEmail size={18} className={classess.social} />
              </div>
              <div className={classess.iconWrap}>
                <TfiWorld size={18} className={classess.social} />
              </div>
              <div className={classess.iconWrap}>
                <FaLocationDot size={18} className={classess.social} />
              </div>
            </div>
            <div className={classess.wraptext}>{main_context[4].GR}</div>
          </div>
          <span className={classess.web}>www.tessa2.us</span>
        </section>
      </section>
    </DIV>
  );
}
