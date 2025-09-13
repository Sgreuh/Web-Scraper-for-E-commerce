import axios from "axios";
import * as cheerio from "cheerio";

async function scrapeProduct(url: string) {
  const { data } = await axios.get(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  const $ = cheerio.load(data);
  let name = $("h1").first().text().trim() || $("title").text();
  let price = $('[class*="price"]').first().text().trim() || $("meta[itemprop=price]").attr("content");
  let desc = $('[class*="desc"],[class*="product-description"]').first().text().trim();
  let images = [];
  $("img").each((_, el) => {
    let src = $(el).attr("src");
    if (src && src.match(/(jpg|png|jpeg)$/i)) images.push(src);
  });
  return { name, price, desc, images: images.slice(0, 5) };
}

async function main() {
  const url = process.argv[2];
  if (!url) {
    console.log("Usage: ts-node WebScraperForEcommerce.ts <product-url>");
    return;
  }
  let result = await scrapeProduct(url);
  console.log("Product name:", result.name);
  console.log("Price:", result.price);
  console.log("Description:", result.desc);
  console.log("Images:", result.images.join(", "));
}

main();