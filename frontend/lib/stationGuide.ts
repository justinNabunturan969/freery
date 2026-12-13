/**
 * Passenger-facing details transcribed from the station survey document.
 *
 * The survey includes one or more nearby landmarks per station, but no photos.
 * Photo records below link directly to their file pages on Wikimedia Commons
 * and retain each photographer's attribution and license.
 */
export interface StationGuidePhoto {
  src: string;
  sourceUrl: string;
  author: string;
  photographed: string;
  license: string;
  licenseUrl: string;
}

export interface StationGuide {
  stationMapsUrl: string;
  nearbyPlaces: string[];
  photo: StationGuidePhoto;
}

const commonsPhoto = (
  filename: string,
  author: string,
  photographed: string,
  license: string,
  licenseUrl: string,
): StationGuidePhoto => ({
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${filename.replaceAll(" ", "_")}?width=1000`,
  sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename.replaceAll(" ", "_"))}`,
  author,
  photographed,
  license,
  licenseUrl,
});

const cc0 = "https://creativecommons.org/publicdomain/zero/1.0/";
const ccBy = "https://creativecommons.org/licenses/by/2.0/";
const ccBySa = "https://creativecommons.org/licenses/by-sa/4.0/";

/** Station IDs are seeded in route order by database/sql/004_seed.sql. */
export const stationGuides: Readonly<Record<number, StationGuide>> = {
  1: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Guadalupe+Ferry+Station&query_place_id=ChIJz-js4lrIlzMRn-EsWwlYPXE",
    nearbyPlaces: ["MRT-3 Guadalupe Station"],
    photo: commonsPhoto(
      "03102jfGuadalupe River Bus Ferry Station J. P. Rizal Extension, Cembo, Makati Cityfvf 01.jpg",
      "Judgefloro",
      "7 January 2017",
      "CC0 1.0",
      cc0,
    ),
  },
  2: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hulo+Ferry+Station&query_place_id=ChIJ8U6HNVPIlzMRR3apRQPmW90",
    nearbyPlaces: ["Parish of Our Lady of the Abandoned"],
    photo: commonsPhoto(
      "Hulo Station.jpg",
      "Charrie Anne Nacor",
      "28 September 2024",
      "CC BY-SA 4.0",
      ccBySa,
    ),
  },
  3: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Valenzuela+Ferry+Station&query_place_id=ChIJ9UoKxbHJlzMRZdSSgEoCBEI",
    nearbyPlaces: ["LTO Makati District Office"],
    photo: commonsPhoto(
      "Valenzuela Pasig River Ferry 032424A.jpg",
      "Hariboneagle927",
      "24 March 2024",
      "CC0 1.0",
      cc0,
    ),
  },
  4: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lambingan+Ferry+Terminal&query_place_id=ChIJyxFJUcbJlzMRXAAU1BpzOlw",
    nearbyPlaces: ["Tomas Earnshaw Elementary School"],
    photo: commonsPhoto(
      "Lambingan Ferry Station - Flickr.jpg",
      "barrera_marquez2003",
      "23 July 2008",
      "CC BY 2.0",
      ccBy,
    ),
  },
  5: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Santa+Ana+Ferry+Station+Manila&query_place_id=ChIJpedvSr7JlzMRa7G_ug2SysU",
    nearbyPlaces: ["Santa Ana Public Market"],
    photo: commonsPhoto(
      "Santa Ana Ferry Station - Flickr.jpg",
      "barrera_marquez2003",
      "23 July 2008",
      "CC BY 2.0",
      ccBy,
    ),
  },
  6: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Pureza+Ferry+Terminal&query_place_id=ChIJqfz_VN3JlzMRkisPMl7KHOc",
    nearbyPlaces: ["Philippine Coast Guard Station"],
    photo: commonsPhoto(
      "9920Pasig River Ferry Service 14.jpg",
      "Judgefloro",
      "29 February 2020",
      "CC0 1.0",
      cc0,
    ),
  },
  7: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Quinta+Market+Ferry+Terminal&query_place_id=ChIJiTr5CxzKlzMRup14ZcZNVHo",
    nearbyPlaces: ["Quinta Market", "Quiapo Church"],
    photo: commonsPhoto(
      "Pasig River Ferry - Quinta Market station 22Dec2025 04.jpg",
      "RFNirmala",
      "22 December 2025",
      "CC0 1.0",
      cc0,
    ),
  },
  8: {
    stationMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Escolta+River+Ferry&query_place_id=ChIJFfMSFxrKlzMRKmi8vi2HaPs",
    nearbyPlaces: ["Jones Bridge", "Bureau of Immigration"],
    photo: commonsPhoto(
      "9800Pasig River Ferry Service 03.jpg",
      "Judgefloro",
      "29 February 2020",
      "CC0 1.0",
      cc0,
    ),
  },
};
