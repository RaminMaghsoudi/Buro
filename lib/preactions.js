import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";
import fs from "node:fs";
const DB = sql("buro.db");

export async function getAllPrices() {
  return DB.prepare("SELECT * FROM price").all();
}
export async function savePrice(price) {
  price.slug = slugify(price.slug, { lower: true });
  price.instructions = xss(price.instructions);
  // const extension = meal.image.name.split(".").pop();
  // const fileName = `${meal.slug}.${extension}`;
  // const stream = fs.createWriteStream(`public/images/${fileName}`);
  // const bufferedImage = await meal.image.arrayBuffer();
  // stream.write(Buffer.from(bufferedImage), (error) => {
  //   if (error) {
  //     throw new Error("Saving image failed!");
  //   }
  // });
  // meal.image = `/images/${fileName}`;
  DB.prepare(
    `INSERT INTO price
       (slug, service, service_type, pricevalue, description, instructions, creator, image, date, status, detailes)
    VALUES (
         @slug,
         @service,
         @service_type,
         @pricevalue,
         @description,
         @instructions,
         @creator,
         @image,
         @date,
         @status,
         @detailes
    )`,
  ).run(price);
}
