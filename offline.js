// Build substitutes only public asset paths. No RPC, auth, query URLs or documents.
const cacheName = "atlas-static-" + "71880df89235f7b1";
const root = self.registration.scope;
const assets = new Set(["assets/EmS0-C8zPF7Mi.webp","assets/EmS2-CpL8sp6r.webp","assets/Grand_Palace0-DJziGnAE.jpg","assets/Inc0-BFk_fU6U.webp","assets/Jom1-BA_r4aAy.webp","assets/Jom2-CIHErZDJ.webp","assets/Khl4-BNTpjIJC.webp","assets/Ko_0-CEUiOahH.webp","assets/Ko_1-BG3lqDam.webp","assets/Pad_thai0-B4ceA37f.jpg","assets/Pat0-DARoo94V.webp","assets/San1-DMzAY_Fc.webp","assets/San2-2mIw4XOX.webp","assets/Suv3-BgM-QrLy.webp","assets/Ter3-Dsdhbt1Y.webp","assets/Wat_Arun0-DApvpuY5.jpg","assets/Wat_Arun8-DB8GKTHq.jpg","assets/Wat_Pho4-D5dBMsVv.jpg","assets/bangkok-iryy3hE-.webp","assets/coast-BPH375xz.webp","assets/controller-BP0YxZnh.js","assets/controller-DuABvA3z.css","assets/drag-measure-DG0eUVjN.js","assets/gulf-DLTNR0Fx.webp","assets/icn-CgIQUxUs.webp","assets/index-BLDO7Tb_.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/layout-fetched-_2Nf6M87.js","assets/measure-CyvdC4HI.js","assets/oldtown-C4uyN5Wi.webp","assets/pattaya-CMrOVVQ2.webp","assets/pretendard-0-wght-normal-BHUkWNFR.woff2","assets/pretendard-1-wght-normal-C-__qv6_.woff2","assets/pretendard-10-wght-normal-DzSWztS8.woff2","assets/pretendard-11-wght-normal-CqVmlKJn.woff2","assets/pretendard-12-wght-normal-BHuZSgT0.woff2","assets/pretendard-13-wght-normal-C42mj_j2.woff2","assets/pretendard-14-wght-normal-Bl512uUX.woff2","assets/pretendard-15-wght-normal-D04iXIE3.woff2","assets/pretendard-16-wght-normal-BQUnS2GX.woff2","assets/pretendard-17-wght-normal-BfZSA-Xc.woff2","assets/pretendard-18-wght-normal-CwAxMC3C.woff2","assets/pretendard-19-wght-normal-CJu4Zcdo.woff2","assets/pretendard-2-wght-normal-dCZkyKLw.woff2","assets/pretendard-20-wght-normal-Ig1-z3n5.woff2","assets/pretendard-21-wght-normal-yKPEdLXC.woff2","assets/pretendard-22-wght-normal-CSqxKoOs.woff2","assets/pretendard-23-wght-normal-DK80wi0t.woff2","assets/pretendard-24-wght-normal-CmkE8Q8D.woff2","assets/pretendard-25-wght-normal-CsoWBIZB.woff2","assets/pretendard-26-wght-normal-Sozl8dw8.woff2","assets/pretendard-27-wght-normal-CT6nuW9L.woff2","assets/pretendard-28-wght-normal-CpO0Y96p.woff2","assets/pretendard-29-wght-normal-D6hjrUWm.woff2","assets/pretendard-3-wght-normal-Dqw33sf4.woff2","assets/pretendard-30-wght-normal-CWDM1c0J.woff2","assets/pretendard-31-wght-normal-CdmyZ5mm.woff2","assets/pretendard-32-wght-normal-CGnFWD2i.woff2","assets/pretendard-33-wght-normal--0OT__YQ.woff2","assets/pretendard-34-wght-normal-CaCS33Md.woff2","assets/pretendard-35-wght-normal-DWFYRGLp.woff2","assets/pretendard-36-wght-normal-Dn5IBRQB.woff2","assets/pretendard-37-wght-normal-BD6FyOtY.woff2","assets/pretendard-38-wght-normal-D4hu443z.woff2","assets/pretendard-39-wght-normal-B_7wfth9.woff2","assets/pretendard-4-wght-normal-Bvh2YGoc.woff2","assets/pretendard-40-wght-normal-BDaOfdUe.woff2","assets/pretendard-41-wght-normal-BUACvzZC.woff2","assets/pretendard-42-wght-normal-Dp-5mnyL.woff2","assets/pretendard-43-wght-normal-DHdpry7N.woff2","assets/pretendard-44-wght-normal-qHopVhdd.woff2","assets/pretendard-45-wght-normal-BniyRFfm.woff2","assets/pretendard-46-wght-normal-BMRq7xC-.woff2","assets/pretendard-47-wght-normal-B-cWO2pw.woff2","assets/pretendard-48-wght-normal-Ct-fWrPO.woff2","assets/pretendard-49-wght-normal-BblQVys9.woff2","assets/pretendard-5-wght-normal-K_MNGNCe.woff2","assets/pretendard-50-wght-normal-C8IyFH7L.woff2","assets/pretendard-51-wght-normal-Bxd0gTAs.woff2","assets/pretendard-52-wght-normal-CNgqKOOJ.woff2","assets/pretendard-53-wght-normal-BSRnyb-u.woff2","assets/pretendard-54-wght-normal-Dt2-cQkx.woff2","assets/pretendard-55-wght-normal-jFgflYjX.woff2","assets/pretendard-56-wght-normal-BwZdvJZQ.woff2","assets/pretendard-57-wght-normal-BwFDg-Fs.woff2","assets/pretendard-58-wght-normal-DlucQts_.woff2","assets/pretendard-59-wght-normal-CMkWjhdo.woff2","assets/pretendard-6-wght-normal-Bxhohlcm.woff2","assets/pretendard-60-wght-normal-CeHezjjf.woff2","assets/pretendard-61-wght-normal-PUuTnod4.woff2","assets/pretendard-62-wght-normal-DGSAWCfb.woff2","assets/pretendard-63-wght-normal-B35xsm4O.woff2","assets/pretendard-64-wght-normal-CTbrgYF9.woff2","assets/pretendard-65-wght-normal-B66rjuyf.woff2","assets/pretendard-66-wght-normal-C3HqaDeY.woff2","assets/pretendard-67-wght-normal-BmuXdlDy.woff2","assets/pretendard-68-wght-normal-DS9B48d0.woff2","assets/pretendard-69-wght-normal-YT16ymcp.woff2","assets/pretendard-7-wght-normal-E2HaA55t.woff2","assets/pretendard-70-wght-normal-BUXiAGMT.woff2","assets/pretendard-71-wght-normal-DuPZj8us.woff2","assets/pretendard-72-wght-normal-pYYGrEQR.woff2","assets/pretendard-73-wght-normal-DMrK970F.woff2","assets/pretendard-74-wght-normal-D4tQnymK.woff2","assets/pretendard-75-wght-normal-CxKdrRNf.woff2","assets/pretendard-76-wght-normal-DhPm2b_q.woff2","assets/pretendard-77-wght-normal-DwaxqOC8.woff2","assets/pretendard-78-wght-normal-DhqRbBzT.woff2","assets/pretendard-79-wght-normal-XpoyPP38.woff2","assets/pretendard-8-wght-normal-CRbJhhyA.woff2","assets/pretendard-80-wght-normal-DsV9Qp_h.woff2","assets/pretendard-81-wght-normal-BZzF9Hb3.woff2","assets/pretendard-82-wght-normal-BgAHe30u.woff2","assets/pretendard-83-wght-normal-DF-zBLLe.woff2","assets/pretendard-84-wght-normal-Brb8EsYQ.woff2","assets/pretendard-85-wght-normal-Byo_x2hf.woff2","assets/pretendard-86-wght-normal-XG7lTN_6.woff2","assets/pretendard-87-wght-normal-Lzui2vbK.woff2","assets/pretendard-88-wght-normal-CqX6JSgh.woff2","assets/pretendard-89-wght-normal-DOzqWPpX.woff2","assets/pretendard-9-wght-normal-Btb3bmS6.woff2","assets/pretendard-90-wght-normal-BF7RiZjm.woff2","assets/pretendard-91-wght-normal-Csm0YNoH.woff2","assets/resort-CfrhZHIr.webp","assets/road-worker-D0X7IywH.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/urban-CAudQhOY.webp","atlas-plane-v1-180.png","atlas-plane-v1-192.png","atlas-plane-v1-32.png","index.html","maps/10-797-472.bin","maps/10-797-473.bin","maps/10-797-474.bin","maps/10-797-475.bin","maps/10-798-472.bin","maps/10-798-473.bin","maps/10-798-474.bin","maps/10-798-475.bin","maps/10-799-472.bin","maps/10-799-473.bin","maps/10-799-474.bin","maps/10-799-475.bin","maps/11-1595-944.bin","maps/11-1595-945.bin","maps/11-1595-946.bin","maps/11-1595-947.bin","maps/11-1595-948.bin","maps/11-1595-949.bin","maps/11-1595-950.bin","maps/11-1595-951.bin","maps/11-1596-944.bin","maps/11-1596-945.bin","maps/11-1596-946.bin","maps/11-1596-947.bin","maps/11-1596-948.bin","maps/11-1596-949.bin","maps/11-1596-950.bin","maps/11-1596-951.bin","maps/11-1597-944.bin","maps/11-1597-945.bin","maps/11-1597-946.bin","maps/11-1597-947.bin","maps/11-1597-948.bin","maps/11-1597-949.bin","maps/11-1597-950.bin","maps/11-1597-951.bin","maps/11-1598-944.bin","maps/11-1598-945.bin","maps/11-1598-946.bin","maps/11-1598-947.bin","maps/11-1598-948.bin","maps/11-1598-949.bin","maps/11-1598-950.bin","maps/11-1598-951.bin","maps/11-1599-944.bin","maps/11-1599-945.bin","maps/11-1599-946.bin","maps/11-1599-947.bin","maps/11-1599-948.bin","maps/11-1599-949.bin","maps/11-1599-950.bin","maps/11-1599-951.bin","maps/12-3190-1888.bin","maps/12-3190-1889.bin","maps/12-3190-1890.bin","maps/12-3190-1891.bin","maps/12-3190-1892.bin","maps/12-3190-1893.bin","maps/12-3190-1894.bin","maps/12-3190-1895.bin","maps/12-3190-1896.bin","maps/12-3190-1897.bin","maps/12-3190-1898.bin","maps/12-3190-1899.bin","maps/12-3190-1900.bin","maps/12-3190-1901.bin","maps/12-3190-1902.bin","maps/12-3191-1888.bin","maps/12-3191-1889.bin","maps/12-3191-1890.bin","maps/12-3191-1891.bin","maps/12-3191-1892.bin","maps/12-3191-1893.bin","maps/12-3191-1894.bin","maps/12-3191-1895.bin","maps/12-3191-1896.bin","maps/12-3191-1897.bin","maps/12-3191-1898.bin","maps/12-3191-1899.bin","maps/12-3191-1900.bin","maps/12-3191-1901.bin","maps/12-3191-1902.bin","maps/12-3192-1888.bin","maps/12-3192-1889.bin","maps/12-3192-1890.bin","maps/12-3192-1891.bin","maps/12-3192-1892.bin","maps/12-3192-1893.bin","maps/12-3192-1894.bin","maps/12-3192-1895.bin","maps/12-3192-1896.bin","maps/12-3192-1897.bin","maps/12-3192-1898.bin","maps/12-3192-1899.bin","maps/12-3192-1900.bin","maps/12-3192-1901.bin","maps/12-3192-1902.bin","maps/12-3193-1888.bin","maps/12-3193-1889.bin","maps/12-3193-1890.bin","maps/12-3193-1891.bin","maps/12-3193-1892.bin","maps/12-3193-1893.bin","maps/12-3193-1894.bin","maps/12-3193-1895.bin","maps/12-3193-1896.bin","maps/12-3193-1897.bin","maps/12-3193-1898.bin","maps/12-3193-1899.bin","maps/12-3193-1900.bin","maps/12-3193-1901.bin","maps/12-3193-1902.bin","maps/12-3194-1888.bin","maps/12-3194-1889.bin","maps/12-3194-1890.bin","maps/12-3194-1891.bin","maps/12-3194-1892.bin","maps/12-3194-1893.bin","maps/12-3194-1894.bin","maps/12-3194-1895.bin","maps/12-3194-1896.bin","maps/12-3194-1897.bin","maps/12-3194-1898.bin","maps/12-3194-1899.bin","maps/12-3194-1900.bin","maps/12-3194-1901.bin","maps/12-3194-1902.bin","maps/12-3195-1888.bin","maps/12-3195-1889.bin","maps/12-3195-1890.bin","maps/12-3195-1891.bin","maps/12-3195-1892.bin","maps/12-3195-1893.bin","maps/12-3195-1894.bin","maps/12-3195-1895.bin","maps/12-3195-1896.bin","maps/12-3195-1897.bin","maps/12-3195-1898.bin","maps/12-3195-1899.bin","maps/12-3195-1900.bin","maps/12-3195-1901.bin","maps/12-3195-1902.bin","maps/12-3196-1888.bin","maps/12-3196-1889.bin","maps/12-3196-1890.bin","maps/12-3196-1891.bin","maps/12-3196-1892.bin","maps/12-3196-1893.bin","maps/12-3196-1894.bin","maps/12-3196-1895.bin","maps/12-3196-1896.bin","maps/12-3196-1897.bin","maps/12-3196-1898.bin","maps/12-3196-1899.bin","maps/12-3196-1900.bin","maps/12-3196-1901.bin","maps/12-3196-1902.bin","maps/12-3197-1888.bin","maps/12-3197-1889.bin","maps/12-3197-1890.bin","maps/12-3197-1891.bin","maps/12-3197-1892.bin","maps/12-3197-1893.bin","maps/12-3197-1894.bin","maps/12-3197-1895.bin","maps/12-3197-1896.bin","maps/12-3197-1897.bin","maps/12-3197-1898.bin","maps/12-3197-1899.bin","maps/12-3197-1900.bin","maps/12-3197-1901.bin","maps/12-3197-1902.bin","maps/12-3198-1888.bin","maps/12-3198-1889.bin","maps/12-3198-1890.bin","maps/12-3198-1891.bin","maps/12-3198-1892.bin","maps/12-3198-1893.bin","maps/12-3198-1894.bin","maps/12-3198-1895.bin","maps/12-3198-1896.bin","maps/12-3198-1897.bin","maps/12-3198-1898.bin","maps/12-3198-1899.bin","maps/12-3198-1900.bin","maps/12-3198-1901.bin","maps/12-3198-1902.bin","maps/12-3199-1888.bin","maps/12-3199-1889.bin","maps/12-3199-1890.bin","maps/12-3199-1891.bin","maps/12-3199-1892.bin","maps/12-3199-1893.bin","maps/12-3199-1894.bin","maps/12-3199-1895.bin","maps/12-3199-1896.bin","maps/12-3199-1897.bin","maps/12-3199-1898.bin","maps/12-3199-1899.bin","maps/12-3199-1900.bin","maps/12-3199-1901.bin","maps/12-3199-1902.bin","maps/8-199-118.bin","maps/9-398-236.bin","maps/9-398-237.bin","maps/9-399-236.bin","maps/9-399-237.bin","maps/moto-v1.bin","maps/names.bin","maps/roads.bin"].map((file) => new URL(file, root).href));
const mapHashes = {"maps/10-797-472.bin":"6e34f71edfd943094a1f25eb38b82cb7fa05a0b8c2d452ec51f462b587571fe4","maps/10-797-473.bin":"33809c4ba7b61f4fc074a66b2ca87892cbf4d1c5e5eb0dd020dc708b9fe72c20","maps/10-797-474.bin":"0f2e3f796f7e626b6a2daa45c3f9050a758e030a27f72cb78f33e07809f98364","maps/10-797-475.bin":"ef82e81f02fee2fb56b0b2a4fc1e3b1ec272a676ae8d078eb6284ab9eb44a6dd","maps/10-798-472.bin":"0259c451a4a5f4eba1bce9486e5df7f06dce595eff9be2dfc1872c95f01662b7","maps/10-798-473.bin":"db1881da88cf5a90ae4fbf22d583a981d63a2788f394dce8ebf99f60e07c5407","maps/10-798-474.bin":"ba8b02fa2c92c05f2c72325345573ec91a5fc715a9c8b5f7ddbcba330bf4ab23","maps/10-798-475.bin":"db95ce2a948715b13539df7803e5a28c05c61ffc1e762d8d79c5e320b9025b42","maps/10-799-472.bin":"0979b40830199467724914b2b0f6be5a6938c3ac79ca291e192bf93ff367f6e1","maps/10-799-473.bin":"1e6362be9a25ccecf14ca2c2a0abac34a378c1021233ef46f9275d6f250c526d","maps/10-799-474.bin":"7c6de2d231151f41e4bc776a2eeac1220c7159e64ed2df1950f772996976c373","maps/10-799-475.bin":"4255b399c04997ceb7f424fa3195a5f9a2267ac0e44a35c3f938171614beeaf7","maps/11-1595-944.bin":"046fbfa9b724e38677c2244472a6c0723c97358f0711ca4eb17906bd20517d22","maps/11-1595-945.bin":"02753cc222d93b69df37060f4ddc8b4536f63b8d2f1ebfd37ad290681393cec1","maps/11-1595-946.bin":"8b33f2284218551d9a486446dc4100393025e47191daa5db5339f52ec6c64ba4","maps/11-1595-947.bin":"0c269de8112faa6942daf6051b21c2a3f32254721b5f92e39438f3e06aeedcf4","maps/11-1595-948.bin":"0c269de8112faa6942daf6051b21c2a3f32254721b5f92e39438f3e06aeedcf4","maps/11-1595-949.bin":"0c269de8112faa6942daf6051b21c2a3f32254721b5f92e39438f3e06aeedcf4","maps/11-1595-950.bin":"0c269de8112faa6942daf6051b21c2a3f32254721b5f92e39438f3e06aeedcf4","maps/11-1595-951.bin":"1ed0926f7283a460b42e629f977f3ee4f0956aeaa1a4114636390190f229cd2a","maps/11-1596-944.bin":"21459417308a97a4eaae33016ec3e582a9e6dcb99c1f69b69c1dcb847358b1c3","maps/11-1596-945.bin":"54db66e8ac1db2a44c12624f00ca9736267063135d7a5f1c65da7bf8e0d03d70","maps/11-1596-946.bin":"80c85f7ec10969882bd9f834c82abb21b6549554b4c4359f36de945f6d39067b","maps/11-1596-947.bin":"ad47d30c85bcc5db22ecc8c917d868cd0183db543910a69a41c2b6b02172082d","maps/11-1596-948.bin":"ad47d30c85bcc5db22ecc8c917d868cd0183db543910a69a41c2b6b02172082d","maps/11-1596-949.bin":"74ff74a703ef4a625c0aa6a89fd239625d24964d43cb7a713516a57183844574","maps/11-1596-950.bin":"8a3c6a20359fae15a4d9102489da9ae68ae8cb096a38da9f5f0f48a39cba0afe","maps/11-1596-951.bin":"27f23268d45921ba7a00510f9df8df89b950b8a869f1cb30e156b1be8f61b2f8","maps/11-1597-944.bin":"fa3c2560b97c83a8e0daaf7816008c75dc3327ebc0841a55103410ff16df4802","maps/11-1597-945.bin":"901e1a7d789526caf436bdd863da9efb5a529206a711f77f345ea9d336a6e442","maps/11-1597-946.bin":"1fbbe240c63857ec15d6738c74bdcec181e52f2c6c8218f3d31fbea8cb513466","maps/11-1597-947.bin":"6615147f0918fb83d9884c6236098c4402fc8088f390e9536234602e73066212","maps/11-1597-948.bin":"f2b777a24d6b5ee56e61b88ca8525a7b0d24e300d4aa5496ad4f3a9b7d96e6db","maps/11-1597-949.bin":"34941d709126ca61ae26956b7bb4c763f207c16a88dbae4d86f69e1723cb3149","maps/11-1597-950.bin":"2073df932f7780972b515d56bad161f5a07a8020fd3e93eef385807e72e33568","maps/11-1597-951.bin":"38a939bf149c3ab8936d509d6f612f48dae1573b98f23fd72f7500fab44264d2","maps/11-1598-944.bin":"36dec2d182eab859e7e974aa8c4d1eba48c2f65a9b62b0d0189befa51a960e45","maps/11-1598-945.bin":"1a69fee5e55fc0bc5e815f3788cdd890fdc6f863b566d68ca1b97b6ef0ef7fda","maps/11-1598-946.bin":"97e88e90987d075e19704311c6c21b1819b1ad17fa5426717f5c10d7d4c11cf6","maps/11-1598-947.bin":"b6d941b9ee20e39700d2df66dbd593023a4ebf71166907bb1e8a82584645f5f6","maps/11-1598-948.bin":"e198cf51a521237b6d48e6ee2b27f70a304aae717b59379ac5137843a743f785","maps/11-1598-949.bin":"8018b66ebd0afcf3e4fc5b18dfd3e665c05a6fddbaeafba059d83b2f3a12725d","maps/11-1598-950.bin":"975841d4449c009c7503be0e398a28c67da6a5390e251245dae0b8d9a10fb687","maps/11-1598-951.bin":"1e9e196d056c716ad6a088447f46a439bcd8461bdec2c86e169e17816643aa44","maps/11-1599-944.bin":"cc4d08f5ae652027d4f555016db8ebc970cef6cf11a932767bb2f44df6850849","maps/11-1599-945.bin":"16e227d6ac379ed8433bc15cd42171c32a133fcdcff4ff2a24bd89330086270f","maps/11-1599-946.bin":"1885feec0c7fd5f75f5101ab10ae98aa9a8da9c498685ab4b573712a3e6998e1","maps/11-1599-947.bin":"bb2de2ddc91964a3985593f4d7119195b719dd4d96a8ecb5637685b32b05949c","maps/11-1599-948.bin":"26efc302ed7d8222ae8aae9a3d8757a3b34a17afd2959e28023419b1fc043c6f","maps/11-1599-949.bin":"65dc13cc0b273fde7fae6428669740ffbb1a10e72be1d66a7d9649a5a981de91","maps/11-1599-950.bin":"e92ff89e073eb8b79076ab4ae93e3b235257f61595733e0d06c15c93d2192e58","maps/11-1599-951.bin":"4359cd29f5dfa8796b12d54a361cd4594ca07d1fd9a4bd2e56ffd420fdd388f5","maps/12-3190-1888.bin":"1fb86e9b7a0d777955f4e056844395da62142d5685b60b4afd769a797d443d5a","maps/12-3190-1889.bin":"0b605539e1860f2bfa6dc831a8b7fb9ca4f30ee562bfcffe818c55631b71cc89","maps/12-3190-1890.bin":"71ff36cd4960e37c6781bc71dc2f4d39e7e58e19b288b9fd144fcf491649c4b7","maps/12-3190-1891.bin":"83afeea7170801b7706607feeb640ae6cc30380ee91725c6f2551ce39fc0f590","maps/12-3190-1892.bin":"8cc44e50da52bf6e5e71b62c8027a94bf8a8c40c3f7f9a579f7f89f1fafe2fe7","maps/12-3190-1893.bin":"7f490825f3b8ce34d5aa7f7771a35c0d594de6351ebf3171fe4a75ff7f562a46","maps/12-3190-1894.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1895.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1896.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1897.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1898.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1899.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1900.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1901.bin":"c85188c1ba29f521c1cbcec5fbe3db64e69283c4e7d09d28c105f1ee0b868080","maps/12-3190-1902.bin":"6834805c1c6222cf651120c54bb0fe6d3171907a4b93dfb1bd3898bfdeccd77c","maps/12-3191-1888.bin":"287a6155b5c0e29e98101ffc8a20f88e1056d0bca3fe57be73f20329b0be77f0","maps/12-3191-1889.bin":"336943a7ddfd251081eca2e5a738abf6ceecab066695c338ac4642b40294745c","maps/12-3191-1890.bin":"25fcb4003c48b2de2428f45ffb4951df844b1b151e692e57b36d6824e1d88bc9","maps/12-3191-1891.bin":"bce314c990591cc36febb9d3007ec553a63cfa85ec2c6600354e10a599caf0d0","maps/12-3191-1892.bin":"677e849f6b920570f0e73a0aacce84800814f9ab016888ac17ef839082e2de6c","maps/12-3191-1893.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1894.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1895.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1896.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1897.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1898.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1899.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1900.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1901.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3191-1902.bin":"62ee1ddd6ab47705e8dfadfdd2fa72176487159ea13070584f46430647a4a89f","maps/12-3192-1888.bin":"1229736a74db52cff96862a1f9ef4ad68e4b3c798a66e93bd9cc5f0e2c7c730e","maps/12-3192-1889.bin":"f00a3f000e33c0fda17e52b4dd73799f8aac97174f251ee627ff887f107d53e4","maps/12-3192-1890.bin":"cb4cd5dd2fd21e0b3c5219f01b47e5d5f1cad629ac66585748d4eead85554c32","maps/12-3192-1891.bin":"71e18d524331d591a68cbbd077da0e8b455113dc78d4230fc431e2f8f70567b3","maps/12-3192-1892.bin":"64bf16ec98dd009750b4123cd9c4643872e476ec3210da1e01ee590977f55148","maps/12-3192-1893.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3192-1894.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3192-1895.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3192-1896.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3192-1897.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3192-1898.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3192-1899.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3192-1900.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3192-1901.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3192-1902.bin":"62ee1ddd6ab47705e8dfadfdd2fa72176487159ea13070584f46430647a4a89f","maps/12-3193-1888.bin":"9f8729521b0d9548fe6cc1fdecc10098a193856938cb8d63ff9a9bd536eaf965","maps/12-3193-1889.bin":"794e9383ac4c093b2f84c2acb6dc3dfc7a4aac64bd00cfa44a2f27322d42c1fc","maps/12-3193-1890.bin":"8d9e8dc0ef984b413e685474b0a148fe6c533daee247b2d8e1722f88d9cc7f5f","maps/12-3193-1891.bin":"876c741ec6d01b5ca8e74b9aed0d3c27d749c0f3ada54c772b6737b3429deb66","maps/12-3193-1892.bin":"5bb99c4a0cc423978afce83a42224cae952fe9beba5ee9ae269b7bca1565405d","maps/12-3193-1893.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3193-1894.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3193-1895.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3193-1896.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3193-1897.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3193-1898.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3193-1899.bin":"7219a2488f22b62bbb9a221e3d9acde74dfce27d0cf1bbd4507e8da5efb69655","maps/12-3193-1900.bin":"59a97aa0e91e0b52736a14cd575eaf7914fe220dc24de2d3ba86a01acd4b8668","maps/12-3193-1901.bin":"25ccf06ce93f14714a1a5067dc492ddfbd79786e9049391552e364df11b61880","maps/12-3193-1902.bin":"62ee1ddd6ab47705e8dfadfdd2fa72176487159ea13070584f46430647a4a89f","maps/12-3194-1888.bin":"b6955b29ec47e730bad9becc958ab027ee5dae1c6ab264e34e4ead46db12d391","maps/12-3194-1889.bin":"6ba164f954875a891567d88ec42f9a4a366c76306808adac3bafcff6d4812bd0","maps/12-3194-1890.bin":"4ad447636c93bef5afa79da45bf99e8e60bf56c060f582dbb099c7f6137450fa","maps/12-3194-1891.bin":"5d2d8435b614e82bdee3315a6dd6381ccd7854ae4b7057777460e0ebbd96d31a","maps/12-3194-1892.bin":"5672d5ae455430fc6aaa9e7d4f1486bf45cb91dfcf3ea88ef54763efce033f83","maps/12-3194-1893.bin":"1792f6ed539e826442ac390febbb4e3c6b5cd65de1590dd71c139fb00b8db6f4","maps/12-3194-1894.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3194-1895.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3194-1896.bin":"4aebb022d70ce92b518f2a05e167471aa1b876d9dadbf00510489d58395ec6df","maps/12-3194-1897.bin":"ebffffbbf81c5709116104e212cf984cfa6fdedb5b2bbae3a65c234a29e6da80","maps/12-3194-1898.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3194-1899.bin":"078feedec3cd90550a22bc31873b9a883cecfe22a47294086ba4b15dc65a3160","maps/12-3194-1900.bin":"4ca9778700ac5005ee91a09de9e93974ddbc595ce971b8f38814bccdfeca41ef","maps/12-3194-1901.bin":"8bb5b441ee22d08d99c0fd8d214af8ee7ec0482d5983ba6d7607d00de0268869","maps/12-3194-1902.bin":"492fceaf8193894821d6c4b2629aba8b0511b6dc6af5144a19da5fce9682877f","maps/12-3195-1888.bin":"7e1c052e2967289e8948681f0f855197768773d7750d1a00c468b67d1afc00a2","maps/12-3195-1889.bin":"f4a6d7ada14313dc90a51ac1017036b1886dc46e1d3e84a9fa43afa206cfe95c","maps/12-3195-1890.bin":"fa918b194044b7db28d6839e04cb513407b2ef019af1331916bba6ecc9f3d8ed","maps/12-3195-1891.bin":"993473bf9e72cce6f348548a19f4b0e4b9a589b2e4bfb162950680e87079c547","maps/12-3195-1892.bin":"272c89761c47bfcead41e42810db70a8eb6ac89ea51bc9ed6138dbc2fbf53b45","maps/12-3195-1893.bin":"b877e86cdaacaec20860fa280b5d74b54df56e94ab095c7c3967e1a869b567a1","maps/12-3195-1894.bin":"fb3824f7e00374560046a547e2fc192a2ae7bba6e21ed43c3e83f73fd91e03eb","maps/12-3195-1895.bin":"533fb5f0a619b1cac86ce1da5e01fdc16241b93c5d31a23668e7a14b2fd782c4","maps/12-3195-1896.bin":"8214530ecae835a8bce4c026ee28bbd7f6dcd713d43ae4cf2c40eb55d7330a3a","maps/12-3195-1897.bin":"59e212f3686b7a022262e9afd5c57f18258eddaa8607c33ed14b49e7045e0e3a","maps/12-3195-1898.bin":"996d1c508d342fa8f741aeaf90b5733258dae1a566b13329f4c3fd9264cc51d2","maps/12-3195-1899.bin":"27381110aab78d7cea446f36c4c0c9f1fea3302986fe695ab3e1e0bd80807ffb","maps/12-3195-1900.bin":"c5623cfd4a70f03e3c1a6ac5dd969cdef4e08bddfd6abce59bea05b72a8565a7","maps/12-3195-1901.bin":"86370199703f939fc8c39ab0b0303e1b10ae87ecb3c2ff4871adf16cf2fdda45","maps/12-3195-1902.bin":"fd33b42fe5eecfb380342009f20b322074ca5d848151dd29929cf5374bba6c72","maps/12-3196-1888.bin":"be853280f78818650a0cf2d68c15e4ecac644116b4cd58bc6c8a8498a49208c2","maps/12-3196-1889.bin":"0b18a3f5374926692bbd6f0381ccbd451346ea51cfb185ac5aeedc462d7e701b","maps/12-3196-1890.bin":"147425df79630fb824c0d067e2c4afe90923259db59e441a7362135e9f8e0d76","maps/12-3196-1891.bin":"c673a469aa2854480fd6298c1316ae851d935befc4e3795d31fc77e29b83900c","maps/12-3196-1892.bin":"6fa74a39cddd412764caa7921d3367c5b4ef8de2ba58ac2273158ab2f224b424","maps/12-3196-1893.bin":"9c70960659198197ab7564b90af4be66bafeff3d3090b6d5a3268a3030458083","maps/12-3196-1894.bin":"cd7514be4060b3313ae809f3d2e27b411aa41bf98cb5bf679b0e216f23e21dde","maps/12-3196-1895.bin":"0ef96c1a696acc4c501591f485b9b751980e47cd4f4b5bdb4280607e7d323de7","maps/12-3196-1896.bin":"4232e3e8b2b063e853199ac8f422c3d63f83861911501dc1d60d0ca81716dd78","maps/12-3196-1897.bin":"8644ba44da4e75dec73d1ff98c698baeda4bd0962101e2672339213d6ce05e61","maps/12-3196-1898.bin":"c146b43bfeb70eae3f32925e41f9ff56b4ba81862e847149b3f817a2e48a699e","maps/12-3196-1899.bin":"8bff74ba59ff6d96e206a067b4c25a2a96b09c6f28e2c32897d959eeef779284","maps/12-3196-1900.bin":"d7630719742d3ce6c2492a037a2384a24be2ca9a75055f223e6e8ff1209c9e74","maps/12-3196-1901.bin":"3755414b9c4f6558de592bf0f0da7268a5a5edd5d746d789f5594770c0b14440","maps/12-3196-1902.bin":"b3e1df931336ecdcb4a7123576e696a2a2083ce13f511c649fb9dc81c6ea3bf8","maps/12-3197-1888.bin":"a3b1ce3eec9ee6542284803c66b84a8f11f13a025bee594493395f5b905b5f77","maps/12-3197-1889.bin":"9538cb93d7b158d06e45824bd3f0ed4c7f852353d3792b26932891f35fac4392","maps/12-3197-1890.bin":"2dd824fbd8e608c9d9bcb8315e6fa719550944f5837ec5db1a433f9d64d59536","maps/12-3197-1891.bin":"e6b39262ae7a721a5af1ae2f22f604d5db96d4d6feab8f7a6a872ad8059d1e64","maps/12-3197-1892.bin":"d402e25eaf22097a02123bdea2e133e1f8d9d976e52f0eb34d47cd644741d265","maps/12-3197-1893.bin":"a3faff064b7e82c3e64deb04724f6ac2eb5046f080d45a3360194f5c660fb361","maps/12-3197-1894.bin":"376164136ba56afc536d8d741c0f8737200c2e7217c689be472a703740528000","maps/12-3197-1895.bin":"b999b98012e582c701e2675158d5f8b882ba417e694c64955d1401d12423d12c","maps/12-3197-1896.bin":"321b95b42e8118011eb13a8b7ebad0eb51c55ac92ae6c98369c16a435442128a","maps/12-3197-1897.bin":"6096aa36519d733c2873d49a22d3f4065ab31582466efd9b55c6185aba758b29","maps/12-3197-1898.bin":"b18b2890f3c55a29821da988d19708d5744e8d47ca0249dd94790d059c400171","maps/12-3197-1899.bin":"f7ebf529bdfa9987b00906055b4e4987f796b572a5665be95e836e9fb7c5e1ae","maps/12-3197-1900.bin":"39a8440a9104319a42f888ebce23c0f70a5d8ccc75899e0466538b27c723c3b7","maps/12-3197-1901.bin":"ab4f20f88784189d1998e31636c1af7964aef034815dd953fc42cc0bd5f793b5","maps/12-3197-1902.bin":"1e630bec679d9bff9fdb0d99356bd7c1862f122d3bc3bc470f4ab993f7e5dd1e","maps/12-3198-1888.bin":"8bb103507f6634c3abd3b36c8297b7db4ae100b5001c6568669e7b75345274d4","maps/12-3198-1889.bin":"1ab0e6033d16378a99e501c20afbde1ca916ea3cd480778109516beeb68c97fc","maps/12-3198-1890.bin":"023a63b0e12527115f4dea9012cc2c8d132816e2fed5da6ccea14c4052486649","maps/12-3198-1891.bin":"fb9428c494eecf73c8e36613e86b0180095d209288c1f45051505207b557dbb3","maps/12-3198-1892.bin":"8b5227e6a8b0edd24b876848ee7e650fa4124ad61ac06e42d521404a4e2d7a43","maps/12-3198-1893.bin":"3ce439bc49cbd03a4147ee5fb64f9fa7dccad5c64526fd5b8df07128cefb7128","maps/12-3198-1894.bin":"ccf0ed7c10fe5a920a5af19f80bbb47fa7ba8e7298eb3c13f8427438c068e200","maps/12-3198-1895.bin":"f3408cee76aa4ca379b5d680e538bd63c32ff595633f3cd5505cdc057b6c922f","maps/12-3198-1896.bin":"95f5b43409c81c4f23e3c0727cf21aef1e2a6f4b73c98713b347d75bd2e3609e","maps/12-3198-1897.bin":"013e0b0be81646d12086c9826183337847430254981ed96c809b595d554d0299","maps/12-3198-1898.bin":"2429976f393231be65194561719f45b1ec1a7a5c2c8a81adf2f0b028489a9a37","maps/12-3198-1899.bin":"9420704ac6603e164d61607c93521a36a2bc0deb2a74fb8d5da0da54215048b7","maps/12-3198-1900.bin":"e116e35341c56ed16af02342ca165cb201de1ab78162c23afbaf33616037631f","maps/12-3198-1901.bin":"1c8952ca8606a9a7e68f885b73ef834682192f834ab66491858d0ac361427b77","maps/12-3198-1902.bin":"79718afefe61ee9df0de22b415df97a0287a5c87a86cff908562ec0f046fc278","maps/12-3199-1888.bin":"2027406cdeec22d13509aadfae0346b8fafc203ae74f9898ef8f913d1ced3c9c","maps/12-3199-1889.bin":"972d3560c28d5fc698dfbc3fa0be31e5126e8243a40f2de4a6bd2394365208d5","maps/12-3199-1890.bin":"7ed4db06c39ea7a71d616ac8bb3296fb39ee4f9d1e923dcebd551f5aa2fd87ae","maps/12-3199-1891.bin":"dfeb595ea33d28dac7eef1e455b84bbfd924762366aace5ebbcd01829c60f891","maps/12-3199-1892.bin":"ad8025ccfe546ee940e7c1a7a0ce486b23daac959e781dce9f9102e9234789e9","maps/12-3199-1893.bin":"a81273f8a534fc721333d4b0ebf39327601e018773888a07bdd56b62366a3b2f","maps/12-3199-1894.bin":"3eac1cace4947efd187a6b937cc047b797504108056b7c76165b28d8c198ba48","maps/12-3199-1895.bin":"c702a39f8b5255a67d1a0e92dcfa26ba80f07c876e8053f8e9258d90dbdde552","maps/12-3199-1896.bin":"f15b019ad587ac077eb84455f547824c9d22b7870f3aa851181961ab71fcffdb","maps/12-3199-1897.bin":"f916a74ade837b239836c8d86571754b42522fb8ba6699a6d85f8d5b0d870f0f","maps/12-3199-1898.bin":"8c8908f4152f7c38e4ed4e04198f3f9b95aff8788c14ef33de6286a29a4656cf","maps/12-3199-1899.bin":"0c5710fbbc0c68e28d0413a75c8ccfaaf1f66138110fe4fc81cd428db3f864f1","maps/12-3199-1900.bin":"df5c47133d4170b0ff0fee606d2aa7485228ef175b3acbab4d17efe9def72d06","maps/12-3199-1901.bin":"7aefb1c00549c1738b1dbc610a80f0bb8c4d58e65d8c34e9b271fe52afdbcfdd","maps/12-3199-1902.bin":"050b98ca9c8ad280bb1b38a8acbebb86fc609dc70a7c73f37efd55a0f70193a5","maps/8-199-118.bin":"3b8c67d427b117b2f0fafac72f7eef6b3ad4f40514dcb8ebf2f0aea4d7589e3a","maps/9-398-236.bin":"d33431aea209997808e7bb88b29a07d66a19d6dff534698e03037e0c768acba1","maps/9-398-237.bin":"1f706c526399e9708a81b0592fe7452364c11f06a7b37c0344bdaf7403348c89","maps/9-399-236.bin":"998211ac8adef9c6624132ef24246834c5daa93a18cd35f938f82d668b848796","maps/9-399-237.bin":"1f05215cb33018592b24510cbcd05f8ea3e76a47ce3dafeec51f24d2e93c0a3d","maps/moto-v1.bin":"82ec50583d09b4545f412432363cc6cf0b000ea613150496fe5098b99e3b1c1a","maps/names.bin":"f567f7ff1f7aa0f42c8654dfc1a3ca9707514c7352212a3e281a2f47d23f7176","maps/roads.bin":"ecfa857c7661a12f572b9730375a121a39b9dbb99dceb2abcacf713fc941f6c8"};
async function reusable(cache, url) {
  if (!cache) return;
  const file = url.slice(root.length);
  if (file.startsWith("assets/")) return cache.match(url, { ignoreVary: true });
  if (!mapHashes[file]) return;
  const hit = await cache.match(url, { ignoreVary: true });
  if (!hit) return;
  const bytes = await hit.clone().arrayBuffer();
  const digest = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
  if (digest === mapHashes[file]) return hit;
}
const index = new URL("index.html", root).href;
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      const queue = [...assets];
      const prior = (await caches.keys()).filter(
        (n) => n.startsWith("atlas-static-") && n !== cacheName,
      );
      const existing = prior.length
        ? await caches.open(prior[prior.length - 1])
        : null;
      const hasMapPack =
        existing &&
        (await existing.keys()).some(
          (r) => mapHashes[r.url.slice(root.length)],
        );
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          while (queue.length) {
            const url = queue.pop();
            const reused = await reusable(existing, url);
            // Keep previously saved tiles. New device-only copies need the shell first.
            if (!reused && mapHashes[url.slice(root.length)] && !hasMapPack)
              continue;
            const res =
              reused ||
              (await fetch(url, { credentials: "omit", cache: "no-cache" }));
            if (
              !res.ok ||
              res.redirected ||
              (url !== index &&
                res.headers.get("Content-Type")?.includes("text/html"))
            )
              throw Error("asset unavailable");
            await cache.put(url, res);
          }
        }),
      );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      await self.clients.claim();
      for (const name of await caches.keys())
        if (name.startsWith("atlas-static-") && name !== cacheName)
          await caches.delete(name);
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (
    req.mode === "navigate" &&
    [root, index].includes(u.origin + u.pathname)
  ) {
    e.respondWith(
      fetch(req).catch(async () => {
        const html = await (
          await caches.open(cacheName)
        ).match(index, { ignoreVary: true });
        if (!html) throw Error("offline unavailable");
        return new Response(
          (await html.text()).replace("<html ", "<html data-offline "),
          { headers: { "Content-Type": "text/html;charset=utf-8" } },
        );
      }),
    );
  } else if (assets.has(req.url) && req.url !== index) {
    e.respondWith(
      caches
        .open(cacheName)
        .then(
          async (c) => (await c.match(req, { ignoreVary: true })) || fetch(req),
        ),
    );
  }
});

// Only an explicit offline map save downloads the full region on a new device.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "save-maps" || !event.ports[0]) return;
  const port = event.ports[0];
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      const urls = Object.keys(mapHashes).map((f) => new URL(f, root).href);
      await Promise.all(
        Array.from({ length: 5 }, async () => {
          while (urls.length) {
            const url = urls.pop();
            if (await cache.match(url, { ignoreVary: true })) continue;
            const res = await fetch(url, {
              credentials: "omit",
              cache: "no-cache",
            });
            if (
              !res.ok ||
              res.redirected ||
              res.headers.get("Content-Type")?.includes("text/html")
            )
              throw Error();
            await cache.put(url, res);
          }
        }),
      );
    })().then(
      () => port.postMessage(true),
      () => port.postMessage(false),
    ),
  );
});

// Only public gallery image URLs sent by the active planner tab are eligible.
const shelf = "atlas-venue-photos-v1";
const galleries = new Map();
self.addEventListener("install", (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => {
  if (
    e.data?.type !== "venue-photos" ||
    !e.source?.id ||
    !Array.isArray(e.data.urls)
  )
    return;
  if (galleries.size >= 12) galleries.delete(galleries.keys().next().value);
  galleries.set(e.source.id, new Set(e.data.urls));
});
self.addEventListener("fetch", (e) => {
  const r = e.request; if(assets.has(r.url))return;
  if (r.method !== "GET" || r.destination !== "image" || r.mode !== "no-cors")
    return;
  const u = new URL(r.url);
  if (
    u.origin === location.origin
      ? !u.href.startsWith(self.registration.scope + "assets/")
      : u.protocol !== "https:"
  )
    return;
  if (u.hostname === "img.wongnai.com")
    u.pathname = u.pathname.replace("/p/256x256/", "/p/800x0/");
  const response = (async () => {
    const cache = await caches.open(shelf).catch(() => null);
    if (cache) {
      const hit = await cache
        .match(u.href, { ignoreVary: true })
        .catch(() => null);
      if (hit) return { image: hit };
      if (u.href !== r.url) {
        const thumb = await cache
          .match(r.url, { ignoreVary: true })
          .catch(() => null);
        if (thumb) return { image: thumb };
      }
    }
    const image = await fetch(r);
    if (!cache || !(image.ok || image.type === "opaque")) return { image };
    // Reuse the exact response, never fetch an extra image on mobile data.
    if (!galleries.has(e.clientId)) {
      const client = await self.clients.get(e.clientId).catch(() => null);
      client?.postMessage({ type: "request-venue-photos" });
    }
    if (!galleries.get(e.clientId)?.has(u.href)) return { image };
    const saved = cache.put(r.url, image.clone()).catch(() => {});
    return { image, saved };
  })();
  e.respondWith(response.then((x) => x.image));
  e.waitUntil(response.then((x) => x.saved).catch(() => {}));
});
