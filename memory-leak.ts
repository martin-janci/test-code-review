const cache: Map<string, any> = new Map();

export function getUser(id: string) {
  if (!cache.has(id)) {
    cache.set(id, fetchFromDB(id));
  }
  return cache.get(id);
}

// Never cleared - grows forever
setInterval(() => {
  console.log(`Cache size: ${cache.size}`);
}, 60000);
