import classess from "./page.module.css";
import { notFound } from "next/navigation";
import Sprache from "@/components/pages/setting-page/Sprache";
import Benach from "@/components/pages/setting-page/Benach";
import Darstellung from "@/components/pages/setting-page/Darstellung";
import Datenschutz from "@/components/pages/setting-page/Datenschutz";
import Uber from "@/components/pages/setting-page/Uber";
import { Setting } from "@/components/context/Context";

export default async function PricePageSlug({ params }) {
  const { slug } = await params;
  const encodedSlug = decodeURIComponent(slug);
  const pages = {
    [Setting[0].GR]: <Sprache encodedSlug={encodedSlug} />,
    [Setting[1].GR]: <Benach encodedSlug={encodedSlug} />,
    [Setting[2].GR]: <Darstellung encodedSlug={encodedSlug} />,
    [Setting[3].GR]: <Datenschutz encodedSlug={encodedSlug} />,
    [Setting[4].GR]: <Uber encodedSlug={encodedSlug} />,
  };

  const page = pages[encodedSlug];
  if (!page) {
    notFound();
  }

  return <main className={classess.SettingPageSlug}>{page}</main>;
}
