export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "POST") {
      const update = await request.json();
      const chatId = update.message?.chat.id;
      const text = update.message?.text || "";

      let reply = "Salut 👋 Envoie /cote2 pour avoir la cote 2 du jour - Tous sports";

      if (text === "/start") {
        reply = "Bot FluxInvest activé ✅\nEnvoie /cote2 pour la cote 2 du jour\n/cote2 foot | /cote2 basket | /cote2 tennis";
      }

      if (text.startsWith("/cote2")) {
        // Ici on branchera l'API-Sports après
        reply = "🏆 COTE 2 DU JOUR - TOUS SPORTS\n\n1. Foot : Plus de 1.5 buts - Cote 1.40\n2. Basket : Favori à domicile gagne - Cote 1.45\n\nTotal : 2.03\nConfiance : 72% basée sur les stats";
      }

      await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: reply }),
      });
      return new Response("ok");
    }
    return new Response("Bot FluxInvest en ligne ✅");
  }
}
