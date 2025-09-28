import NodeCache from "node-cache";
const cache = new NodeCache({ stdTTL: 300 }); 

export const cacheGet = (key) => cache.get(key);
export const cacheSet = (key, value) => cache.set(key, value);
