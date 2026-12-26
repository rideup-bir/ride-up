// /g: the link of the game, shared from its score ("🏁 Up to Billing in Chintu Bhai's taxi… /g"). It has its own small picture
// (share/game.png, Chintu Bhai) and words, so nobody takes it for a shared ride, and it opens the game.
import { page } from "../lib/preview.js";

export function onRequestGet({ request }) {
  return page(request, { title: "Highway to Heaven", description: "Drive Chintu Bhai's taxi up to Billing", go: "/#game", image: "/share/game.png" });
}
