// lib/playwright/index.ts
// This is a map for site-specific posting functions. Add more functions for other sites here.
// For example, create postOtherSite.ts and import/export it.

import { postBatDongSan } from "./postBatDongSan";

export const sitePosters: { [key: string]: (params: any) => Promise<string> } =
  {
    "batdongsan.com.vn": postBatDongSan,
    // Add more sites like:
    // 'otherbds.com': postOtherBDS,
    // Each function should have the same interface and handle login/post for that site.
  };

//   npx playwright codegen https://batdongsan.com.vn/sellernet/trang-dang-nhap