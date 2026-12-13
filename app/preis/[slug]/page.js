import { Features_Price } from "@/data/DATA";
import classess from "./page.module.css";
import PriceForm from "@/components/pages/price-form";
import PriceTable from "@/components/pages/price-table";
import PriceInvoice from "@/components/pages/price-invoice";
import PriceInnung from "@/components/pages/price-innung";
import { notFound } from "next/navigation";

export default async function PricePageSlug({ params }) {
  const { slug } = await params;
  const encodedSlug = decodeURIComponent(slug);
  const pages = {
    [Features_Price[0].title]: <PriceForm encodedSlug={encodedSlug} />,
    [Features_Price[1].title]: <PriceTable encodedSlug={encodedSlug} />,
    [Features_Price[2].title]: <PriceInvoice encodedSlug={encodedSlug} />,
    [Features_Price[3].title]: <PriceInnung encodedSlug={encodedSlug} />,
  };

  const page = pages[encodedSlug];
  if (!page) {
    notFound();
  }

  return <main className={classess.PricePageSlug}>{page}</main>;
}
