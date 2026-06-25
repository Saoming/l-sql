import fetch from "node-fetch"
import fs from "fs"
// obtain card list
const ObtainCardList = async () => { 
    const data = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php');
    const json = await data.json();
    fs.writeFileSync("./cardlist.json", JSON.stringify(json, null, 2), { encoding: "utf-8" })
}

ObtainCardList()