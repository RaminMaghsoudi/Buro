"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { savePrice } from "./preactions";

function isValidText(text) {
  return !text || text.trim() === "";
}
export async function SavePrice(prevState, formData) {
  const price = {
    slug: formData.get("slug"),
    service: formData.get("service"),
    service_type: formData.get("service_type"),
    pricevalue: formData.get("pricevalue").replace(/,/g, ""),
    description: formData.get("description"),
    instructions: formData.get("instructions"),
    creator: formData.get("creator"),
    image: formData.get("image"),
    date: formData.get("date"),
    detailes: formData.get("detailes"),
  };
  if (
    isValidText(price.service) ||
    isValidText(price.service_type) ||
    isValidText(price.pricevalue) ||
    isValidText(price.description) ||
    isValidText(price.instructions) ||
    isValidText(price.creator) ||
    // !meal.creator_email.includes("@") ||
    // !meal.image ||
    // meal.image.size === 0
    isValidText(price.date) ||
    isValidText(price.detailes)
  ) {
    return {
      message: "incalid input!!!",
    };
  }
  await savePrice(price);
  revalidatePath("/Neuen Preis hinzufügen");
  // redirect("/price");
}
