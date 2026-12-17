/* UniLingo Wave 2 — Mobile & Desktop Distribution (Inline Offline QR SVG Generator + Install Modal + 1,006 Audio Offline Cacher) */
(function () {
  'use strict';

  const CACHE_NAME = 'unilingo-v10';
  const SYNC_URL_KEY = 'unilingo-sync-url-v1';

  // Fallback list (live count is computed dynamically from window.UniLingo.BY -> 1,006 MP3s)
  const AUDIO_FILES = [
    "c01.mp3","c01_ice.mp3","c01_ice_s.mp3","c01_s.mp3","c02.mp3","c02_ice.mp3","c02_ice_s.mp3","c02_s.mp3","c03.mp3","c03_ice.mp3",
    "c03_ice_s.mp3","c03_s.mp3","c04.mp3","c04_ice.mp3","c04_ice_s.mp3","c04_s.mp3","c05.mp3","c05_ice.mp3","c05_ice_s.mp3","c05_s.mp3",
    "c06.mp3","c06_ice.mp3","c06_ice_s.mp3","c06_s.mp3","c07.mp3","c07_ice.mp3","c07_ice_s.mp3","c07_s.mp3","c08.mp3","c08_ice.mp3",
    "c08_ice_s.mp3","c08_s.mp3","c09.mp3","c09_ice.mp3","c09_ice_s.mp3","c09_s.mp3","c10.mp3","c10_ice.mp3","c10_ice_s.mp3","c10_s.mp3",
    "c11.mp3","c11_ice.mp3","c11_ice_s.mp3","c11_s.mp3","c12.mp3","c12_ice.mp3","c12_ice_s.mp3","c12_s.mp3","d1.mp3","d1_s.mp3",
    "d2.mp3","d2_s.mp3","d3.mp3","d3_s.mp3","d4.mp3","d4_s.mp3","d5.mp3","d5_s.mp3","d6.mp3","d6_s.mp3",
    "d7.mp3","d7_s.mp3","d8.mp3","d8_s.mp3","d9.mp3","d9_s.mp3","g01.mp3","g01_s.mp3","g02.mp3","g02_s.mp3",
    "g03.mp3","g03_s.mp3","g04.mp3","g04_s.mp3","g05.mp3","g05_s.mp3","g06.mp3","g06_s.mp3","g07.mp3","g07_s.mp3",
    "g08.mp3","g08_s.mp3","g09.mp3","g09_s.mp3","g10.mp3","g10_s.mp3","g11.mp3","g11_s.mp3","g12.mp3","g12_s.mp3",
    "g13.mp3","g13_s.mp3","g14.mp3","g14_s.mp3","g15.mp3","g15_s.mp3","g16.mp3","g16_s.mp3","g17.mp3","g17_s.mp3",
    "g18.mp3","g18_s.mp3","g19.mp3","g19_s.mp3","g20.mp3","g20_s.mp3","g21.mp3","g21_s.mp3","g22.mp3","g22_s.mp3",
    "g23.mp3","g23_s.mp3","g24.mp3","g24_s.mp3","h01.mp3","h01_ice.mp3","h01_ice_s.mp3","h01_s.mp3","h02.mp3","h02_ice.mp3",
    "h02_ice_s.mp3","h02_s.mp3","h03.mp3","h03_ice.mp3","h03_ice_s.mp3","h03_s.mp3","h04.mp3","h04_ice.mp3","h04_ice_s.mp3","h04_s.mp3",
    "h05.mp3","h05_ice.mp3","h05_ice_s.mp3","h05_s.mp3","h06.mp3","h06_ice.mp3","h06_ice_s.mp3","h06_s.mp3","h07.mp3","h07_ice.mp3",
    "h07_ice_s.mp3","h07_s.mp3","h08.mp3","h08_ice.mp3","h08_ice_s.mp3","h08_s.mp3","h09.mp3","h09_ice.mp3","h09_ice_s.mp3","h09_s.mp3",
    "h10.mp3","h10_ice.mp3","h10_ice_s.mp3","h10_s.mp3","h11.mp3","h11_ice.mp3","h11_ice_s.mp3","h11_s.mp3","h12.mp3","h12_ice.mp3",
    "h12_ice_s.mp3","h12_s.mp3","k01.mp3","k01_s.mp3","k02.mp3","k02_s.mp3","k03.mp3","k03_s.mp3","k04.mp3","k04_s.mp3",
    "k05.mp3","k05_s.mp3","k06.mp3","k06_s.mp3","k07.mp3","k07_s.mp3","k08.mp3","k08_s.mp3","k09.mp3","k09_s.mp3",
    "l02_1.mp3","l02_1_s.mp3","l02_2.mp3","l02_2_s.mp3","l02_3.mp3","l02_3_s.mp3","l02_4.mp3","l02_4_s.mp3","l02_5.mp3","l02_5_s.mp3",
    "l02_6.mp3","l02_6_s.mp3","l03_1.mp3","l03_1_s.mp3","l03_2.mp3","l03_2_s.mp3","l03_3.mp3","l03_3_s.mp3","l03_4.mp3","l03_4_s.mp3",
    "l03_5.mp3","l03_5_s.mp3","l03_6.mp3","l03_6_s.mp3","l04_1.mp3","l04_1_s.mp3","l04_2.mp3","l04_2_s.mp3","l04_3.mp3","l04_3_s.mp3",
    "l04_4.mp3","l04_4_s.mp3","l04_5.mp3","l04_5_s.mp3","l04_6.mp3","l04_6_s.mp3","l05_1.mp3","l05_1_s.mp3","l05_2.mp3","l05_2_s.mp3",
    "l05_3.mp3","l05_3_s.mp3","l05_4.mp3","l05_4_s.mp3","l05_5.mp3","l05_5_s.mp3","l05_6.mp3","l05_6_s.mp3","l06_1.mp3","l06_1_s.mp3",
    "l06_2.mp3","l06_2_s.mp3","l06_3.mp3","l06_3_s.mp3","l06_4.mp3","l06_4_s.mp3","l06_5.mp3","l06_5_s.mp3","l06_6.mp3","l06_6_s.mp3",
    "l07_1.mp3","l07_1_s.mp3","l07_2.mp3","l07_2_s.mp3","l07_3.mp3","l07_3_s.mp3","l07_4.mp3","l07_4_s.mp3","l07_5.mp3","l07_5_s.mp3",
    "l07_6.mp3","l07_6_s.mp3","l08_1.mp3","l08_1_s.mp3","l08_2.mp3","l08_2_s.mp3","l08_3.mp3","l08_3_s.mp3","l08_4.mp3","l08_4_s.mp3",
    "l08_5.mp3","l08_5_s.mp3","l08_6.mp3","l08_6_s.mp3","l09_1.mp3","l09_1_s.mp3","l09_2.mp3","l09_2_s.mp3","l09_3.mp3","l09_3_s.mp3",
    "l09_4.mp3","l09_4_s.mp3","l09_5.mp3","l09_5_s.mp3","l09_6.mp3","l09_6_s.mp3","l1.mp3","l10_1.mp3","l10_1_s.mp3","l10_2.mp3",
    "l10_2_s.mp3","l10_3.mp3","l10_3_s.mp3","l10_4.mp3","l10_4_s.mp3","l10_5.mp3","l10_5_s.mp3","l10_6.mp3","l10_6_s.mp3","l11_1.mp3",
    "l11_1_s.mp3","l11_2.mp3","l11_2_s.mp3","l11_3.mp3","l11_3_s.mp3","l11_4.mp3","l11_4_s.mp3","l11_5.mp3","l11_5_s.mp3","l11_6.mp3",
    "l11_6_s.mp3","l12_1.mp3","l12_1_s.mp3","l12_2.mp3","l12_2_s.mp3","l12_3.mp3","l12_3_s.mp3","l12_4.mp3","l12_4_s.mp3","l12_5.mp3",
    "l12_5_s.mp3","l12_6.mp3","l12_6_s.mp3","l13_1.mp3","l13_1_s.mp3","l13_2.mp3","l13_2_s.mp3","l13_3.mp3","l13_3_s.mp3","l13_4.mp3",
    "l13_4_s.mp3","l13_5.mp3","l13_5_s.mp3","l13_6.mp3","l13_6_s.mp3","l14_1.mp3","l14_1_s.mp3","l14_2.mp3","l14_2_s.mp3","l14_3.mp3",
    "l14_3_s.mp3","l14_4.mp3","l14_4_s.mp3","l14_5.mp3","l14_5_s.mp3","l14_6.mp3","l14_6_s.mp3","l15_1.mp3","l15_1_s.mp3","l15_2.mp3",
    "l15_2_s.mp3","l15_3.mp3","l15_3_s.mp3","l15_4.mp3","l15_4_s.mp3","l15_5.mp3","l15_5_s.mp3","l15_6.mp3","l15_6_s.mp3","l16_1.mp3",
    "l16_1_s.mp3","l16_2.mp3","l16_2_s.mp3","l16_3.mp3","l16_3_s.mp3","l16_4.mp3","l16_4_s.mp3","l16_5.mp3","l16_5_s.mp3","l16_6.mp3",
    "l16_6_s.mp3","l17_1.mp3","l17_1_s.mp3","l17_2.mp3","l17_2_s.mp3","l17_3.mp3","l17_3_s.mp3","l17_4.mp3","l17_4_s.mp3","l17_5.mp3",
    "l17_5_s.mp3","l17_6.mp3","l17_6_s.mp3","l18_1.mp3","l18_1_s.mp3","l18_2.mp3","l18_2_s.mp3","l18_3.mp3","l18_3_s.mp3","l18_4.mp3",
    "l18_4_s.mp3","l18_5.mp3","l18_5_s.mp3","l18_6.mp3","l18_6_s.mp3","l19_1.mp3","l19_1_s.mp3","l19_2.mp3","l19_2_s.mp3","l19_3.mp3",
    "l19_3_s.mp3","l19_4.mp3","l19_4_s.mp3","l19_5.mp3","l19_5_s.mp3","l19_6.mp3","l19_6_s.mp3","l1_s.mp3","l2.mp3","l20_1.mp3",
    "l20_1_s.mp3","l20_2.mp3","l20_2_s.mp3","l20_3.mp3","l20_3_s.mp3","l20_4.mp3","l20_4_s.mp3","l20_5.mp3","l20_5_s.mp3","l20_6.mp3",
    "l20_6_s.mp3","l21_1.mp3","l21_1_s.mp3","l21_2.mp3","l21_2_s.mp3","l21_3.mp3","l21_3_s.mp3","l21_4.mp3","l21_4_s.mp3","l21_5.mp3",
    "l21_5_s.mp3","l21_6.mp3","l21_6_s.mp3","l22_1.mp3","l22_1_s.mp3","l22_2.mp3","l22_2_s.mp3","l22_3.mp3","l22_3_s.mp3","l22_4.mp3",
    "l22_4_s.mp3","l22_5.mp3","l22_5_s.mp3","l22_6.mp3","l22_6_s.mp3","l23_1.mp3","l23_1_s.mp3","l23_2.mp3","l23_2_s.mp3","l23_3.mp3",
    "l23_3_s.mp3","l23_4.mp3","l23_4_s.mp3","l23_5.mp3","l23_5_s.mp3","l23_6.mp3","l23_6_s.mp3","l24_1.mp3","l24_1_s.mp3","l24_2.mp3",
    "l24_2_s.mp3","l24_3.mp3","l24_3_s.mp3","l24_4.mp3","l24_4_s.mp3","l24_5.mp3","l24_5_s.mp3","l24_6.mp3","l24_6_s.mp3","l25_1.mp3",
    "l25_1_s.mp3","l25_2.mp3","l25_2_s.mp3","l25_3.mp3","l25_3_s.mp3","l25_4.mp3","l25_4_s.mp3","l25_5.mp3","l25_5_s.mp3","l25_6.mp3",
    "l25_6_s.mp3","l26_1.mp3","l26_1_s.mp3","l26_2.mp3","l26_2_s.mp3","l26_3.mp3","l26_3_s.mp3","l26_4.mp3","l26_4_s.mp3","l26_5.mp3",
    "l26_5_s.mp3","l26_6.mp3","l26_6_s.mp3","l27_1.mp3","l27_1_s.mp3","l27_2.mp3","l27_2_s.mp3","l27_3.mp3","l27_3_s.mp3","l27_4.mp3",
    "l27_4_s.mp3","l27_5.mp3","l27_5_s.mp3","l27_6.mp3","l27_6_s.mp3","l28_1.mp3","l28_1_s.mp3","l28_2.mp3","l28_2_s.mp3","l28_3.mp3",
    "l28_3_s.mp3","l28_4.mp3","l28_4_s.mp3","l28_5.mp3","l28_5_s.mp3","l28_6.mp3","l28_6_s.mp3","l29_1.mp3","l29_1_s.mp3","l29_2.mp3",
    "l29_2_s.mp3","l29_3.mp3","l29_3_s.mp3","l29_4.mp3","l29_4_s.mp3","l29_5.mp3","l29_5_s.mp3","l29_6.mp3","l29_6_s.mp3","l2_s.mp3",
    "l3.mp3","l30_1.mp3","l30_1_s.mp3","l30_2.mp3","l30_2_s.mp3","l30_3.mp3","l30_3_s.mp3","l30_4.mp3","l30_4_s.mp3","l30_5.mp3",
    "l30_5_s.mp3","l30_6.mp3","l30_6_s.mp3","l3_s.mp3","l4.mp3","l4_s.mp3","l5.mp3","l5_s.mp3","l6.mp3","l6_s.mp3",
    "l7.mp3","l7_s.mp3","lg01.mp3","lg01_s.mp3","lg02.mp3","lg02_s.mp3","lg03.mp3","lg03_s.mp3","lg04.mp3","lg04_s.mp3",
    "lg05.mp3","lg05_s.mp3","lg06.mp3","lg06_s.mp3","lg07.mp3","lg07_s.mp3","lg08.mp3","lg08_s.mp3","m1.mp3","m1_s.mp3",
    "m6.mp3","m6_s.mp3","mp01.mp3","mp01_s.mp3","mp02.mp3","mp02_s.mp3","mp03.mp3","mp03_s.mp3","mp04.mp3","mp04_s.mp3",
    "mp05.mp3","mp05_s.mp3","mp06.mp3","mp06_s.mp3","op01.mp3","op01_s.mp3","op02.mp3","op02_s.mp3","op03.mp3","op03_s.mp3",
    "op04.mp3","op04_s.mp3","p01.mp3","p01_cr.mp3","p01_cr_s.mp3","p01_s.mp3","p02.mp3","p02_cr.mp3","p02_cr_s.mp3","p02_s.mp3",
    "p03.mp3","p03_cr.mp3","p03_cr_s.mp3","p03_s.mp3","p04.mp3","p04_cr.mp3","p04_cr_s.mp3","p04_s.mp3","p05.mp3","p05_cr.mp3",
    "p05_cr_s.mp3","p05_s.mp3","p06.mp3","p06_cr.mp3","p06_cr_s.mp3","p06_s.mp3","p07.mp3","p07_cr.mp3","p07_cr_s.mp3","p07_s.mp3",
    "p08.mp3","p08_cr.mp3","p08_cr_s.mp3","p08_s.mp3","p09.mp3","p09_cr.mp3","p09_cr_s.mp3","p09_s.mp3","p10.mp3","p10_cr.mp3",
    "p10_cr_s.mp3","p10_s.mp3","p11.mp3","p11_cr.mp3","p11_cr_s.mp3","p11_s.mp3","p12.mp3","p12_cr.mp3","p12_cr_s.mp3","p12_s.mp3",
    "p13.mp3","p13_cr.mp3","p13_cr_s.mp3","p13_s.mp3","p14.mp3","p14_cr.mp3","p14_cr_s.mp3","p14_s.mp3","r01.mp3","r01_s.mp3",
    "r02.mp3","r02_s.mp3","r03.mp3","r03_s.mp3","r04.mp3","r04_s.mp3","r05.mp3","r05_s.mp3","s01.mp3","s01_s.mp3",
    "s02.mp3","s02_s.mp3","s03.mp3","s03_s.mp3","s04.mp3","s04_s.mp3","s05.mp3","s05_s.mp3","s06.mp3","s06_s.mp3",
    "s07.mp3","s07_s.mp3","s08.mp3","s08_s.mp3","s09.mp3","s09_s.mp3","s1.mp3","s10.mp3","s10_s.mp3","s11.mp3",
    "s11_s.mp3","s12.mp3","s12_s.mp3","s13.mp3","s13_s.mp3","s14.mp3","s14_s.mp3","s15.mp3","s15_s.mp3","s1_s.mp3",
    "sh01.mp3","sh01_s.mp3","sh02.mp3","sh02_s.mp3","sh03.mp3","sh03_s.mp3","v001.mp3","v001_s.mp3","v002.mp3","v002_s.mp3",
    "v003.mp3","v003_s.mp3","v004.mp3","v004_s.mp3","v005.mp3","v005_s.mp3","v006.mp3","v006_s.mp3","v007.mp3","v007_s.mp3",
    "v008.mp3","v008_s.mp3","v009.mp3","v009_s.mp3","v010.mp3","v010_s.mp3","v011.mp3","v011_s.mp3","v012.mp3","v012_s.mp3",
    "v013.mp3","v013_s.mp3","v014.mp3","v014_s.mp3","v015.mp3","v015_s.mp3","v016.mp3","v016_s.mp3","v017.mp3","v017_s.mp3",
    "v018.mp3","v018_s.mp3","v019.mp3","v019_s.mp3","v020.mp3","v020_s.mp3","v021.mp3","v021_s.mp3","v022.mp3","v022_s.mp3",
    "v023.mp3","v023_s.mp3","v024.mp3","v024_s.mp3","v025.mp3","v025_s.mp3","v026.mp3","v026_s.mp3","v027.mp3","v027_s.mp3",
    "v028.mp3","v028_s.mp3","v029.mp3","v029_s.mp3","v030.mp3","v030_s.mp3","v031.mp3","v031_s.mp3","v032.mp3","v032_s.mp3",
    "v033.mp3","v033_s.mp3","v034.mp3","v034_s.mp3","v035.mp3","v035_s.mp3","v036.mp3","v036_s.mp3","v037.mp3","v037_s.mp3",
    "v038.mp3","v038_s.mp3","v039.mp3","v039_s.mp3","v040.mp3","v040_s.mp3","v041.mp3","v041_s.mp3","v042.mp3","v042_s.mp3",
    "v043.mp3","v043_s.mp3","v044.mp3","v044_s.mp3","v045.mp3","v045_s.mp3","v046.mp3","v046_s.mp3","v047.mp3","v047_s.mp3",
    "v048.mp3","v048_s.mp3","v049.mp3","v049_s.mp3","v050.mp3","v050_s.mp3","v051.mp3","v051_s.mp3","v052.mp3","v052_s.mp3",
    "v053.mp3","v053_s.mp3","v054.mp3","v054_s.mp3","v055.mp3","v055_s.mp3","v056.mp3","v056_s.mp3","v057.mp3","v057_s.mp3",
    "v058.mp3","v058_s.mp3","v059.mp3","v059_s.mp3","v060.mp3","v060_s.mp3","v061.mp3","v061_s.mp3","v062.mp3","v062_s.mp3",
    "v063.mp3","v063_s.mp3","v064.mp3","v064_s.mp3","v065.mp3","v065_s.mp3","v066.mp3","v066_s.mp3","v067.mp3","v067_s.mp3",
    "v068.mp3","v068_s.mp3","v069.mp3","v069_s.mp3","v070.mp3","v070_s.mp3","v071.mp3","v071_s.mp3","v072.mp3","v072_s.mp3",
    "v073.mp3","v073_s.mp3","v074.mp3","v074_s.mp3","v075.mp3","v075_s.mp3","v076.mp3","v076_s.mp3","v077.mp3","v077_s.mp3",
    "v078.mp3","v078_s.mp3","v079.mp3","v079_s.mp3","v080.mp3","v080_s.mp3","v081.mp3","v081_s.mp3","v082.mp3","v082_s.mp3",
    "v083.mp3","v083_s.mp3","v084.mp3","v084_s.mp3","v085.mp3","v085_s.mp3","v086.mp3","v086_s.mp3","v087.mp3","v087_s.mp3",
    "v088.mp3","v088_s.mp3","v089.mp3","v089_s.mp3","v090.mp3","v090_s.mp3","v091.mp3","v091_s.mp3","v092.mp3","v092_s.mp3",
    "v093.mp3","v093_s.mp3","v094.mp3","v094_s.mp3","v095.mp3","v095_s.mp3","v096.mp3","v096_s.mp3","v097.mp3","v097_s.mp3",
    "v098.mp3","v098_s.mp3","v099.mp3","v099_s.mp3","v100.mp3","v100_s.mp3","v101.mp3","v101_s.mp3","v102.mp3","v102_s.mp3",
    "v103.mp3","v103_s.mp3","v104.mp3","v104_s.mp3","v105.mp3","v105_s.mp3","v106.mp3","v106_s.mp3","v107.mp3","v107_s.mp3",
    "v108.mp3","v108_s.mp3","v109.mp3","v109_s.mp3","v110.mp3","v110_s.mp3","v111.mp3","v111_s.mp3","v112.mp3","v112_s.mp3",
    "v113.mp3","v113_s.mp3","v114.mp3","v114_s.mp3","v115.mp3","v115_s.mp3","v116.mp3","v116_s.mp3","v117.mp3","v117_s.mp3",
    "v118.mp3","v118_s.mp3","v119.mp3","v119_s.mp3","v120.mp3","v120_s.mp3","v121.mp3","v121_s.mp3","v122.mp3","v122_s.mp3",
    "v123.mp3","v123_s.mp3","v124.mp3","v124_s.mp3","v125.mp3","v125_s.mp3","v126.mp3","v126_s.mp3","v127.mp3","v127_s.mp3",
    "v128.mp3","v128_s.mp3","v129.mp3","v129_s.mp3","v130.mp3","v130_s.mp3","v131.mp3","v131_s.mp3","v132.mp3","v132_s.mp3",
    "v133.mp3","v133_s.mp3","v134.mp3","v134_s.mp3","v135.mp3","v135_s.mp3","v136.mp3","v136_s.mp3","v137.mp3","v137_s.mp3",
    "v138.mp3","v138_s.mp3","v139.mp3","v139_s.mp3","v140.mp3","v140_s.mp3","v141.mp3","v141_s.mp3","v142.mp3","v142_s.mp3",
    "v143.mp3","v143_s.mp3","v144.mp3","v144_s.mp3","v145.mp3","v145_s.mp3","v146.mp3","v146_s.mp3","v147.mp3","v147_s.mp3",
    "v148.mp3","v148_s.mp3","v149.mp3","v149_s.mp3","v150.mp3","v150_s.mp3","v151.mp3","v151_s.mp3","v152.mp3","v152_s.mp3",
    "v153.mp3","v153_s.mp3","v154.mp3","v154_s.mp3","v155.mp3","v155_s.mp3","v156.mp3","v156_s.mp3","v157.mp3","v157_s.mp3",
    "v158.mp3","v158_s.mp3","v159.mp3","v159_s.mp3","v160.mp3","v160_s.mp3"
  ];

  /* =========================================================================
   * 1. Tiny, Zero-Dependency QR Code SVG Generator (ISO/IEC 18004, EC Level M)
   *    Supports Versions 1..10 (up to 271 UTF-8 bytes) — ideal for any URL.
   * ========================================================================= */
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // EC Level M capacity & block structure for Versions 1..10:
  // [totalDataCodewords, ecPerBlock, g1Blocks, g1DataCW, g2Blocks, g2DataCW]
  const QR_M_SPECS = [
    null,
    [16, 10, 1, 16, 0, 0],   // V1 (21x21)
    [28, 16, 1, 28, 0, 0],   // V2 (25x25)
    [44, 26, 1, 44, 0, 0],   // V3 (29x29)
    [64, 18, 2, 32, 0, 0],   // V4 (33x33)
    [86, 24, 2, 43, 0, 0],   // V5 (37x37)
    [108, 16, 4, 27, 0, 0],  // V6 (41x41)
    [124, 18, 4, 31, 0, 0],  // V7 (45x45)
    [154, 22, 2, 38, 2, 39], // V8 (49x49)
    [182, 22, 3, 36, 2, 37], // V9 (53x53)
    [216, 26, 4, 43, 1, 44]  // V10 (57x57)
  ];

  const ALIGN_POS = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  // 15-bit BCH format info for EC Level M (00) + mask 0..7, XORed with 0x5412
  const FORMAT_INFO_M = [
    0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0
  ];

  // 18-bit BCH version info for Versions 7..10
  const VERSION_INFO = {
    7: 0x07c94,
    8: 0x085bc,
    9: 0x09a99,
    10: 0x0a4d3
  };

  function encodeUtf8(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return bytes;
  }

  function encodeQRMatrix(text) {
    const bytes = encodeUtf8(String(text || ''));
    let version = 1;
    for (; version <= 10; version++) {
      const capBits = QR_M_SPECS[version][0] * 8;
      const countBits = version <= 9 ? 8 : 16;
      const neededBits = 4 + countBits + bytes.length * 8;
      if (neededBits <= capBits) break;
    }
    if (version > 10) version = 10;

    const spec = QR_M_SPECS[version];
    const [totalDataCW, ecPerBlock, g1B, g1CW, g2B, g2CW] = spec;
    const countBits = version <= 9 ? 8 : 16;
    const maxBytes = Math.floor((totalDataCW * 8 - 4 - countBits) / 8);
    const payload = bytes.slice(0, maxBytes);

    // Build bitstream: Byte mode (0100) + length + payload + terminator
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, countBits);
    for (const b of payload) pushBits(b, 8);
    const maxBits = totalDataCW * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCW = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCW.push(byte);
    }
    let padToggle = 0;
    while (dataCW.length < totalDataCW) {
      dataCW.push(padToggle === 0 ? 0xec : 0x11);
      padToggle ^= 1;
    }

    // Split into blocks & compute Reed-Solomon EC
    const blocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < g1B; b++) {
      const blk = dataCW.slice(offset, offset + g1CW);
      offset += g1CW;
      blocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }
    for (let b = 0; b < g2B; b++) {
      const blk = dataCW.slice(offset, offset + g2CW);
      offset += g2CW;
      blocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }

    // Interleave data codewords, then EC codewords
    const finalCW = [];
    const maxDataLen = Math.max(g1CW, g2CW);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].length) finalCW.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        finalCW.push(ecBlocks[b][i]);
      }
    }

    const size = version * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size)); // 0=white, 1=black
    const fn = Array.from({ length: size }, () => new Uint8Array(size)); // 1=function/reserved

    function setFn(r, c, val) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mod[r][c] = val ? 1 : 0;
      fn[r][c] = 1;
    }

    function placeFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFn(r, c, dark ? 1 : 0);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment patterns
    const pos = ALIGN_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const cr = pos[i];
        const cc = pos[j];
        if (fn[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setFn(cr + dr, cc + dc, dark ? 1 : 0);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const dark = i % 2 === 0 ? 1 : 0;
      if (!fn[6][i]) setFn(6, i, dark);
      if (!fn[i][6]) setFn(i, 6, dark);
    }

    // Dark module
    setFn(4 * version + 9, 8, 1);

    // Reserve format info
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        fn[8][i] = 1;
        fn[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      fn[8][size - 1 - i] = 1;
      if (i < 7) fn[size - 1 - i][8] = 1;
    }

    // Version info for V7+
    if (version >= 7) {
      const vInfo = VERSION_INFO[version];
      for (let i = 0; i < 18; i++) {
        const bit = (vInfo >> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setFn(r, c, bit);
        setFn(c, r, bit);
      }
    }

    // Place data bits in zig-zag
    const dataBits = [];
    for (const cw of finalCW) {
      for (let i = 7; i >= 0; i--) dataBits.push((cw >> i) & 1);
    }
    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = dir === -1 ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!fn[r][c]) {
            mod[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          }
        }
      }
      dir = -dir;
    }

    // Evaluate all 8 masks
    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    function applyFormat(grid, m) {
      const fmt = FORMAT_INFO_M[m];
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        // Vertical strip
        if (i < 6) grid[i][8] = bit;
        else if (i < 8) grid[i + 1][8] = bit;
        else grid[size - 15 + i][8] = bit;
        // Horizontal strip
        if (i < 8) grid[8][size - 1 - i] = bit;
        else if (i < 9) grid[8][7] = bit;
        else grid[8][14 - i] = bit;
      }
    }

    function penalty(grid) {
      let score = 0;
      // N1: 5+ consecutive same-color modules
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) {
            run++;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === grid[r - 1][c]) {
            run++;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      // N2: 2x2 blocks
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = grid[r][c];
          if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
            score += 3;
          }
        }
      }
      // N3: finder-like 1:1:3:1:1 patterns
      const patA = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
      const patB = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
      const matchLine = (arr) => {
        for (let i = 0; i <= arr.length - 11; i++) {
          let okA = true, okB = true;
          for (let k = 0; k < 11; k++) {
            if (arr[i + k] !== patA[k]) okA = false;
            if (arr[i + k] !== patB[k]) okB = false;
          }
          if (okA || okB) score += 40;
        }
      };
      for (let r = 0; r < size; r++) matchLine(grid[r]);
      for (let c = 0; c < size; c++) {
        const col = [];
        for (let r = 0; r < size; r++) col.push(grid[r][c]);
        matchLine(col);
      }
      // N4: dark ratio
      let dark = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) dark += grid[r][c];
      }
      const pct = (dark * 100) / (size * size);
      const prev5 = Math.floor(pct / 5) * 5;
      const next5 = prev5 + 5;
      score += Math.min(Math.abs(prev5 - 50), Math.abs(next5 - 50)) * 2;
      return score;
    }

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const grid = mod.map((row) => Int8Array.from(row));
      const mf = maskFns[m];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!fn[r][c] && mf(r, c)) grid[r][c] ^= 1;
        }
      }
      applyFormat(grid, m);
      const sc = penalty(grid);
      if (sc < bestScore) {
        bestScore = sc;
        bestGrid = grid;
      }
    }

    return bestGrid;
  }

  function makeQRSvg(text, opts) {
    const grid = encodeQRMatrix(text);
    const size = grid.length;
    const quiet = (opts && typeof opts.quiet === 'number') ? opts.quiet : 4;
    const total = size + quiet * 2;
    const fg = (opts && opts.fg) || '#111111';
    const bg = (opts && opts.bg) || '#ffffff';

    let d = '';
    for (let r = 0; r < size; r++) {
      let runStart = -1;
      for (let c = 0; c <= size; c++) {
        const bit = c < size ? grid[r][c] : 0;
        if (bit === 1 && runStart === -1) {
          runStart = c;
        } else if (bit === 0 && runStart !== -1) {
          d += `M${runStart + quiet},${r + quiet}h${c - runStart}v1h-${c - runStart}z`;
          runStart = -1;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="220" height="220" shape-rendering="crispEdges" role="img" aria-label="QR Code">` +
      `<rect width="${total}" height="${total}" fill="${bg}" rx="4"/>` +
      `<path d="${d}" fill="${fg}"/>` +
      `</svg>`;
  }

  /* =========================================================================
   * 2. PWA Install Prompt Capture & Offline 1,006-Audio Cacher
   * ========================================================================= */
  let deferredPrompt = null;
  let isInstalled = false;

  if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      refreshModalInstallState();
    });
    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      isInstalled = true;
      refreshModalInstallState();
    });
  }

  function isStandalone() {
    if (typeof window === 'undefined') return false;
    return isInstalled ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  const LIVE_INVITE_URL = 'https://uckgethiopiaon.github.io/unilingo/';

  function getStoredSyncUrl() {
    if (typeof localStorage === 'undefined') return '';
    try {
      const raw = String(localStorage.getItem(SYNC_URL_KEY) || '').trim();
      if (/^https:\/\/.+/i.test(raw)) {
        const parsed = new URL(raw);
        if (parsed.protocol === 'https:') return raw;
      }
    } catch (_) {}
    return '';
  }

  function applySyncQueryParam() {
    if (typeof location === 'undefined' || !location.search) return;
    try {
      const params = new URLSearchParams(location.search);
      if (!params.has('sync')) return;
      const raw = String(params.get('sync') || '').trim();
      let validSyncUrl = '';
      if (/^https:\/\/.+/i.test(raw)) {
        try {
          const parsed = new URL(raw);
          if (parsed.protocol === 'https:') validSyncUrl = raw;
        } catch (_) {}
      }
      if (validSyncUrl && typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(SYNC_URL_KEY, validSyncUrl);
        } catch (_) {}
      }
      params.delete('sync');
      const rest = params.toString();
      const cleanUrl = location.pathname + (rest ? '?' + rest : '') + (location.hash || '');
      if (typeof history !== 'undefined' && history.replaceState) {
        history.replaceState(null, '', cleanUrl);
      }
      if (validSyncUrl && typeof window !== 'undefined') {
        if (window.UniLingoSync && typeof window.UniLingoSync.pullNow === 'function') {
          window.UniLingoSync.pullNow({ silent: true });
        } else if (typeof document !== 'undefined') {
          document.addEventListener('DOMContentLoaded', () => {
            if (window.UniLingoSync && typeof window.UniLingoSync.pullNow === 'function') {
              window.UniLingoSync.pullNow({ silent: true });
            }
          }, { once: true });
        }
      }
    } catch (_) {}
  }

  if (typeof window !== 'undefined') {
    applySyncQueryParam();
  }

  function getAudioFiles() {
    if (typeof window !== 'undefined' && window.UniLingo && window.UniLingo.BY) {
      const ids = Object.keys(window.UniLingo.BY);
      if (ids.length > 0) {
        const set = new Set();
        for (let i = 0; i < ids.length; i++) {
          const id = ids[i];
          set.add(`${id}.mp3`);
          set.add(`${id}_s.mp3`);
        }
        return Array.from(set);
      }
    }
    return AUDIO_FILES;
  }

  function formatCount(n, lang) {
    try {
      return Number(n).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US');
    } catch (_) {
      return String(n);
    }
  }

  function isLoopbackOrFile() {
    if (typeof location === 'undefined') return true;
    const h = location.hostname;
    return location.protocol === 'file:' || h === '127.0.0.1' || h === 'localhost' || h === '::1';
  }

  function getShareUrl() {
    let baseUrl = '';
    if (isLoopbackOrFile()) {
      baseUrl = LIVE_INVITE_URL;
    } else {
      const cleanPath = location.pathname.replace(/\/index\.html$/, '/');
      baseUrl = location.hostname === 'uckgethiopiaon.github.io'
        ? LIVE_INVITE_URL
        : (location.origin + cleanPath);
    }
    const syncUrl = getStoredSyncUrl();
    if (syncUrl) {
      baseUrl += (baseUrl.includes('?') ? '&' : '?') + 'sync=' + encodeURIComponent(syncUrl);
    }
    return baseUrl;
  }

  async function cacheAllAudio(onProgress) {
    const files = getAudioFiles();
    const total = files.length;
    const urls = files.map((f) => `./audio/${f}`);
    const lang = getLang();
    const fmtTotal = formatCount(total, lang);

    if (typeof caches === 'undefined' || (typeof location !== 'undefined' && location.protocol === 'file:')) {
      const msg = lang === 'pt'
        ? `Abra via https:// ou http:// para salvar os ${fmtTotal} áudios offline.`
        : `Open via https:// or http:// to cache all ${fmtTotal} audios offline.`;
      if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(msg);
      return { total, cached: 0, newlyCached: 0, unsupported: true };
    }

    const cache = await caches.open(CACHE_NAME);
    let done = 0;
    let newlyCached = 0;
    let idx = 0;
    const concurrency = 6;

    const worker = async () => {
      while (idx < total) {
        const url = urls[idx++];
        try {
          const hit = await cache.match(url);
          if (!hit) {
            const res = await fetch(url);
            if (res && res.ok) {
              await cache.put(url, res);
              newlyCached++;
            }
          }
        } catch (_) {
          // Continue on individual network hiccup
        }
        done++;
        if (typeof onProgress === 'function') {
          onProgress({ done, total, newlyCached });
        }
      }
    };

    await Promise.all(Array.from({ length: concurrency }, worker));

    // Also notify active Service Worker if present
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'CACHE_ALL_AUDIO', urls });
    }

    const doneMsg = lang === 'pt'
      ? `Todos os ${fmtTotal} áudios prontos para uso offline!`
      : `All ${fmtTotal} audios cached for offline use!`;
    if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(doneMsg);
    return { total, cached: done, newlyCached };
  }

  if (typeof window !== 'undefined') {
    window.UniLingoCacheAllAudio = cacheAllAudio;
  }

  /* =========================================================================
   * 3. Install Modal UI (Bilingual PT/EN, 4-Platform Tabs, QR + Audio Cache)
   * ========================================================================= */
  function getLang() {
    if (typeof window !== 'undefined' && window.UniLingo && typeof window.UniLingo.lang === 'function') {
      return window.UniLingo.lang();
    }
    return 'pt';
  }

  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  const COPY = {
    pt: {
      title: 'Instalar UniLingo — Celular & Notebook',
      sub: 'Aponte a câmera do celular para o QR Code ou instale direto no seu aparelho.',
      qrTitle: 'QR Code para Celular',
      readyLan: 'Pronto! Aponte a câmera do iPhone ou Android para abrir no celular:',
      localWarn: 'Aberto localmente — o QR Code aponta automaticamente para o link oficial da equipe para qualquer celular escanear!',
      copyBtn: 'Copiar Link',
      copied: 'Link copiado!',
      pwaBtn: 'Instalar App Agora (PWA)',
      pwaReady: 'Pronto para instalar com 1 clique neste navegador.',
      pwaInstalled: 'App já instalado em modo standalone!',
      pwaFallback: 'No iPhone (Chrome ou Safari): toque em Compartilhar (ícone ↑ no topo no Chrome ou embaixo no Safari) → Adicionar à Tela de Início. No Android/Windows Chrome: clique em Instalar.',
      tabsLabel: 'Como instalar em cada aparelho',
      audioTitle: 'Pacote Offline ({N} Áudios Neurais)',
      audioDesc: 'Salve todos os {N} áudios em amárico no aparelho para estudar sem internet.',
      audioBtn: 'Baixar Todos os {N} Áudios Offline',
      audioWorking: 'Salvando áudios...',
      audioDone: '{N} áudios salvos offline!',
      close: 'Fechar',
      platforms: {
        iphone: {
          label: 'iPhone (Chrome / Safari)',
          steps: [
            'Abra este link no <b>Chrome</b> (ou Safari) do seu iPhone.',
            'No <b>Chrome</b>, toque no ícone <b>Compartilhar</b> (quadrado com ↑ no canto superior direito da barra de endereço; no Safari fica embaixo).',
            'Role e toque em <b>Adicionar à Tela de Início</b> — vira ícone de app na hora (regra padrão do iOS para Chrome/Safari).'
          ]
        },
        android: {
          label: 'Android (Chrome)',
          steps: [
            'Abra este link no <b>Chrome</b> do seu Android.',
            'Toque no <b>Menu</b> (⋮ no canto superior direito).',
            'Toque em <b>Instalar aplicativo</b> (ou Adicionar à tela inicial).'
          ]
        },
        windows: {
          label: 'Windows (Chrome/Edge)',
          steps: [
            'Abra o UniLingo no <b>Chrome</b> ou <b>Microsoft Edge</b>.',
            'Clique no ícone <b>Instalar</b> (⊕) no canto direito da barra de endereços.',
            'Confirme em <b>Instalar</b> para usar como Desktop App.'
          ]
        },
        mac: {
          label: 'Mac (UniLingo.app)',
          steps: [
            'App nativo standalone: rode <code>./mac/build.sh</code> para gerar <b>mac/build/UniLingo.app</b> (já inclui HTML, mascote e {N} MP3s).',
            'Ou no <b>Chrome / Safari</b> do Mac: clique no ícone Instalar na barra ou <b>Arquivo → Adicionar ao Dock</b>.'
          ]
        }
      }
    },
    en: {
      title: 'Install UniLingo — Phone & Laptop',
      sub: 'Point your phone camera at the QR code or install directly on your device.',
      qrTitle: 'Phone Camera QR Code',
      readyLan: 'Ready! Point your iPhone or Android camera to open on your phone:',
      localWarn: 'Opened locally — QR code automatically points to the live team invite URL so any phone can scan it!',
      copyBtn: 'Copy URL',
      copied: 'URL copied!',
      pwaBtn: 'Install App Now (PWA)',
      pwaReady: 'One-click browser install is ready on this device.',
      pwaInstalled: 'Already running as an installed standalone app!',
      pwaFallback: 'On iPhone (Chrome or Safari): tap Share (↑ icon top-right in Chrome, bottom in Safari) → Add to Home Screen. On Android/Windows Chrome: click Install.',
      tabsLabel: 'Quick install guide by platform',
      audioTitle: 'Offline Audio Pack ({N} Neural MP3s)',
      audioDesc: 'Cache all {N} Amharic audio files on your device for 100% offline study.',
      audioBtn: 'Offline Cache All {N} Audios',
      audioWorking: 'Caching audios...',
      audioDone: 'All {N} audios cached offline!',
      close: 'Close',
      platforms: {
        iphone: {
          label: 'iPhone (Chrome / Safari)',
          steps: [
            'Open this URL in <b>Chrome</b> (or Safari) on your iPhone.',
            'In <b>Chrome</b>, tap the <b>Share</b> icon (box with ↑ at top-right of the address bar; bottom bar in Safari).',
            'Scroll down and tap <b>Add to Home Screen</b> — saves as a full-screen Home Screen app (iOS uses Share → Add to Home Screen for both Chrome and Safari).'
          ]
        },
        android: {
          label: 'Android (Chrome)',
          steps: [
            'Open this URL in <b>Chrome</b> on your Android.',
            'Tap the <b>Menu</b> (⋮ in the top-right corner).',
            'Tap <b>Install App</b> (or Add to Home screen).'
          ]
        },
        windows: {
          label: 'Windows (Chrome/Edge)',
          steps: [
            'Open UniLingo in <b>Chrome</b> or <b>Microsoft Edge</b>.',
            'Click the <b>Install icon</b> (⊕) on the right side of the address bar.',
            'Click <b>Install</b> to run it as a standalone Desktop App.'
          ]
        },
        mac: {
          label: 'Mac (UniLingo.app)',
          steps: [
            'Standalone native bundle: run <code>./mac/build.sh</code> to build <b>mac/build/UniLingo.app</b> (embeds HTML, mascot & all {N} MP3s).',
            'Or in <b>Chrome / Safari</b> on Mac: click the address-bar Install icon or <b>File → Add to Dock</b>.'
          ]
        }
      }
    }
  };

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('ul-install-style')) return;
    const style = document.createElement('style');
    style.id = 'ul-install-style';
    style.textContent = `
      .ul-inst-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(8,22,15,.68);backdrop-filter:blur(4px);display:grid;place-items:center;padding:14px;overflow-y:auto}
      .ul-inst-card{width:100%;max-width:620px;background:var(--bg,#fff);color:var(--ink,#14211a);border:2px solid var(--line,#dbe6df);border-radius:22px;box-shadow:0 22px 54px rgba(0,0,0,.32);overflow:hidden;max-height:92vh;display:flex;flex-direction:column}
      .ul-inst-head{display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(135deg,#085738,#0b6b45);color:#fff;border-bottom:4px solid var(--gold,#f2b705)}
      .ul-inst-head img{width:44px;height:44px;border-radius:12px;background:#fff;border:2px solid var(--gold,#f2b705);object-fit:contain;padding:2px;flex:none}
      .ul-inst-head h2{margin:0;font-size:18px;line-height:1.2}
      .ul-inst-head p{margin:2px 0 0;font-size:13px;opacity:.9}
      .ul-inst-close{margin-left:auto;width:36px;height:36px;border-radius:10px;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font-size:20px;line-height:1;display:grid;place-items:center;flex:none}
      .ul-inst-body{padding:16px 18px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:14px}
      .ul-inst-qrbox{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;background:var(--card,#f4f8f5);border:2px solid var(--line,#dbe6df);border-radius:16px;padding:14px}
      .ul-inst-qrsvg{background:#fff;padding:8px;border-radius:12px;border:2px solid var(--line,#dbe6df);display:grid;place-items:center;width:168px;height:168px}
      .ul-inst-qrsvg svg{width:100%;height:100%;display:block}
      .ul-inst-url{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;background:var(--bg,#fff);border:1.5px solid var(--line,#dbe6df);padding:7px 10px;border-radius:10px;word-break:break-all;margin:8px 0}
      .ul-inst-badge{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px}
      .ul-inst-badge.ok{background:var(--soft,#e7f3ec);color:var(--gd,#0b6b45)}
      .ul-inst-badge.warn{background:var(--warm,#fff9e6);color:var(--gold-ink,#8a6400);border:1px solid var(--warm-line,#f0d788)}
      .ul-inst-tabs{display:flex;gap:6px;flex-wrap:wrap}
      .ul-inst-tab{padding:7px 12px;border-radius:11px;border:2px solid var(--line,#dbe6df);background:var(--card,#f4f8f5);font-size:13px;font-weight:700}
      .ul-inst-tab[aria-selected=true]{background:var(--g,#0b6b45);color:#fff;border-color:var(--g,#0b6b45)}
      .ul-inst-panel{background:var(--card,#f4f8f5);border:2px solid var(--line,#dbe6df);border-radius:14px;padding:12px 14px;font-size:14px}
      .ul-inst-panel ol{margin:4px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:5px}
      .ul-inst-audio{background:var(--soft,#e7f3ec);border:2px solid var(--line,#dbe6df);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
      .ul-inst-prog{height:10px;border-radius:99px;background:rgba(0,0,0,.12);overflow:hidden;display:none}
      .ul-inst-prog i{display:block;height:100%;width:0%;background:var(--g,#0b6b45);transition:width .15s}
      @media(max-width:540px){.ul-inst-qrbox{grid-template-columns:1fr;justify-items:center;text-align:center}}
    `;
    document.head.appendChild(style);
  }

  let activePlatform = 'iphone';

  function detectDefaultPlatform() {
    if (typeof navigator === 'undefined') return 'iphone';
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'iphone';
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
    if (/Mac/i.test(ua)) return 'mac';
    return 'iphone';
  }

  function refreshModalInstallState() {
    const slot = typeof document !== 'undefined' && document.getElementById('ul-inst-pwa-slot');
    if (!slot) return;
    const c = COPY[getLang()] || COPY.pt;
    if (isStandalone()) {
      slot.innerHTML = `<span class="ul-inst-badge ok">✓ ${escHtml(c.pwaInstalled)}</span>`;
    } else if (deferredPrompt) {
      slot.innerHTML = `<button type="button" class="btn y" id="ul-inst-pwa-btn" style="width:100%">⬇ ${escHtml(c.pwaBtn)}</button><p class="small mut" style="margin:6px 0 0">${escHtml(c.pwaReady)}</p>`;
      const btn = document.getElementById('ul-inst-pwa-btn');
      if (btn) {
        btn.onclick = async () => {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          try { await deferredPrompt.userChoice; } catch (_) {}
          deferredPrompt = null;
          refreshModalInstallState();
        };
      }
    } else {
      slot.innerHTML = `<p class="small mut" style="margin:0">${escHtml(c.pwaFallback)}</p>`;
    }
  }

  function closeModal() {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('ul-install-modal');
    if (el) el.remove();
  }

  function openModal() {
    if (typeof document === 'undefined') return;
    injectStyles();
    closeModal();

    activePlatform = detectDefaultPlatform();
    const lang = getLang();
    const c = COPY[lang] || COPY.pt;
    const shareUrl = getShareUrl();
    const localMode = isLoopbackOrFile();
    const qrSvg = makeQRSvg(shareUrl);
    const audioCountFmt = formatCount(getAudioFiles().length, lang);
    const audioTitle = c.audioTitle.replace('{N}', audioCountFmt);
    const audioDesc = c.audioDesc.replace('{N}', audioCountFmt);
    const audioBtnTxt = c.audioBtn.replace('{N}', audioCountFmt);
    const audioDoneTxt = c.audioDone.replace('{N}', audioCountFmt);

    const wrap = document.createElement('div');
    wrap.id = 'ul-install-modal';
    wrap.className = 'ul-inst-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', c.title);

    const platformKeys = ['iphone', 'android', 'windows', 'mac'];
    wrap.innerHTML = `
      <div class="ul-inst-card">
        <div class="ul-inst-head">
          <img src="mascot-anbessa.jpg" alt="Anbessa">
          <div>
            <h2>${escHtml(c.title)}</h2>
            <p>${escHtml(c.sub)}</p>
          </div>
          <button type="button" class="ul-inst-close" id="ul-inst-close" aria-label="${escHtml(c.close)}">×</button>
        </div>
        <div class="ul-inst-body">
          <div class="ul-inst-qrbox">
            <div class="ul-inst-qrsvg">${qrSvg}</div>
            <div>
              <span class="ul-inst-badge ok">✓ ${localMode ? (lang === 'pt' ? 'Link Oficial da Equipe' : 'Live Team Invite') : 'HTTPS / Wi-Fi'}</span>
              <p class="small" style="margin:8px 0 0">${escHtml(localMode ? c.localWarn : c.readyLan)}</p>
              <div class="ul-inst-url">${escHtml(shareUrl)}</div>
              <button type="button" class="btn o" id="ul-inst-copy" style="min-height:38px;padding:6px 14px;font-size:13px">${escHtml(c.copyBtn)}</button>
            </div>
          </div>

          <div id="ul-inst-pwa-slot"></div>

          <div>
            <div class="small" style="font-weight:700;margin-bottom:6px">${escHtml(c.tabsLabel)}</div>
            <div class="ul-inst-tabs" role="tablist">
              ${platformKeys.map((k) => `<button type="button" class="ul-inst-tab" role="tab" data-plat="${k}" aria-selected="${k === activePlatform}">${escHtml(c.platforms[k].label)}</button>`).join('')}
            </div>
            <div class="ul-inst-panel" id="ul-inst-plat-panel" style="margin-top:8px"></div>
          </div>

          <div class="ul-inst-audio">
            <div>
              <b>🔊 ${escHtml(audioTitle)}</b>
              <p class="small mut" style="margin:2px 0 0">${escHtml(audioDesc)}</p>
            </div>
            <button type="button" class="btn" id="ul-inst-audio-btn" style="min-height:42px">${escHtml(audioBtnTxt)}</button>
            <div class="ul-inst-prog" id="ul-inst-prog"><i id="ul-inst-prog-bar"></i></div>
            <div class="small mut" id="ul-inst-audio-status"></div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(wrap);
    refreshModalInstallState();

    const renderPlat = (k) => {
      activePlatform = k;
      wrap.querySelectorAll('[data-plat]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.plat === k)));
      const panel = document.getElementById('ul-inst-plat-panel');
      if (panel) {
        panel.innerHTML = `<ol>${c.platforms[k].steps.map((s) => `<li>${s.replace('{N}', audioCountFmt)}</li>`).join('')}</ol>`;
      }
    };
    renderPlat(activePlatform);

    wrap.querySelectorAll('[data-plat]').forEach((b) => {
      b.onclick = () => renderPlat(b.dataset.plat);
    });

    document.getElementById('ul-inst-close').onclick = closeModal;
    wrap.onclick = (e) => { if (e.target === wrap) closeModal(); };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        document.removeEventListener('keydown', onKey);
      }
    };
    document.addEventListener('keydown', onKey);

    document.getElementById('ul-inst-copy').onclick = async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(c.copied);
      } catch (_) {
        if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(shareUrl);
      }
    };

    const audioBtn = document.getElementById('ul-inst-audio-btn');
    audioBtn.onclick = async () => {
      audioBtn.disabled = true;
      audioBtn.textContent = c.audioWorking;
      const progWrap = document.getElementById('ul-inst-prog');
      const progBar = document.getElementById('ul-inst-prog-bar');
      const statusEl = document.getElementById('ul-inst-audio-status');
      if (progWrap) progWrap.style.display = 'block';

      const res = await cacheAllAudio(({ done, total }) => {
        const pct = Math.round((done / total) * 100);
        if (progBar) progBar.style.width = `${pct}%`;
        if (statusEl) statusEl.textContent = `${done} / ${total} (${pct}%)`;
      });

      audioBtn.disabled = false;
      audioBtn.textContent = res && res.unsupported ? audioBtnTxt : audioDoneTxt;
    };
  }

  // Also enhance Settings (#revisar) with a quick Install & Offline Audio card when visited
  function maybeEnhanceSettings() {
    if (typeof document === 'undefined' || typeof location === 'undefined') return;
    if (location.hash !== '#revisar') return;
    const app = document.getElementById('app');
    if (!app || document.getElementById('ul-settings-install-box')) return;
    const lang = getLang();
    const audioCountFmt = formatCount(getAudioFiles().length, lang);
    const box = document.createElement('div');
    box.id = 'ul-settings-install-box';
    box.className = 'box';
    box.style.marginTop = '14px';
    box.innerHTML = `
      <b>📱 ${lang === 'pt' ? 'Instalar no Celular & Áudios Offline' : 'Install on Phone & Offline Audios'}</b>
      <p class="small mut" style="margin:6px 0 10px">${lang === 'pt' ? `Gere o QR Code para iPhone/Android ou baixe todos os ${audioCountFmt} áudios para estudar sem internet.` : `Show the QR code for iPhone/Android or cache all ${audioCountFmt} audios for offline study.`}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn" id="ul-settings-open-qr">${lang === 'pt' ? 'Abrir QR & Instalar' : 'Open QR & Install'}</button>
        <button type="button" class="btn o" id="ul-settings-cache-audio">${lang === 'pt' ? `Baixar ${audioCountFmt} Áudios Offline` : `Cache ${audioCountFmt} Audios Offline`}</button>
      </div>
    `;
    app.appendChild(box);
    document.getElementById('ul-settings-open-qr').onclick = openModal;
    document.getElementById('ul-settings-cache-audio').onclick = () => cacheAllAudio();
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('hashchange', () => setTimeout(maybeEnhanceSettings, 60));
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(maybeEnhanceSettings, 60));
      } else {
        setTimeout(maybeEnhanceSettings, 60);
      }
    }
    window.UniLingoInstall = {
      open: openModal,
      close: closeModal,
      makeQRSvg,
      isStandalone,
      getShareUrl
    };
  } else if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makeQRSvg, encodeQRMatrix, AUDIO_FILES };
  }
})();
