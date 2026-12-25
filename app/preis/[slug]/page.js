import classess from "./page.module.css";
import { notFound } from "next/navigation";
import { Price } from "@/components/context/Context";
import Neuen from "@/components/pages/price-page/Neuen";
import Liste from "@/components/pages/price-page/Liste";
import Rechnungen from "@/components/pages/price-page/Rechnungen";
import Innung from "@/components/pages/price-page/Innung";

export default async function PricePageSlug({ params }) {
  const { slug } = await params;
  const encodedSlug = decodeURIComponent(slug);
  const pages = {
    [Price[0].GR]: <Neuen encodedSlug={encodedSlug} />,
    [Price[1].GR]: <Liste encodedSlug={encodedSlug} />,
    [Price[2].GR]: <Rechnungen encodedSlug={encodedSlug} />,
    [Price[3].GR]: <Innung encodedSlug={encodedSlug} />,
  };

  const page = pages[encodedSlug];
  if (!page) {
    notFound();
  }

  return <main className={classess.SettingPageSlug}>{page}</main>;
}
