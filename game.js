// Highway to Heaven (Ride Up 2.0 game, sheets 70-71): drive your taxi up the real 15.6 km road from the Bir landing to
// Billing. A lane runner: swipe left / right to change lanes, swipe up to hop a pothole, swipe the way the sign points at
// each of the 13 hairpins. Pick up waving pilots; close shaves and pickups fill the FURIOUS bar (the Bir joke about the
// taxi drivers), which gives a few seconds of speed while the pilots shout "Bhaiya, dheere!".
// The bends come from OpenStreetMap (© OpenStreetMap contributors, ODbL), the climb from Copernicus GLO-30 heights; the art is painted (art/game/, made with
// AI image tools and art-directed for Ride Up). Loaded only when the game is opened; sw.js keeps it for no signal.
// Best run kept on this phone only (rideup_game_best, through the app's own storage helpers).
(function () {
  "use strict";
  var TRACK = {"curve":[0,5.1,-1.5,-5.7,1.8,0.0,0.2,1.2,-4.9,-40,29.3,-0.6,-5.4,0.2,-2.7,-14.7,-2.3,1.4,-18.3,-23.8,-0.7,-29.4,-24.9,14.7,8.1,6.6,15.7,13.4,-4.4,0.0,-0.5,-0.7,1.2,16.9,-24.6,-5.4,-26.0,-9.4,1.4,4.8,3.4,16.2,8.6,-30.5,1.7,2.4,-3.4,-3.3,-1.9,0.0,0.9,-0.6,7.6,40,2.9,-7.7,0.4,9.1,-0.8,-1.5,-4.9,-3.4,0.0,0.0,-1.4,-0.1,-2.9,0.2,1.0,0.0,0.0,3.2,7.3,13.6,10.9,-31.1,-9.1,-15.9,7.2,9.6,9.6,21.8,-40,-5.9,40,-5.7,-11.9,-5.2,0.0,4.6,1.0,40,3.5,-23.2,-5.4,-4.8,-18.4,-16.8,13.8,3.0,-19.6,-7.9,40,28.7,16.6,-40,-40,4.3,7.5,-0.6,-40,-40,-15.9,-2.5,-0.0,0.0,0.0,-1.3,-2.7,-0.0,10.1,0.7,16.5,2.2,-40,27.7,-8.2,-2.7,31.8,38.8,15.7,-3.6,-10.6,-40,-40,-3.8,40,11.1,-8.4,0.1,-1.9,-7.6,-16.6,2.8,33.6,0.0,16.7,21.2,23.4,29.9,9.5,2.7,0.2,-20.9,-0.7,-22.4,-40,35.0,28.8,-9.0,-40,-19.1,-5.0,-34.8,-7.3,0.0,22.4,18.8,0.0,0.0,15.7,29.9,13.1,21.5,1.3,-39.9,-5.2,-2.6,-11.3,-0.4,14.5,-0.0,-18.5,-0.4,0.0,0.5,1.2,0,0,0,0,0,0,0,0,0,2.8,-0.0,-32.1,-40,-26.9,-10.8,-0.0,0.0,9.4,0.0,2.6,13.9,-0.0,-4.5,-11.3,0.0,0.0,12.6,4.8,-23.7,-27.8,-2.1,-9.6,-18.1,8.5,40,0.0,-16.7,-14.9,0.0,0.0,-0.0,1.3,40,0,0,0,0,0,0,0,0,0,36.1,10.1,0.0,0.0,-4.9,-11.9,-12.5,-40,-11.7,-4.0,0.0,27.5,13.1,-8.7,-11.7,-17.1,-3.7,-13.0,11.3,16.2,35.8,0.0,0.0,0.0,7.3,8.4,-19.8,13.2,40,11.5,16.4,30.3,0.0,0.0,-34.5,-1.3,13.7,23.7,-6.2,-16.5,33.8,-8.5,-14.1,0.0,-23.0,0,0,0,0,0,0,0,0,0,-12.8,-40,-11.3,7.7,37.9,23.3,0.0,12.5,15.8,0,0,0,0,0,0,0,0,0,0.0,12.2,0.1,-0.0,-4.6,-9.3,-0.0,-3.6,-10.6,28.6,5.1,0.0,23.8,26.7,-4.9,-40,-39.4,-2.2,15.8,7.5,-33.8,-19.4,0.0,0.0,11.7,9.7,-19.0,-3.1,-2.6,-17.0,0.0,10.1,7.5,8.3,0.0,0,0,0,0,0,0,0,0,0,24.4,0.0,-0.0,-0.9,-6.6,-9.0,-6.1,14.0,15.2,-37.3,-13.3,21.3,2.2,28.5,5.3,0.0,7.3,21.9,13.1,11.7,1.7,10.4,16.0,12.0,8.5,-0.2,-23.9,0.0,0.0,0.0,14.4,11.9,0.0,0.0,0.0,17.2,-11.1,-17.2,-11.9,-1.1,-11.3,-15.4,-27.2,25.2,30.5,-10.3,-7.2,-9.4,-17.3,0.0,0.0,25.9,-40,-6.2,7.0,-17.6,-4.7,-3.9,15.2,5.7,0.0,23.4,10.1,-17.8,-26.1,11.6,40,0,0,0,0,0,0,0,0,0,-35.5,-1.2,25.6,-0.0,-15.8,-33.2,-24.5,40,-9.2,-1.7,16.6,-29.6,-10.4,-5.1,-7.8,-3.1,-4.5,0.0,32.1,40,-26.1,3.0,0.4,-40,0.0,40,4.6,17.9,-12.2,-9.6,30.7,4.4,0.0,-6.9,-0.5,0.0,13.1,22.6,-2.3,-27.2,0,0,0,0,0,0,0,0,0,7.2,11.8,-0.0,12.1,13.1,-11.4,18.7,4.1,-22.2,-5.2,-17.2,-6.9,0.0,35.5,3.5,0.0,-36.0,-31.1,22.4,9.6,-22.9,12.4,-11.5,-21.4,-16.3,-26.4,40,40,-30.5,-16.9,-8.2,-29.9,-2.9,0.0,-15.9,-6.2,-2.0,40,24.9,0.0,-18.1,-2.0,21.8,1.3,7.1,0.0,12.5,5.3,-9.7,0.0,0.0,0,0,0,0,0,0,0,0,0,0.0,0.1,16.3,0.0,0.0,0.0,0.0,0.0,0.0,-7.6,-17.3,0.0,-0.0,-0.5,-25.1,-40,10.3,16.4,-19.0,-16.9,0.0,-0.0,40,4.3,4.0,5.7,0.0,-0.0,0.0,0.0,9.5,9.3,11.2,-13.2,-11.0,-0.3,-6.2,-0.0,0,0,0,0,0,0,0,0,0,11.3,-7.6,-39.7,25.0,25.0,12.3,25.4,3.4,-40,-34.7,0.5,30.9,10.9,38.8,8.5,-22.9,-18.0,40,5.0,-36.6,-9.1,34.1,4.5,5.1,4.8,-0.0,-3.6,-19.0,-40,-27.8,16.8,7.8,-1.2,-11.2,0.0,0.0,0.0,0.0,40,21.8,2.2,0.8,0.0,-14.2,-22.8,-23.7,0.0,12.7,12.6,0.0,21.6,18.9,-10.1,-6.2,0,0,0,0,0,0,0,0,0,10.8,9.4,-24.4,-1.9,0.0,0.0,8.3,10.2,0.0,0,0,0,0,0,0,0,0,0,26.0,8.7,-4.9,-27.7,15.8,-2.7,-40,-40,12.0,4.2,9.7,4.8,16.9,11.0,2.8,8.3,0.0,-8.5,-37.2,13.6,40,8.2,-39.6,-34.2,5.7,35.2,17.1,18.0,0.0,-7.8,-0.9,6.6,13.2,-8.7,-40,-40,5.2,4.1,5.2,9.9,0.0,0,0,0,0,0,0,0,0,0,1.8,28.7,30.9,0.0,0.0,0.0,0.0,0.0,36.0,40,4.6,22.9,17.9,-3.7,-11.2,-19.4,-18.8,-22.9,3.7,25.5,-3.3,-10.0,-8.4,-31.2,-32.2,0.0,3.3,40,26.4,-28.1,-13.2,2.4,40,18.3,-7.9,-0.0,-40,-23.6,40,-6.1,-40,-7.1,7.9,8.6,0.0,12.4,30.4,0,0,0,0,0,0,0,0,0,0.0,0.0,4.6,6.7,0.0,0.0,0],"elev":[1413,1413,1414,1414,1414,1415,1415,1416,1417,1418,1419,1420,1421,1423,1424,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1444,1445,1446,1447,1448,1449,1450,1451,1452,1452,1453,1453,1453,1454,1454,1454,1455,1456,1456,1457,1458,1459,1460,1461,1462,1464,1465,1467,1469,1471,1473,1475,1476,1478,1480,1482,1484,1485,1487,1489,1490,1492,1494,1495,1496,1498,1499,1501,1502,1504,1506,1507,1509,1511,1512,1514,1515,1517,1519,1521,1523,1525,1527,1528,1530,1532,1534,1536,1538,1540,1542,1544,1546,1547,1549,1550,1552,1553,1554,1556,1557,1558,1559,1560,1561,1563,1564,1565,1567,1568,1571,1573,1576,1579,1582,1584,1587,1588,1590,1591,1592,1594,1595,1597,1598,1599,1598,1598,1599,1599,1600,1601,1604,1607,1610,1613,1615,1618,1620,1622,1625,1628,1630,1631,1632,1632,1632,1632,1631,1631,1630,1630,1631,1631,1633,1634,1636,1638,1641,1643,1646,1650,1653,1656,1658,1661,1663,1664,1665,1667,1667,1667,1668,1668,1669,1669,1670,1672,1673,1673,1674,1676,1678,1679,1680,1682,1683,1686,1688,1689,1691,1691,1692,1693,1695,1696,1696,1696,1697,1696,1696,1697,1697,1697,1699,1700,1700,1702,1702,1703,1705,1707,1712,1714,1716,1719,1721,1722,1724,1724,1726,1727,1730,1733,1734,1735,1737,1738,1739,1739,1739,1739,1739,1741,1742,1743,1743,1742,1741,1740,1739,1738,1738,1739,1741,1742,1745,1746,1747,1748,1749,1751,1753,1756,1759,1762,1763,1764,1766,1768,1769,1771,1773,1776,1778,1781,1783,1785,1788,1790,1793,1796,1800,1803,1805,1807,1809,1811,1813,1814,1815,1816,1818,1818,1819,1818,1818,1817,1816,1815,1815,1815,1814,1813,1813,1813,1813,1813,1814,1814,1814,1817,1818,1820,1822,1825,1826,1828,1828,1829,1830,1830,1830,1830,1830,1830,1829,1828,1827,1826,1824,1823,1823,1824,1824,1824,1825,1825,1828,1829,1831,1832,1832,1834,1835,1837,1839,1840,1843,1846,1848,1851,1853,1854,1855,1858,1860,1863,1865,1867,1870,1872,1875,1876,1877,1879,1881,1883,1886,1888,1891,1894,1898,1902,1905,1908,1912,1916,1918,1922,1925,1928,1930,1934,1936,1938,1941,1942,1944,1944,1945,1945,1946,1948,1948,1950,1950,1951,1951,1953,1953,1953,1952,1952,1953,1953,1952,1951,1951,1951,1951,1952,1951,1950,1949,1952,1954,1955,1956,1958,1961,1964,1968,1970,1973,1975,1976,1978,1980,1982,1983,1983,1983,1983,1982,1982,1980,1979,1980,1981,1984,1986,1988,1990,1990,1990,1991,1994,1998,2002,2005,2010,2013,2015,2017,2018,2020,2023,2026,2030,2033,2035,2038,2040,2041,2041,2040,2039,2038,2036,2034,2032,2032,2030,2029,2030,2031,2032,2033,2035,2039,2042,2045,2049,2053,2058,2063,2067,2070,2072,2075,2076,2077,2079,2078,2078,2077,2077,2075,2076,2076,2076,2076,2076,2077,2077,2076,2077,2076,2077,2078,2082,2085,2090,2092,2095,2096,2099,2100,2103,2106,2109,2110,2112,2115,2116,2115,2114,2113,2112,2111,2111,2110,2110,2110,2110,2110,2111,2113,2114,2116,2118,2121,2124,2126,2127,2129,2130,2132,2134,2134,2135,2137,2138,2141,2142,2142,2143,2144,2145,2148,2149,2151,2153,2153,2155,2155,2155,2155,2154,2154,2155,2154,2154,2154,2153,2152,2152,2151,2151,2151,2151,2153,2154,2154,2154,2154,2156,2158,2160,2162,2164,2166,2168,2170,2174,2177,2179,2182,2187,2191,2194,2197,2198,2198,2198,2199,2200,2200,2201,2199,2199,2199,2198,2197,2196,2197,2199,2200,2203,2205,2208,2210,2211,2212,2213,2215,2216,2217,2219,2220,2220,2220,2221,2222,2223,2224,2225,2226,2227,2229,2231,2232,2234,2235,2236,2237,2238,2239,2240,2242,2244,2246,2247,2247,2247,2248,2248,2249,2250,2252,2254,2255,2256,2256,2255,2255,2255,2255,2258,2260,2261,2263,2263,2264,2264,2266,2268,2271,2274,2277,2279,2280,2282,2285,2288,2291,2294,2297,2301,2303,2304,2306,2305,2304,2304,2304,2305,2306,2306,2304,2303,2301,2299,2298,2298,2297,2298,2301,2303,2304,2304,2305,2305,2307,2308,2309,2312,2315,2318,2320,2323,2325,2327,2329,2333,2337,2340,2344,2347,2350,2352,2354,2355,2355,2356,2356,2356,2356,2356,2356,2356,2356,2357,2358,2359,2361,2362,2363,2365,2367,2368,2369,2370,2370,2371,2373,2374,2375,2375,2375,2375,2378,2379,2381,2383,2385,2386,2389,2392,2393,2394,2394,2394,2396,2398,2399,2400,2400],"hair":[[191,1],[234,-1],[288,1],[306,-1],[350,-1],[426,1],[475,-1],[535,1],[582,-1],[645,-1],[663,1],[713,-1],[769,1]]};   // bends (degrees per 20 m), height (m) every 20 m, hairpins [sample, 1 left / -1 right]

  var SIZE = { deodar: 2900, pine: 2600, bush: 620, stone: 240, mile: 330, chev: 560, flags: 2300, rocks: 430, hole: 150, cow: 560, cowlie: 400, goats: 470, shepherd: 640, fALTO: 720, fBOLERO: 800, fEECO: 800, pilota: 760, pilotb: 760 };
  var FILES = { valley: "art/game/valley.webp", wall: "art/game/hillside.webp", carALTO: "art/game/car-alto.webp", carBOLERO: "art/game/car-bolero.webp", carEECO: "art/game/car-eeco.webp", carOTHER: "art/game/car-tank.webp",
    fALTO: "art/car-front-alto.webp", fBOLERO: "art/car-front-bolero.webp", fEECO: "art/car-front-eeco.webp",
    gR: "art/glider-red.webp", gB: "art/glider-blue.webp", gY: "art/glider-yellow.webp", wLong: "art/wisp-long.webp", wPuff: "art/wisp-puff.webp", wThin: "art/wisp-thin.webp" };
  // the sky is alive like the home painting: paragliders soaring over the valley and wisps of cloud on the wind
  var SKY = [
    { k: "wLong", y: .10, h: .05, v: 4, x: .1, a: .75 }, { k: "wPuff", y: .17, h: .06, v: 6, x: .7, a: .7 }, { k: "wThin", y: .06, h: .035, v: 3, x: .45, a: .65 },
    { k: "gR", y: .15, h: .035, v: 9, x: .2, bob: 1 }, { k: "gB", y: .22, h: .027, v: 7, x: .62, bob: 1.6 }, { k: "gY", y: .11, h: .022, v: 11, x: .9, bob: .8 },
    { k: "gB", y: .28, h: .02, v: 6, x: .38, bob: 2.1 }, { k: "gR", y: .32, h: .016, v: 8, x: .8, bob: 1.3 }];
  ["deodar", "pine", "bush", "stone", "mile", "chev", "rocks", "hole", "flags", "cow", "cowlie", "goats", "shepherd", "pilota", "pilotb"].forEach(function (k) { FILES[k] = "art/game/" + k + ".webp"; });
  var CARS = { ALTO: { n: "Alto", seats: 4, w: .62, turn: 1.15 }, BOLERO: { n: "Bolero", seats: 5, w: .70, turn: .95 }, EECO: { n: "Eeco", seats: 6, w: .66, turn: 1 }, OTHER: { n: "Tank", seats: 8, w: .78, turn: .85 } };
  var IMG = {}, FEET = {};   // FEET[car] = for each drawn frame, where its wheels touch the road (so the shadow follows the lean)
  function ok(k) { return IMG[k] && IMG[k].complete && IMG[k].naturalWidth; }
  function load() {
    Object.keys(FILES).forEach(function (k) {
      if (IMG[k]) return; var i = new Image(); i.src = FILES[k]; IMG[k] = i;
      if (k.indexOf("car") === 0) i.onload = function () { FEET[k] = wheels(i); };
    });
  }
  function wheels(im) {   // the lowest 8 % of each frame: leftmost and rightmost solid pixel = where the tyres are
    try {
      var fw = Math.floor(im.naturalWidth / 3), h = im.naturalHeight, c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = h;
      var g = c.getContext("2d"); g.drawImage(im, 0, 0); var d = g.getImageData(0, Math.floor(h * .92), c.width, Math.ceil(h * .08)).data, out = [];
      for (var f = 0; f < 3; f++) { var lo = fw, hi = 0; for (var y = 0; y < Math.ceil(h * .08); y++) for (var x = 0; x < fw; x++) if (d[(y * c.width + f * fw + x) * 4 + 3] > 140) { if (x < lo) lo = x; if (x > hi) hi = x; } out.push(hi > lo ? [lo / fw, hi / fw] : [.08, .92]); }
      return out;
    } catch (e) { return null; }
  }

  // ---- the road: every real 20 m becomes 8 segments of 2.5 m; hairpins split it into legs; hill and cliff swap at each
  var SEG = 200, ROADW = 1500, PER = 8, MPERSEG = 2.5, CAMH = 900, DEPTH = 1 / Math.tan(50 * Math.PI / 180), DRAW = 170, LANES = [-.62, 0, .62];
  var WALLH = 11000, LEAN = 3.2;
  var segs = [], legEnds = [], N = 0, TOTAL_M = 0;
  function build() {
    if (segs.length) return;
    var side = 1, hp = TRACK.hair.slice(), y = 0, C = TRACK.curve, E = TRACK.elev;
    for (var s = 0; s < C.length; s++) {
      var nextHp = hp.length && hp[0][0] === s ? hp.shift() : null;
      for (var k = 0; k < PER; k++) {
        var i = segs.length, e0 = E[s], e1 = E[Math.min(E.length - 1, s + 1)], dy = (e1 - e0) / PER * MPERSEG * 4;
        segs.push({ i: i, curve: -C[s] / PER * 1.4, y1: y, y2: y + dy, side: side, band: Math.floor(i / 3) % 2, sprites: [] }); y += dy;
      }
      if (nextHp) { var last = segs.length - 1; for (var j = last - 24; j <= last; j++) segs[j].curve = 0; legEnds.push({ i: last, dir: nextHp[1] }); segs[last].end = nextHp[1]; side = -side; }
    }
    for (var j2 = 0; j2 < 60; j2++) { var i2 = segs.length; segs.push({ i: i2, curve: 0, y1: y, y2: y, side: side, band: Math.floor(i2 / 3) % 2, sprites: [] }); }
    N = segs.length; TOTAL_M = (N - 60) * MPERSEG;
  }
  var rnd = Math.random, onc = [];
  function dress() {   // roadside things and what's on the road, new every run
    var seed = Math.floor(Math.random() * 1e6) + 1; rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    onc = [];
    for (var i = 0; i < N; i++) {
      var s = segs[i]; s.sprites = []; s.hit = null;
      if (i % 4 === 0) s.sprites.push({ k: "stone", x: -s.side * 1.08 });
      if (i % 7 === 0) s.sprites.push({ k: rnd() < .55 ? "deodar" : "pine", x: s.side * (1.45 + rnd() * .7) });
      if (i % 11 === 3) s.sprites.push({ k: "bush", x: s.side * (1.22 + rnd() * .15) });
      if (i % 173 === 50) s.sprites.push({ k: "flags", x: s.side * 1.25 });
      if (i % 23 === 9) s.sprites.push({ k: "pine", x: -s.side * (1.55 + rnd() * .5), low: 1 });
      var km = Math.round((TOTAL_M - i * MPERSEG) / 1000);
      if (i > 0 && Math.abs((TOTAL_M - i * MPERSEG) - km * 1000) < MPERSEG / 2 && km > 0) s.sprites.push({ k: "mile", x: -s.side * 1.3, t: km });
    }
    var at = 70;
    while (at < N - 80) {
      var le = legEnd(at); if (le && le.i - at < 40) { at = le.i + 30; continue; }
      var p = at / N, r = rnd(), lane = Math.floor(rnd() * 3);
      if (r < .20) segs[at].hit = { k: "pilot", lane: lane, p: rnd() < .5 ? "pilota" : "pilotb", ph: Math.floor(rnd() * 4) };
      else if (r < .40) segs[at].hit = { k: rnd() < .6 ? "cow" : "cowlie", lane: lane, flip: rnd() < .5 };
      else if (r < .52) segs[at].hit = { k: "rocks", lane: lane };
      else if (r < .66) segs[at].hit = { k: "hole", lane: lane };
      else if (r < .78) segs[at].hit = { k: "goats", lane: lane === 1 ? 0 : lane, two: 1 };
      else onc.push({ z: at * SEG, lane: lane, sp: 2400, f: ["fALTO", "fBOLERO", "fEECO"][Math.floor(rnd() * 3)] });
      at += Math.round(34 - 22 * p + rnd() * 22);
    }
  }
  function legEnd(i) { for (var k = 0; k < legEnds.length; k++) if (legEnds[k].i >= i) return legEnds[k]; return null; }

  // ---- the screen
  var root, cv, cx, W, H, DPR, el = {}, opts = {}, G = { st: "menu" }, car = "ALTO", raf = 0, last = 0, bubT = 0, skyOff = 0, dust = [];
  var CSS = ".hth{position:absolute;inset:0;background:#0f1a24;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#fff}" +
    ".hth canvas{position:absolute;inset:0;width:100%;height:100%;display:block}" +
    ".hth-hud{position:absolute;left:0;right:56px;top:env(safe-area-inset-top,0px);padding:10px 14px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.6)}" +
    ".hth-km b{font-size:30px;font-weight:800;font-variant-numeric:tabular-nums}.hth-km span{display:block;font-size:13px;font-weight:600}" +
    ".hth-seats{display:flex;gap:4px;margin-top:6px;justify-content:flex-end}.hth-seats i{width:14px;height:14px;border-radius:50%;border:1.5px dashed rgba(255,255,255,.85);box-sizing:border-box}.hth-seats i.on{border:0;background:#F5C518}" +
    ".hth-car{font-size:13px;font-weight:700;text-align:right}" +
    ".hth-x{position:absolute;right:10px;top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:50%;border:0;background:rgba(14,22,32,.7);color:#fff;font-size:18px}" +
    ".hth-prog{position:absolute;left:14px;right:14px;top:calc(env(safe-area-inset-top,0px) + 3px);height:3px;background:rgba(255,255,255,.25);border-radius:2px;pointer-events:none}.hth-prog i{position:absolute;left:0;top:0;bottom:0;background:#F5C518;border-radius:2px}" +
    ".hth-bar{position:absolute;left:14px;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);height:30px;border-radius:8px;background:rgba(0,0,0,.45);overflow:hidden;pointer-events:none}" +
    ".hth-bar i{position:absolute;inset:0 auto 0 0;width:0;background:#E5533D;transition:width .15s}.hth-bar span{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;font-size:13px;letter-spacing:.12em}" +
    ".hth-sign{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:#F5C518;color:#141719;font-weight:900;font-size:20px;border-radius:10px;padding:6px 14px;border:3px solid #141719;pointer-events:none;white-space:nowrap}" +
    ".hth-bub{position:absolute;left:50%;transform:translateX(-50%);bottom:30%;background:#fff;color:#141719;font-weight:800;font-size:18px;border-radius:14px;padding:8px 14px;pointer-events:none;white-space:nowrap}" +
    ".hth-card{position:absolute;left:16px;right:16px;top:50%;transform:translateY(-50%);max-width:420px;margin:0 auto;background:#14202b;border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)}" +
    ".hth-card h2{margin:0;font-size:24px}.hth-card p{margin:0;color:#c3ccd4;font-size:15px;line-height:1.45}" +
    ".hth-cars{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.hth-cars button{background:#203040;color:#fff;border:2px solid transparent;border-radius:12px;padding:6px 2px;font:700 13px/1.2 inherit;font-family:inherit;min-height:48px}" +
    ".hth-cars button small{display:block;font-weight:500;opacity:.75;font-size:11px}.hth-cars button.on{border-color:#F5C518}" +
    ".hth-go{background:#F5C518;color:#141719;border:0;border-radius:12px;font:800 17px inherit;font-family:inherit;min-height:50px}" +
    ".hth-back{background:rgba(255,255,255,.1);color:#fff;border:0;border-radius:12px;font:700 15px inherit;font-family:inherit;min-height:46px}" +
    ".hth [hidden]{display:none!important}";
  function mk() {
    if (!document.getElementById("hthCss")) { var st = document.createElement("style"); st.id = "hthCss"; st.textContent = CSS; document.head.appendChild(st); }
    root.innerHTML = '<div class="hth"><canvas aria-label="Highway to Heaven: swipe to change lanes"></canvas><div class="hth-prog"><i></i></div>' +
      '<div class="hth-hud"><div class="hth-km"><b>15.6 km</b><span>to Billing</span></div><div><div class="hth-car"></div><div class="hth-seats"></div></div></div>' +
      '<button class="hth-x" type="button" aria-label="Close the game">✕</button><div class="hth-bar"><i></i><span>FURIOUS</span></div>' +
      '<div class="hth-sign" hidden></div><div class="hth-bub" hidden></div>' +
      '<div class="hth-card"><h2></h2><p class="hth-say"></p><div class="hth-cars"></div><button class="hth-go" type="button"></button><button class="hth-back" type="button">Back to Ride Up</button></div></div>';
    var q = function (s) { return root.querySelector(s); };
    el = { cv: q("canvas"), km: q(".hth-km b"), pg: q(".hth-prog i"), car: q(".hth-car"), seats: q(".hth-seats"), fu: q(".hth-bar i"), ful: q(".hth-bar span"), sign: q(".hth-sign"), bub: q(".hth-bub"),
      card: q(".hth-card"), h: q(".hth-card h2"), say: q(".hth-say"), cars: q(".hth-cars"), go: q(".hth-go"), back: q(".hth-back"), x: q(".hth-x") };
    cv = el.cv; cx = cv.getContext("2d");
    el.cars.innerHTML = Object.keys(CARS).map(function (k) { return '<button type="button" data-c="' + k + '">' + CARS[k].n + "<small>" + CARS[k].seats + " seats</small></button>"; }).join("");
    el.cars.onclick = function (e) { var b = e.target.closest("button"); if (b) { car = b.dataset.c; markCar(); } };
    el.go.onclick = function () { horn(1); start(); };
    el.back.onclick = el.x.onclick = function () { if (opts.onClose) opts.onClose(); };
    cv.addEventListener("pointerdown", pdown); cv.addEventListener("pointermove", pmove); cv.addEventListener("pointerup", pup); cv.addEventListener("pointercancel", pup);
  }
  function markCar() { [].forEach.call(el.cars.children, function (b) { b.classList.toggle("on", b.dataset.c === car); }); }
  function size() { DPR = Math.min(2, window.devicePixelRatio || 1); W = cv.width = Math.round(root.clientWidth * DPR); H = cv.height = Math.round(root.clientHeight * DPR); }
  function best() { var b = opts.best ? opts.best() : null; return b && b.km ? b : { km: 0, pilots: 0 }; }
  function card(kind) {
    var b = best();
    el.cars.hidden = kind !== "start";
    if (kind === "start") {
      el.h.textContent = "Highway to Heaven";
      el.say.textContent = "Drive your taxi up the real road from the Bir landing to Billing: 15.6 km and 13 hairpins. Swipe left or right to change lanes, swipe up to hop a pothole, and at a hairpin swipe the way the sign points. Pick up the pilots waving on the way." + (b.km ? " Your best: " + b.km.toFixed(1) + " km." : "");
      el.go.textContent = "Drive"; markCar();
    }
    el.card.hidden = false;
  }
  function seatsHud() { var c = CARS[car], h = ""; for (var i = 0; i < c.seats; i++) h += '<i class="' + (i < G.seats ? "on" : "") + '"></i>'; el.seats.innerHTML = h; el.car.textContent = c.n; }
  function say(t, ms) { el.bub.textContent = t; el.bub.hidden = false; bubT = performance.now() + (ms || 1400); }
  var AC = null;
  function horn(n) {   // a two-tone taxi horn made by the phone (no sound file)
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t0 = AC.currentTime;
      for (var k = 0; k < (n || 2); k++) { var t = t0 + k * .24; [392, 494].forEach(function (f) { var o = AC.createOscillator(), g = AC.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .02); g.gain.setValueAtTime(.06, t + .16); g.gain.linearRampToValueAtTime(0, t + .2); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + .22); }); }
    } catch (e) {}
  }
  function start() {
    dress(); dust = [];
    G = { st: "play", pos: 0, speed: 0, max: 5200, lane: 1, x: 0, hop: 0, vy: 0, seats: 1, fur: 0, furT: 0, t: 0, whip: 0, whipDir: 0, shake: 0, turned: {} };
    el.card.hidden = true; seatsHud(); if (opts.onEvent) opts.onEvent("start");
  }
  function end(won, why) {
    var km = won ? TOTAL_M / 1000 : Math.min(TOTAL_M, G.pos / SEG * MPERSEG) / 1000, b = best(), pilots = G.seats - 1;
    if (km > b.km && opts.saveBest) opts.saveBest({ km: Math.round(km * 10) / 10, pilots: pilots });
    if (opts.onEvent) opts.onEvent(won ? "won" : "over");
    if (!won) { G.st = "over"; G.shake = 1; say("Bhaiya!!", 1600); }
    else G.st = "won";
    setTimeout(function () {
      if (won) { var s = Math.round(G.t); el.h.textContent = "Billing! 15.6 km"; el.say.textContent = "Up in " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " with " + pilots + " pilot" + (pilots === 1 ? "" : "s") + " on board. They get out a little greener than they got in."; el.go.textContent = "Drive again"; }
      else { el.h.textContent = why + " at " + km.toFixed(1) + " km"; el.say.textContent = (TOTAL_M / 1000 - km).toFixed(1) + " km short of Billing. Best on this phone: " + Math.max(b.km, km).toFixed(1) + " km. Pilots on board: " + pilots + "."; el.go.textContent = "Try again"; }
      card(won ? "won" : "over");
    }, won ? 300 : 900);
  }

  // ---- input: swipes, and arrow keys on a computer
  var sx = 0, sy = 0, sw = false;
  function pdown(e) { sx = e.clientX; sy = e.clientY; sw = true; }
  function pmove(e) { if (!sw || G.st !== "play") return; var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) { act(dx > 0 ? 1 : -1); sw = false; } else if (dy < -28) { act(0); sw = false; } }
  function pup() { sw = false; }
  function key(e) {
    if (e.key === "Escape") { if (opts.onClose) opts.onClose(); return; }
    if (G.st !== "play") return;
    if (e.key === "ArrowLeft") { e.preventDefault(); act(-1); } if (e.key === "ArrowRight") { e.preventDefault(); act(1); } if (e.key === "ArrowUp" || e.key === " ") { e.preventDefault(); act(0); }
  }
  function act(d) {
    if (d === 0) { if (G.hop <= 0) { G.vy = 1; G.hop = .0001; } return; }
    var ps = Math.floor((G.pos + CAMH * DEPTH) / SEG), le = legEnd(ps);
    if (le && le.i - ps <= 42 && !G.turned[le.i] && d === -le.dir) { G.turned[le.i] = 1; G.whip = 1; G.whipDir = d; G.fur = Math.min(1, G.fur + .12); return; }   // the hairpin turn
    G.lane = Math.max(0, Math.min(2, G.lane + d));
  }

  // ---- one step of the game
  function update(dt) {
    if (G.st !== "play") return; G.t += dt;
    var fur = G.furT > 0; if (fur) { G.furT -= dt; if (G.furT <= 0) G.fur = 0; }
    var target = G.max * (fur ? 1.45 : 1) * (1 + G.t / 400); G.speed += (target - G.speed) * Math.min(1, dt * 1.2); G.pos += G.speed * dt;
    G.x += (LANES[G.lane] - G.x) * Math.min(1, dt * 14 * CARS[car].turn);
    if (G.hop > 0) { G.hop += G.vy * dt * 2.6; G.vy -= dt * 4.2; if (G.hop <= 0) { G.hop = 0; G.vy = 0; } }
    if (G.whip > 0) G.whip = Math.max(0, G.whip - dt * 3.2);
    var pz = G.pos + CAMH * DEPTH, ps = Math.floor(pz / SEG), le = legEnd(ps - 1);
    if (le && ps >= le.i && !G.turned[le.i]) { if (fur) { G.turned[le.i] = 1; G.whip = 1; G.whipDir = -le.dir; say("Bhaiya, dheere!"); } else return end(false, "Missed the hairpin"); }
    onc.forEach(function (o) { o.z -= o.sp * dt; });
    for (var k = ps - 1; k <= ps; k++) {
      var s = segs[k]; if (!s || !s.hit || s.hit.done) continue;
      var h = s.hit, lanes = h.two ? [h.lane, h.lane + 1] : [h.lane], near = lanes.some(function (l) { return Math.abs(LANES[l] - G.x) < .36; });
      if (h.k === "pilot") { if (near) { h.done = 1; if (G.seats < CARS[car].seats) { G.seats++; seatsHud(); G.fur = Math.min(1, G.fur + .25); say(G.seats === CARS[car].seats ? "Full taxi!" : "Pilot on board"); } else say("No room, sorry", 900); } continue; }
      if (near && !(h.k === "hole" && G.hop > .25)) { h.done = 1; if (fur) continue; return end(false, h.k === "cow" || h.k === "cowlie" ? "A cow won" : h.k === "goats" ? "Goats on the road" : h.k === "hole" ? "Pothole" : "Rockfall"); }
      if (!near && k === ps && !h.nm) { h.nm = 1; G.fur = Math.min(1, G.fur + .08); }
    }
    for (var n = 0; n < onc.length; n++) {
      var o = onc[n]; if (o.done) continue; var oz = o.z - pz;
      if (oz < SEG * 1.2 && oz > -SEG * .5) { if (Math.abs(LANES[o.lane] - G.x) < .4) { if (fur) { o.done = 1; continue; } return end(false, "Met a taxi coming down"); } else if (!o.nm) { o.nm = 1; G.fur = Math.min(1, G.fur + .1); horn(1); } }
    }
    if (G.fur >= 1 && G.furT <= 0) { G.furT = 4.5; say("Bhaiya, dheere!", 1800); horn(3); }
    if (ps >= N - 60) return end(true);
    el.km.textContent = (Math.max(0, TOTAL_M - ps * MPERSEG) / 1000).toFixed(1) + " km"; el.pg.style.width = (100 * ps / (N - 60)) + "%";
    el.fu.style.width = (fur ? 100 * G.furT / 4.5 : 100 * G.fur) + "%"; el.ful.textContent = fur ? "FURIOUS!" : "FURIOUS";
    var sign = le && le.i - ps <= 60 && !G.turned[le.i]; el.sign.hidden = !sign; if (sign) el.sign.textContent = le.dir > 0 ? "⟲  HAIRPIN  ◀◀" : "▶▶  HAIRPIN  ⟳";
  }

  // ---- drawing (a pseudo-3D road: segments projected near to far, painted far to near)
  function proj(p, camX, camY, camZ) { p.s = DEPTH / (p.z - camZ); p.X = W / 2 + p.s * (p.x - camX) * W / 2; p.Y = H / 2 - p.s * (p.y - camY) * H / 2; p.w = p.s * ROADW * W / 2; }
  function poly(c, pts) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) cx.lineTo(pts[i], pts[i + 1]); cx.closePath(); cx.fill(); }
  function bg() {
    cx.fillStyle = "#c9dceb"; cx.fillRect(0, 0, W, H);
    var v = IMG.valley; if (!ok("valley")) return;
    var dh = H * .68, dw = dh * v.naturalWidth / v.naturalHeight, ox = -(((skyOff * .6) % (dw * 2) + dw * 2) % (dw * 2));
    for (var k = 0; k < 3; k++) { var x = ox + k * dw; cx.save(); if (k % 2) { cx.translate(x + dw, 0); cx.scale(-1, 1); cx.drawImage(v, 0, 0, dw, dh); } else cx.drawImage(v, x, 0, dw, dh); cx.restore(); }   // a mirrored copy so it loops
    cx.fillStyle = "#7f9d5e"; cx.fillRect(0, dh - 2, W, H);
    var t = performance.now() / 1000;
    SKY.forEach(function (o) {   // moves on its own (the wind) and a little with the road's bends (parallax)
      if (!ok(o.k)) return; var im = IMG[o.k], h = o.h * H, w = h * im.naturalWidth / im.naturalHeight, span = W + w * 2;
      var x = (((o.x * W + t * o.v * DPR + skyOff * (o.bob ? .35 : .2)) % span) + span) % span - w, y = o.y * H + (o.bob ? Math.sin(t / (2.4 + o.bob)) * h * .25 : 0);
      cx.globalAlpha = o.a || 1; cx.drawImage(im, x, y, w, h); cx.globalAlpha = 1;
    });
  }
  function sprite(k, X, Y, s, o) {
    var u = s * W / 2, im, h, w;
    if (k === "pilot") { if (!ok(o.p)) return; im = IMG[o.p]; var fw = im.naturalWidth / 3; h = SIZE[o.p] * u; w = h * fw / im.naturalHeight; var f = [0, 1, 2, 1][(Math.floor(performance.now() / 180) + o.ph) % 4]; if (h > 1.5) cx.drawImage(im, f * fw, 0, fw, im.naturalHeight, X - w / 2, Y - h, w, h); return; }
    var pk = k === "onc" ? o.f : k; if (!ok(pk) || !SIZE[pk]) return;
    im = IMG[pk]; h = SIZE[pk] * u; w = h * im.naturalWidth / im.naturalHeight; if (h < 1.5) return;
    if (o && o.low) Y += h * .55;
    cx.save(); if (o && o.flip) { cx.translate(X, 0); cx.scale(-1, 1); X = 0; }
    cx.drawImage(im, X - w / 2, Y - h, w, h);
    if (pk === "mile" && o && o.t && h > 14) { cx.fillStyle = "#2a2a2a"; cx.textAlign = "center"; cx.font = "800 " + (w * .17) + "px sans-serif"; cx.fillText("BILLING", X, Y - h * .5); cx.font = "900 " + (w * .3) + "px sans-serif"; cx.fillText(o.t, X, Y - h * .22); }
    cx.restore();
    if (k === "goats") sprite("shepherd", X + w * .62, Y, s, {});
  }
  function taxi(X, Y) {
    var key = "car" + car; if (!ok(key)) return;
    var pic = IMG[key], c = CARS[car], fw = pic.naturalWidth / 3, w = W * .40 * c.w / .62, h = w * pic.naturalHeight / fw, y = Y - (G.hop || 0) * h * .6;
    var st = (LANES[G.lane] - G.x) * 3 + (G.curveNow || 0) * .35, fr = st < -.25 ? 0 : st > .25 ? 2 : 1;   // drawn frame: steering left, straight, right
    var ft = FEET[key] && FEET[key][fr] || [.08, .92], sl = X - w / 2 + ft[0] * w, sr = X - w / 2 + ft[1] * w;   // the shadow sits under the wheels of this frame
    cx.fillStyle = "rgba(0,0,0," + (G.hop > .05 ? .18 : .3) + ")"; cx.beginPath(); cx.ellipse((sl + sr) / 2, Y, (sr - sl) / 2 * 1.04, h * .05, 0, 0, 7); cx.fill();
    cx.drawImage(pic, fr * fw, 0, fw, pic.naturalHeight, X - w / 2, y - h, w, h);
    if (G.st === "play" && Math.random() < .5 + (G.furT > 0 ? .5 : 0)) [sl, sr].forEach(function (wx, j) { var sd = j ? 1 : -1; dust.push({ x: wx - sd * w * .06 + (Math.random() - .5) * w * .1, y: Y - h * .03, r: w * .025, a: .2, vx: sd * w * .006 + (Math.random() - .5) * w * .01, vy: h * (.002 + Math.random() * .004) }); });
    dust.forEach(function (d) { d.x += d.vx; d.y += d.vy; d.r *= 1.05; d.a *= .9; cx.fillStyle = "rgba(205,190,165," + d.a + ")"; cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 7); cx.fill(); });
    dust = dust.filter(function (d) { return d.a > .02; }).slice(-60);
  }
  function render() {
    var camZ = G.pos || 0, base = Math.floor(camZ / SEG), pct = (camZ % SEG) / SEG, bs = segs[Math.min(N - 1, base)];
    G.curveNow = bs.curve; var camY = bs.y1 + (bs.y2 - bs.y1) * pct + CAMH, playerX = (G.x || 0) * ROADW;
    skyOff -= (bs.curve * (G.speed || 0) / SEG) * .02 * W / 500;
    bg();
    var x = 0, dx = -(bs.curve * pct), maxy = H, vis = [], le = legEnd(base), stop = le && !(G.turned && G.turned[le.i] && base > le.i) ? le.i : N - 1;
    for (var n = 0; n < DRAW; n++) {
      var i = base + n; if (i >= N || i > stop) break; var s = segs[i];
      s.p1 = { x: x, y: s.y1, z: i * SEG }; s.p2 = { x: x + dx, y: s.y2, z: (i + 1) * SEG }; proj(s.p1, playerX, camY, camZ); proj(s.p2, playerX, camY, camZ); x += dx; dx += s.curve;
      if (s.p1.z - camZ <= DEPTH * 10 || s.p2.Y >= maxy) continue; maxy = s.p2.Y; vis.push(s);
    }
    var T = IMG.wall, tex = ok("wall");
    for (var k = vis.length - 1; k >= 0; k--) {
      var sg = vis[k], a = sg.p1, b = sg.p2, hill = sg.side;
      poly(sg.band ? "#5f7a45" : "#58733f", hill > 0 ? [a.X + a.w, a.Y, b.X + b.w, b.Y, W * 3, b.Y, W * 3, a.Y] : [a.X - a.w, a.Y, b.X - b.w, b.Y, -W * 2, b.Y, -W * 2, a.Y]);
      var wa = hill > 0 ? a.X + a.w * 1.15 : a.X - a.w * 1.15, wb = hill > 0 ? b.X + b.w * 1.15 : b.X - b.w * 1.15;
      var ta = [wa + hill * a.s * ROADW * LEAN * W / 2, a.Y - a.s * WALLH * H / 2], tb = [wb + hill * b.s * ROADW * LEAN * W / 2, b.Y - b.s * WALLH * H / 2];
      if (tex) {   // the painted hillside, wrapped onto the slope in a few rows
        var per = 12, cw = T.naturalWidth / per, u0 = (sg.i % per) * cw, R = sg.i - base < 45 ? 5 : 2; cx.save();
        for (var r = 0; r < R; r++) { var f0 = r / R, o = [ta[0] + (wa - ta[0]) * f0, ta[1] + (a.Y - ta[1]) * f0], ob = [tb[0] + (wb - tb[0]) * f0, tb[1] + (b.Y - tb[1]) * f0], d = [(wa - ta[0]) / R, (a.Y - ta[1]) / R];
          if (o[1] + d[1] < 0) continue; cx.setTransform(ob[0] - o[0], ob[1] - o[1], d[0], d[1], o[0], o[1]); cx.drawImage(T, u0, 0, cw, T.naturalHeight, 0, 0, 1.06, 1.01); }
        cx.restore();
      } else poly("#857766", [wa, a.Y, wb, b.Y, tb[0], tb[1], ta[0], ta[1]]);
      poly("#8a8478", hill > 0 ? [a.X - a.w, a.Y, b.X - b.w, b.Y, b.X - b.w * 1.12, b.Y, a.X - a.w * 1.12, a.Y] : [a.X + a.w, a.Y, b.X + b.w, b.Y, b.X + b.w * 1.12, b.Y, a.X + a.w * 1.12, a.Y]);
      poly(sg.band ? "#74706a" : "#6e6a64", [a.X - a.w, a.Y, b.X - b.w, b.Y, b.X + b.w, b.Y, a.X + a.w, a.Y]);
      if (sg.i % 5 === 2 || sg.i % 13 === 7) { var t = ((sg.i * 7919) % 97) / 97; cx.fillStyle = sg.i % 13 === 7 ? "rgba(60,55,50,.13)" : "rgba(150,140,125,.14)"; cx.beginPath(); cx.ellipse((a.X + b.X) / 2 + a.w * (-.55 + t * 1.1), (a.Y + b.Y) / 2, a.w * (.04 + t * .06), Math.max(1, (a.Y - b.Y) * .7), 0, 0, 7); cx.fill(); }
      if (sg.band) { var lw = a.w * .018, lw2 = b.w * .018; [-.31, .31].forEach(function (l) { poly("rgba(232,226,210,.55)", [a.X + a.w * l - lw, a.Y, b.X + b.w * l - lw2, b.Y, b.X + b.w * l + lw2, b.Y, a.X + a.w * l + lw, a.Y]); }); }
      if (sg.end && ok("chev")) { var ci = IMG.chev, ch = SIZE.chev * a.s * W / 2 * 2.6, cw2 = ch * ci.naturalWidth / ci.naturalHeight; [-.7, 0, .7].forEach(function (l) { cx.save(); cx.translate(a.X + a.w * l, 0); if (sg.end > 0) cx.scale(-1, 1); cx.drawImage(ci, -cw2 / 2, a.Y - ch, cw2, ch); cx.restore(); }); }
      sg.sprites.forEach(function (sp) { var up = Math.abs(sp.x) > 1.15 && Math.sign(sp.x) === hill ? (Math.abs(sp.x) - 1.15) * WALLH / LEAN * a.s * H / 2 : 0; sprite(sp.k, a.X + a.w * sp.x, a.Y - up, a.s, sp); });
      if (sg.hit && !sg.hit.done) sprite(sg.hit.k, a.X + a.w * (sg.hit.two ? (LANES[sg.hit.lane] + LANES[sg.hit.lane + 1]) / 2 : LANES[sg.hit.lane]), a.Y, a.s, sg.hit);
      for (var m = 0; m < onc.length; m++) { var oc = onc[m]; if (!oc.done && Math.floor(oc.z / SEG) === sg.i) sprite("onc", a.X + a.w * LANES[oc.lane], a.Y, a.s, oc); }
    }
    if (G.st !== "menu") taxi(W / 2, H * .9);
    if (G.whip > 0) { cx.fillStyle = "rgba(255,255,255," + G.whip * .55 + ")"; cx.fillRect(0, 0, W, H); cx.strokeStyle = "rgba(255,255,255," + G.whip + ")"; cx.lineWidth = 3 * DPR; for (var q = 0; q < 14; q++) { var yy = H * q / 14; cx.beginPath(); cx.moveTo(G.whipDir > 0 ? 0 : W, yy); cx.lineTo(G.whipDir > 0 ? W * G.whip : W * (1 - G.whip), yy); cx.stroke(); } }
  }
  function loop(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt);
    if (G.shake > 0) { G.shake = Math.max(0, G.shake - dt * 2); cx.save(); cx.translate((Math.random() - .5) * 20 * G.shake, (Math.random() - .5) * 20 * G.shake); }
    render(); if (G.shake > 0) cx.restore();
    if (!el.bub.hidden && now > bubT) el.bub.hidden = true;
    raf = requestAnimationFrame(loop);
  }

  window.HTH = {
    // open(container, {car, onClose, onEvent, best, saveBest}); the app owns the overlay and the Back button
    open: function (container, o) {
      opts = o || {}; root = container; car = CARS[opts.car] ? opts.car : "ALTO";
      build(); load(); mk(); size(); dress();
      G = { st: "menu", pos: 400 * SEG, speed: 0, x: 0, lane: 1, turned: {} }; seatsHud(); card("start");
      window.addEventListener("resize", size); window.addEventListener("keydown", key);
      cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
    },
    close: function () {
      cancelAnimationFrame(raf); window.removeEventListener("resize", size); window.removeEventListener("keydown", key);
      G = { st: "menu" }; if (root) root.innerHTML = "";
    },
    _state: function () { return { G: G, segs: segs, legEnds: legEnds, onc: onc, N: N, SEG: SEG, CAMH: CAMH, DEPTH: DEPTH, MPERSEG: MPERSEG, LANES: LANES, act: act, update: update, start: start, setCar: function (c) { car = c; } }; }   // for the robot tests
  };
})();
