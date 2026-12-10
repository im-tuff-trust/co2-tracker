"""Land occupied in the two world wars, for the map's time slider.

The border data (CShapes) only has official borders: during the Second World
War it still shows France and Poland whole. This file adds who actually held
what on 1 July of each war year (the slider shows years, and the map uses
1 July for every year).

Each zone: (occupier, years, units it cuts, outline).
  occupier  an empire id from HISTORICAL in web/common.js ("NAZ" = Nazi Germany),
            or None to mark land that stayed free (the Normandy beachhead).
  years     "1940" or "1941-1944", inclusive
  units     names as the border data gives them ("France", "Russia (Soviet Union)")
  outline   a rough polygon as [(longitude, latitude), ...] or a list of them,
            or None for the whole unit. Outlines only need to be right INSIDE
            the units they cut: they can run out to sea or over other countries.

Zones for the same unit and year apply in order; each takes what's left.
The lines are drawn by hand from the usual history atlases, to a few tens of
kilometres: good for a world map, not for a battle map.
"""

# ---------- First World War (1914-1918): frames 1915-1918 ----------
FRANCE_1915 = [(2.6, 51.3), (2.88, 50.85), (2.78, 50.29), (2.65, 49.98), (3.0, 49.58), (3.32, 49.38),
               (4.03, 49.25), (4.95, 49.2), (5.38, 49.16), (5.55, 48.9), (6.06, 48.9), (7.0, 48.4),
               (9.0, 48.4), (9.0, 52.0), (2.6, 52.0)]
FRANCE_1918 = [(2.6, 51.3), (2.75, 50.8), (2.55, 50.65), (2.78, 50.29), (2.65, 50.0), (2.5, 49.87),
               (2.57, 49.65), (2.9, 49.45), (3.1, 49.25), (3.4, 49.05), (3.7, 49.1), (4.03, 49.25),
               (4.95, 49.2), (5.38, 49.16), (5.55, 48.9), (6.06, 48.9), (7.0, 48.4), (9.0, 48.4),
               (9.0, 52.0), (2.6, 52.0)]
# Russian Poland and Courland, west of the front
RUSSIA_1915 = [(14.0, 57.5), (22.0, 57.5), (22.0, 56.0), (21.5, 55.0), (20.5, 53.2), (20.3, 52.6),
               (20.2, 52.0), (20.8, 51.4), (21.8, 51.0), (22.8, 50.9), (23.8, 50.5), (24.0, 49.5), (14.0, 49.5)]
# Riga - Dvinsk - Baranovichi - Pinsk - Lutsk
RUSSIA_1916 = [(14.0, 57.5), (23.8, 57.3), (23.9, 56.9), (25.0, 56.6), (26.0, 56.2), (26.6, 55.75),
               (26.6, 55.0), (26.5, 54.3), (26.0, 53.5), (25.9, 53.0), (26.0, 52.3), (25.8, 51.8),
               (25.5, 51.3), (25.2, 50.8), (25.0, 50.2), (25.5, 48.0), (14.0, 48.0)]
# After the peace of Brest-Litovsk: the Baltic, Belarus and Ukraine up to Rostov
RUSSIA_1918 = [(14.0, 59.7), (28.2, 59.7), (28.4, 57.8), (29.0, 55.8), (30.4, 54.6), (31.8, 53.0),
               (33.0, 52.3), (34.5, 52.3), (35.6, 51.3), (37.5, 50.4), (38.8, 49.6), (40.0, 48.5),
               (40.0, 47.0), (39.0, 44.0), (14.0, 44.0)]
# Wallachia and Dobruja, after Bucharest fell in December 1916
ROMANIA_1917 = [(22.0, 43.5), (22.0, 45.8), (24.0, 45.6), (26.0, 45.9), (26.9, 46.1), (27.3, 45.6),
                (28.2, 45.4), (29.9, 45.2), (29.9, 43.5)]
# Veneto up to the Piave, after Caporetto (October 1917)
ITALY_1918 = [(12.65, 45.3), (12.2, 45.8), (11.85, 45.95), (11.7, 46.7), (14.0, 46.7), (14.0, 45.3)]

# ---------- Second World War in Europe (1939-1945): frames 1938-1944 ----------
# Poland split along the Nazi-Soviet line (Bug and San rivers)
POLAND_WEST_1940 = [(14.0, 55.0), (22.9, 55.0), (22.8, 53.4), (23.2, 52.6), (23.6, 52.1), (24.1, 50.8),
                    (23.5, 50.4), (22.7, 49.6), (22.0, 49.1), (22.0, 48.5), (14.0, 48.5)]
# The occupied zone: the north and the Atlantic coast (the rest: Vichy France)
FRANCE_1940 = [(6.1, 46.15), (5.5, 47.1), (4.85, 46.8), (3.33, 46.57), (2.07, 47.22), (0.7, 47.2),
               (0.5, 46.3), (0.25, 45.7), (-0.1, 44.8), (-0.5, 43.9), (-1.25, 43.15), (-6.0, 43.0),
               (-6.0, 52.0), (9.0, 52.0), (9.0, 48.0), (7.6, 47.5), (7.0, 47.4)]
# The Italian zone, November 1942 - September 1943: east of the Rhône, and Corsica
FRANCE_ITALIAN_1943 = [[(4.75, 43.0), (4.8, 44.3), (5.0, 45.0), (5.6, 45.6), (5.9, 46.4), (8.0, 46.4), (8.0, 43.0)],
                       [(8.3, 41.2), (8.3, 43.1), (9.7, 43.1), (9.7, 41.2)]]
# Free since D-Day (6 June 1944): the Normandy beachhead and Cherbourg
NORMANDY_1944 = [(-2.0, 49.75), (-1.9, 49.0), (-1.2, 49.0), (-0.75, 49.05), (-0.45, 49.1), (-0.2, 49.3),
                 (-0.2, 49.5), (-2.0, 49.8)]
# Northern Italy, after Rome fell (June 1944)
ITALY_1944 = [(6.5, 43.05), (10.4, 43.05), (11.3, 43.2), (12.1, 43.2), (12.9, 43.2), (13.7, 43.4),
              (14.5, 43.4), (14.5, 47.2), (6.5, 47.2)]
# The Eastern Front on 1 July of each year (everything west of the line)
EAST_1941 = [(14.0, 60.0), (23.0, 60.0), (23.0, 57.8), (24.1, 57.0), (25.5, 56.5), (26.5, 55.9), (27.2, 55.0),
             (27.9, 53.9), (27.0, 52.8), (26.5, 52.0), (25.8, 51.0), (25.0, 49.9), (24.5, 48.5), (24.5, 47.5), (14.0, 47.5)]
EAST_1942 = [(14.0, 60.2), (29.5, 60.2), (29.8, 59.8), (30.4, 59.75), (31.3, 59.4), (31.3, 58.5), (32.2, 58.0),
             (32.5, 57.4), (32.0, 56.6), (33.5, 56.3), (34.6, 56.2), (35.2, 55.6), (35.0, 54.6), (35.4, 54.0),
             (36.3, 53.1), (36.6, 52.0), (37.4, 51.2), (37.6, 50.2), (38.2, 49.3), (38.6, 48.3), (39.0, 47.5),
             (39.0, 46.8), (37.0, 44.0), (14.0, 44.0)]
EAST_1943 = [(14.0, 60.2), (29.5, 60.2), (29.8, 59.8), (30.4, 59.75), (31.3, 59.4), (31.3, 58.4), (30.8, 57.0),
             (31.5, 56.0), (32.5, 55.2), (34.0, 54.4), (35.5, 53.8), (36.3, 53.2), (36.2, 52.3), (35.8, 51.6),
             (36.0, 51.0), (36.6, 50.6), (37.2, 50.1), (37.8, 49.0), (38.6, 48.0), (38.9, 47.2), (38.5, 46.5),
             (37.0, 44.0), (14.0, 44.0)]
EAST_1944 = [(14.0, 60.0), (28.0, 60.0), (28.2, 59.4), (27.8, 57.8), (28.5, 56.0), (28.0, 54.5), (28.3, 53.5),
             (27.0, 52.0), (25.0, 51.3), (25.0, 49.8), (25.5, 48.6), (26.5, 48.0), (27.0, 47.2), (28.5, 46.5),
             (29.6, 46.0), (30.2, 45.6), (14.0, 45.6)]

# ---------- Second World War in Asia (1931-1945) ----------
# Manchukuo, from the 1931 invasion of Manchuria
MANCHURIA = [(113.0, 54.0), (136.0, 54.0), (136.0, 38.0), (121.5, 38.5), (119.8, 39.9), (117.5, 40.4),
             (116.3, 41.8), (117.0, 43.5), (115.8, 45.0), (113.0, 46.0)]
# Northern and eastern China, from the 1937 invasion. Inner Mongolia - Shanxi - Yellow River - Yangtze
CHINA_1938 = [(105.0, 45.0), (110.0, 41.5), (110.0, 40.0), (111.0, 37.5), (112.0, 36.5), (113.0, 35.2),
              (114.3, 34.8), (116.5, 33.5), (117.0, 32.0), (116.5, 31.0), (117.0, 30.4), (118.5, 30.4),
              (120.2, 30.0), (123.0, 30.0), (123.0, 45.0)]
GUANGZHOU = [(112.6, 22.3), (112.8, 23.6), (114.0, 23.6), (114.3, 22.5)]
HAINAN = [(108.4, 18.0), (108.4, 20.3), (111.2, 20.3), (111.2, 18.0)]
CHINA_1939 = [(105.0, 45.0), (110.0, 41.5), (110.0, 40.0), (111.0, 37.5), (111.5, 35.0), (114.0, 34.6),
              (114.0, 32.5), (113.0, 31.5), (112.2, 30.7), (113.2, 29.4), (114.5, 29.2), (116.0, 29.8),
              (117.5, 30.3), (119.5, 29.8), (120.5, 30.0), (123.0, 30.0), (123.0, 45.0)]
CHINA_1940 = [(105.0, 45.0), (110.0, 41.5), (110.0, 40.0), (111.0, 37.5), (111.5, 35.0), (114.0, 34.6),
              (114.0, 32.5), (113.0, 31.5), (111.3, 30.7), (112.2, 29.8), (113.2, 29.4), (114.5, 29.2),
              (116.0, 29.8), (117.5, 30.3), (119.5, 29.8), (120.5, 30.0), (123.0, 30.0), (123.0, 45.0)]
# Operation Ichi-Go (1944): all of Henan, and south to Changsha
CHINA_1944 = [(105.0, 45.0), (110.0, 41.5), (110.0, 40.0), (111.0, 37.5), (110.8, 34.5), (111.2, 33.8),
              (112.5, 33.0), (113.0, 31.5), (111.3, 30.7), (112.0, 29.0), (112.6, 27.5), (113.5, 27.8),
              (114.5, 28.6), (116.0, 29.8), (117.5, 30.3), (119.5, 29.8), (120.5, 30.0), (123.0, 30.0), (123.0, 45.0)]
# ... and the corridor from Changsha down to Guangzhou
CHINA_CORRIDOR = [(112.0, 28.8), (111.3, 26.0), (110.2, 25.3), (110.8, 24.5), (112.5, 23.5), (114.2, 22.6),
                  (114.5, 24.5), (113.8, 27.5), (113.5, 28.8)]
# New Britain, New Ireland and Bougainville (Rabaul), and the north coast of New Guinea
NEW_GUINEA_ISLANDS = [(148.2, -1.5), (156.5, -1.5), (156.5, -7.5), (148.2, -7.0)]
NEW_GUINEA_COAST_1942 = [(141.0, -2.0), (141.0, -4.0), (144.0, -5.0), (145.5, -6.0), (147.0, -7.3),
                         (147.6, -7.0), (148.2, -6.0), (148.2, -2.0)]
NEW_GUINEA_COAST_1944 = [(141.0, -2.0), (141.0, -4.0), (143.8, -4.6), (145.0, -4.6), (145.0, -2.0)]

MALAYA = ["Federated Malay States", "Unfederated Malay States", "Straits Settlements",
          "Sabah (North Borneo)", "Sarawak", "Brunei"]
INDOCHINA = ["Vietnam (Annam/Cochin China/Tonkin)", "Laos", "Cambodia (Kampuchea)"]
NEW_GUINEA = "New Guinea (German New Guinea) (Kaiser Wilhelmsland)"

ZONES = [
    # ----- First World War -----
    ("DEU", "1915-1918", ["Belgium"], None),
    ("DEU", "1915-1917", ["France"], FRANCE_1915),
    ("DEU", "1918", ["France"], FRANCE_1918),
    ("DEU", "1915", ["Russia (Soviet Union)"], RUSSIA_1915),
    ("DEU", "1916-1917", ["Russia (Soviet Union)"], RUSSIA_1916),
    ("DEU", "1918", ["Russia (Soviet Union)"], RUSSIA_1918),
    ("DEU", "1917-1918", ["Rumania"], ROMANIA_1917),
    ("HAB", "1916-1918", ["Serbia", "Montenegro"], None),
    ("HAB", "1918", ["Italy/Sardinia"], ITALY_1918),
    # ----- Second World War in Europe -----
    ("NAZ", "1938-1944", ["Austria"], None),                  # annexed in March 1938
    ("NAZ", "1939-1944", ["Czechoslovakia"], None),           # Sudetenland 1938, the rest March 1939
    ("NAZ", "1940", ["Poland"], POLAND_WEST_1940),
    ("SUN", "1940", ["Poland"], None),                        # the east: the Soviet Union
    ("NAZ", "1941-1944", ["Poland"], None),
    ("NAZ", "1940-1944", ["Netherlands", "Belgium", "Luxembourg", "Denmark", "Norway"], None),
    ("NAZ", "1940-1942", ["France"], FRANCE_1940),
    ("ITA", "1943", ["France"], FRANCE_ITALIAN_1943),
    (None, "1944", ["France"], NORMANDY_1944),
    ("NAZ", "1943-1944", ["France"], None),
    ("NAZ", "1941-1944", ["Yugoslavia", "Greece"], None),
    ("ITA", "1943", ["Albania"], None),                       # Italian since 1939 (see HISTORICAL)
    ("NAZ", "1944", ["Albania", "Hungary"], None),
    ("NAZ", "1944", ["Italy/Sardinia"], ITALY_1944),
    ("NAZ", "1941", ["Russia (Soviet Union)"], EAST_1941),
    ("NAZ", "1942", ["Russia (Soviet Union)"], EAST_1942),
    ("NAZ", "1943", ["Russia (Soviet Union)"], EAST_1943),
    ("NAZ", "1944", ["Russia (Soviet Union)"], EAST_1944),
    # ----- Second World War in Asia and the Pacific -----
    ("JPN", "1932-1945", ["China"], MANCHURIA),
    ("JPN", "1938", ["China"], CHINA_1938),
    ("JPN", "1939", ["China"], [CHINA_1939, GUANGZHOU, HAINAN]),
    ("JPN", "1940-1943", ["China"], [CHINA_1940, GUANGZHOU, HAINAN]),
    ("JPN", "1944", ["China"], [CHINA_1944, GUANGZHOU, HAINAN]),
    ("JPN", "1945", ["China"], [CHINA_1944, CHINA_CORRIDOR, GUANGZHOU, HAINAN]),
    ("JPN", "1942-1944", ["Philippines", "Myanmar (Burma)"], None),
    ("JPN", "1942-1945", ["Indonesia", "East Timor"] + MALAYA + INDOCHINA, None),
    ("JPN", "1942-1945", [NEW_GUINEA], NEW_GUINEA_ISLANDS),
    ("JPN", "1942-1943", [NEW_GUINEA], NEW_GUINEA_COAST_1942),
    ("JPN", "1944-1945", [NEW_GUINEA], NEW_GUINEA_COAST_1944),
]


def zones_for(name, year):
    """The zones that cut the unit called `name` in `year`, in order."""
    out = []
    for owner, years, units, outline in ZONES:
        first, _, last = years.partition("-")
        if name in units and int(first) <= year <= int(last or first):
            out.append((owner, outline))
    return out
