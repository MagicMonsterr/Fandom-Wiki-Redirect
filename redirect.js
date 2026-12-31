const redirects = {
    "minecraft.fandom.com": {
        base: "https://minecraft.wiki",
        wiki: "/w/"
    },
    "warframe.fandom.com": {
        base: "https://wiki.warframe.com",
        wiki: "/w/"
    },
    "gta.fandom.com": {
        base: "https://gta.wiki",
        wiki: "/w/"
    },
    "jojo.fandom.com": {
        base: "https://jojowiki.com",
        wiki: "/"
    },
    "leagueoflegends.fandom.com": {
        base: "https://wiki.leagueoflegends.com",
        wiki: "/"
    },
    "overwatch.fandom.com": {
        base: "https://overwatch.weirdgloop.org",
        wiki: "/w/"
    },
    "fortnite.fandom.com": {
        base: "https://fortnite.weirdgloop.org",
        wiki: "/w/"
    },
    "undertale.fandom.com": {
        base: "https://undertale.wiki",
        wiki: "/w/"
    },
    "deltarune.fandom.com": {
        base: "https://deltarune.wiki",
        wiki: "/w/"
    },

    "feed-the-beast.fandom.com": {
        base: "https://ftbwiki.org",
        wiki: "/"
    },

    "terraria.fandom.com": { base: "https://terraria.wiki.gg" },
    "calamitymod.fandom.com": { base: "https://calamitymod.wiki.gg" },
    "thoriummod.fandom.com": { base: "https://thoriummod.wiki.gg" },
    "terrariamods.fandom.com": { base: "https://terrariamods.wiki.gg" },
    "fearandhunger.fandom.com": { base: "https://fearandhunger.wiki.gg" },
    "bindingofisaacrebirth.fandom.com": { base: "https://bindingofisaacrebirth.wiki.gg" },
    "pokemon.fandom.com": { base: "https://bulbapedia.bulbagarden.net" },
    "deadbydaylight.fandom.com": { base: "https://deadbydaylight.wiki.gg" },
    "teamfortress.fandom.com": { base: "https://wiki.teamfortress.com" },
    "wowpedia.fandom.com": { base: "https://warcraft.wiki.gg" },
    "pathofexile.fandom.com": { base: "https://www.poewiki.net" },
    "riskofrain2.fandom.com": { base: "https://riskofrain2.wiki.gg" },
    "ahatintime.fandom.com": { base: "https://ahatintime.wiki.gg" },
    "create.fandom.com": { base: "https://createmodminecraft.miraheze.org" },
    "satisfactory.fandom.com": { base: "https://satisfactory.wiki.gg" }

}
const urlFilters = Object.keys(redirects).map(
    host => `*://${host}/*`
);
function redirect(requestDetails) {
    let currentUrl = new URL(requestDetails.url);

    let rule = redirects[currentUrl.hostname]
    let targetUrl = rule.base + currentUrl.pathname;
    console.log(targetUrl);
    if (typeof rule.wiki != 'undefined') {
        targetUrl = targetUrl.replace("/wiki/", rule.wiki)
    }

    console.log(`Redirecting: ${requestDetails.url} to ${targetUrl}`);
    if (requestDetails.url === targetUrl) {
      return;
    }
    return {
      redirectUrl: targetUrl,
    };
  }
  
browser.webRequest.onBeforeRequest.addListener(
    redirect,
    { urls: urlFilters },
    ["blocking"],
  );
