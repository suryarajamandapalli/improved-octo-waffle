import { T as TSS_SERVER_FUNCTION, g as getServerFnById, a as createServerFn } from "./server-Mcv-4MW1.js";
import { Cloudinary } from "@cloudinary/url-gen";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const CLOUD_NAME = "di6akznvb";
new Cloudinary({
  cloud: {
    cloudName: CLOUD_NAME
  }
});
function getOptimizedImageUrl(publicId, options) {
  if (!publicId) return "";
  if (publicId.startsWith("http://") || publicId.startsWith("https://")) {
    return publicId;
  }
  const params = ["f_auto", "q_auto"];
  if (options?.width) params.push(`w_${options.width}`);
  if (options?.height) params.push(`h_${options.height}`);
  if (options?.crop) params.push(`c_${options.crop}`);
  if (options?.quality) params.push(`q_${options.quality}`);
  const transformString = params.join(",");
  const cloud = "di6akznvb";
  return `https://res.cloudinary.com/${cloud}/image/upload/${transformString}/${publicId}`;
}
const uploadAssetServerFn = createServerFn({
  method: "POST"
}).inputValidator((d) => d).handler(createSsrRpc("c0d9375383aac28c3ec5b2b252be9926f6b827f6ff8b0278b92823a81764f8e8"));
export {
  getOptimizedImageUrl as g,
  uploadAssetServerFn as u
};
