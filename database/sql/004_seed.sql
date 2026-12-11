-- Initial station configuration. No sample ferries, passenger events, GPS
-- packets or activity records are created: operational data comes only from
-- the deployed devices and station staff.
--
-- The eight stations are the real ones, in the order they are served. Their
-- names, their positions and their Google Maps links come from the survey
-- document, which carries a Google place ID for each station. The links are
-- exposed by the public read-only API.
--
-- The coordinates come from OpenStreetMap. They draw the schematic route
-- diagram and work out the distance and the arrival time; the diagram says on
-- it that it is not for navigation. The Google Maps link is what takes a
-- passenger to the exact place.

TRUNCATE TABLE "ActivityLog", "GpsLog", "PassengerEvent", "User", "Ferry", "Station"
  RESTART IDENTITY CASCADE;

INSERT INTO "Station" (id, name, lat, lon, "order", "isOpen", notice,
                       "operatingHours", "boardingInfo", "mapsUrl")
VALUES
  (1, 'Guadalupe Ferry Station', 14.5679915, 121.0478734, 1, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Guadalupe+Ferry+Station&query_place_id=ChIJz-js4lrIlzMRn-EsWwlYPXE'),
  (2, 'Hulo Ferry Station', 14.5680204, 121.0337175, 2, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Hulo+Ferry+Station&query_place_id=ChIJ8U6HNVPIlzMRR3apRQPmW90'),
  (3, 'Valenzuela Ferry Station', 14.5739117, 121.0257227, 3, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Valenzuela+Ferry+Station&query_place_id=ChIJ9UoKxbHJlzMRZdSSgEoCBEI'),
  (4, 'Lambingan Ferry Terminal', 14.5872813, 121.0184560, 4, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Lambingan+Ferry+Terminal&query_place_id=ChIJyxFJUcbJlzMRXAAU1BpzOlw'),
  (5, 'Santa Ana Ferry Station', 14.5826753, 121.0120195, 5, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Santa+Ana+Ferry+Station+Manila&query_place_id=ChIJpedvSr7JlzMRa7G_ug2SysU'),
  (6, 'Pureza Ferry Terminal', 14.6016408, 121.0050997, 6, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Pureza+Ferry+Terminal&query_place_id=ChIJqfz_VN3JlzMRkisPMl7KHOc'),
  (7, 'Quinta Market Ferry Terminal', 14.5966352, 120.9827740, 7, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Quinta+Market+Ferry+Terminal&query_place_id=ChIJiTr5CxzKlzMRup14ZcZNVHo'),
  (8, 'Escolta River Ferry', 14.5964417, 120.9774937, 8, FALSE, NULL,
   NULL, NULL,
   'https://www.google.com/maps/search/?api=1&query=Escolta+River+Ferry&query_place_id=ChIJFfMSFxrKlzMRKmi8vi2HaPs');

-- The stations use fixed ids, so the sequence is moved past the configured
-- route. Other operational tables remain empty until the app or devices add
-- real records.
SELECT setval(pg_get_serial_sequence('"Station"', 'id'),
              (SELECT COALESCE(MAX(id), 1) FROM "Station"));
SELECT setval(pg_get_serial_sequence('"Ferry"', 'id'),
              (SELECT COALESCE(MAX(id), 1) FROM "Ferry"));
SELECT setval(pg_get_serial_sequence('"User"', 'id'),
              (SELECT COALESCE(MAX(id), 1) FROM "User"));
SELECT setval(pg_get_serial_sequence('"GpsLog"', 'id'),
              (SELECT COALESCE(MAX(id), 1) FROM "GpsLog"));
SELECT setval(pg_get_serial_sequence('"PassengerEvent"', 'id'),
              (SELECT COALESCE(MAX(id), 1) FROM "PassengerEvent"));
SELECT setval(pg_get_serial_sequence('"ActivityLog"', 'id'),
              (SELECT COALESCE(MAX(id), 1) FROM "ActivityLog"));
