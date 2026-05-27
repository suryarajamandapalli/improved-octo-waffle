import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server-Mcv-4MW1.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const CLOUD_NAME = "di6akznvb";
const uploadAssetServerFn_createServerFn_handler = createServerRpc({
  id: "c0d9375383aac28c3ec5b2b252be9926f6b827f6ff8b0278b92823a81764f8e8",
  name: "uploadAssetServerFn",
  filename: "src/lib/cloudinary.ts"
}, (opts) => uploadAssetServerFn.__executeServer(opts));
const uploadAssetServerFn = createServerFn({
  method: "POST"
}).inputValidator((d) => d).handler(uploadAssetServerFn_createServerFn_handler, async ({
  data
}) => {
  const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME || CLOUD_NAME;
  const apiKey = process.env.VITE_CLOUDINARY_API_KEY || "416568366319934";
  const apiSecret = process.env.VITE_CLOUDINARY_API_SECRET || "GiTf5EZPmJoJE1FuqvU49zL4mzE";
  const timestamp = Math.round(Date.now() / 1e3).toString();
  const folder = "gurmitraa";
  const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(paramsToSign);
  const hashBuffer = await crypto.subtle.digest("SHA-1", dataBuffer);
  const signature = Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  const formData = new FormData();
  formData.append("file", data.fileBase64);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("folder", folder);
  formData.append("signature", signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Cloudinary upload failed: ${errorText}`);
  }
  const result = await response.json();
  return result;
});
export {
  uploadAssetServerFn_createServerFn_handler
};
