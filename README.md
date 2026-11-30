# Baghdad heritage map

An interactive map of twelve historic sites in Baghdad, in English and Arabic. Each site has its dates, a short description, a note on its present state and links to the sources the text is based on. Six of the sites, close together on the east bank of the Tigris, are joined into a walk.

Live: https://fahedalhanawi2-wq.github.io/baghdad-heritage-map/

Arabic: https://fahedalhanawi2-wq.github.io/baghdad-heritage-map/?lang=ar

## Why I made it

I have worked with ArTourBagh, a project of the University of Bologna and its partners on cultural heritage and tourism in Baghdad, on survey work and on its Young Heritage Ambassadors initiative. Most of what is written online about these buildings is in English, scattered over many pages, and hard to use on a phone while standing in the street. This map puts the basic facts in one place in both languages.

It is an independent student project. It is not an official ArTourBagh or University of Bologna publication, and nothing here speaks for either.

## What it does

- Shows the twelve sites on an OpenStreetMap base, with a pin for each site. Each period has its own symbol as well as its own colour (an arch, a minaret, a clock, a columned building, a dome), so the key does not depend on colour.
- Lists the same sites beside the map. Choosing a site in the list moves the map, and choosing a marker opens the site in the list.
- Filters by period and searches by name in either language.
- Gives every site its own link, for example `#khan-murjan`.
- Draws the Rusafa walk and gives the straight-line distance of each leg.
- Switches between English and Arabic, with the layout mirrored for Arabic.

## The sites

| Period | Sites |
| --- | --- |
| Abbasid | Mustansiriya Madrasa, Abbasid Palace, Tomb of Zumurrud Khatun |
| Ilkhanid and Jalayirid | Minaret of Suq al-Ghazl, Khan Murjan |
| Ottoman | The Qishla and its clock tower |
| Twentieth century | Al-Mutanabbi Street, Iraq Museum, Al-Shaheed Monument |
| Shrines in use | Shrine of Abdul-Qadir al-Gilani, Al-Kadhimiya Shrine, Abu Hanifa Mosque |

The walk runs Abbasid Palace, Qishla, al-Mutanabbi Street, Mustansiriya Madrasa, Khan Murjan, Minaret of Suq al-Ghazl: about 1,600 m in straight lines.

## The data and its limits

All of the content is in [`data/sites.json`](data/sites.json). [`data/sites.geojson`](data/sites.geojson) is the same set of points for GIS tools, written by `npm run geojson`.

- **Sources.** The descriptions are short summaries of the pages listed under each site, mostly English Wikipedia articles, with Archnet and a United Nations in Iraq page for two of them. These are secondary sources. I have not checked them against the excavation reports or Arabic histories they draw on.
- **Disagreements.** Where the sources give different dates the text says so. The Qishla clock tower is dated 1869 by one source and 1871 by another. The attribution of the Abbasid Palace to Caliph al-Nasir is disputed.
- **Coordinates.** Each site records where its coordinates came from in `coordinate_source`. Ten come from Wikipedia infoboxes. The Qishla and al-Mutanabbi Street come from travel listings and are approximate. A marker shows where the site is, not where its entrance is.
- **Left out.** Bab al-Wastani, the Freedom Monument and the Haydar-Khana Mosque belong on this map. I left them out because I could not find coordinates I trusted for them.
- **Distances.** The walk distances are straight lines between the markers, rounded to 10 m. The route through the streets is longer.
- **Status.** Notes such as "closed for maintenance" repeat what the sources reported and go out of date. Check locally before a visit.

## Run it

The site is plain HTML, CSS and JavaScript with no build step.

```
npm run serve     # http://localhost:8080
npm test          # checks the data
```

The tests check that every site has both languages for every field, a known period, at least one source, a stated coordinate source, and coordinates inside Baghdad, and that the walk uses real sites with legs short enough to walk.

The map tiles load from openstreetmap.org, so the base map needs a connection. Fonts, Leaflet and the language switcher are served from this repository.

## Built with

- [Leaflet](https://leafletjs.com) 1.9.4 for the map (BSD 2-Clause, copy in `assets/vendor/leaflet`).
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- [daad](https://github.com/fahedalhanawi2-wq/daad), my small library for switching a page between Arabic and English.
- Newsreader and Noto Naskh Arabic, both under the SIL Open Font License.

## Corrections

If a date, a name or a marker is wrong, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Code: MIT. The text in `data/sites.json` summarises the linked sources; reuse it with a link back to them.

Built by Fahed Alhanawi with Claude Code as a pair programmer; the commit history records the co-authorship.
