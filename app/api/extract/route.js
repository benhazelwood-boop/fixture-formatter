
import * as cheerio from "cheerio";

export async function POST(req) {
  const { urls } = await req.json();
  const items = [];

  for (const url of urls) {
    try {
      const html = await fetch(url).then(r => r.text());
      const $ = cheerio.load(html);

      const title =
        $('meta[property="og:title"]').attr("content") ||
        $("title").text() ||
        "Untitled Product";

      const image =
        $('meta[property="og:image"]').attr("content") ||
        $("img").first().attr("src") ||
        "";

      const description =
        $('meta[property="og:description"]').attr("content") ||
        $("p").first().text().slice(0, 200);

      items.push({ title, image, description, url });
    } catch (e) {
      items.push({
        title: "Error loading product",
        image: "",
        description: "",
        url,
      });
    }
  }

  const emailHtml = `
    <table style="width:100%; border-collapse:collapse;">
      ${items
        .map(
          (item) => `
        <tr>
          <td style="padding:10px; border-bottom:1px solid #ccc;">
            <img src="${item.image}" width="120" style="border-radius:6px;" />
          </td>
          <td style="padding:10px; border-bottom:1px solid #ccc;">
            <strong>${item.title}</strong><br/>
            <span style="font-size:12px; color:#555;">${item.description}</span><br/>
            <a href="${item.url}" style="color:#0a6;">View Product</a>
          </td>
        </tr>
      `
        )
        .join("")}
    </table>
  `;

  return Response.json({ items, emailHtml });
}
