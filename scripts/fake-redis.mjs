/**
 * An in-memory stand-in for the Upstash Redis commands the API uses, for tests and the browser
 * test of the live leaderboards. Expiry is ignored.
 */
export function fakeRedis(token = 'fake-token') {
  const kv = new Map();
  const hashes = new Map();
  const zsets = new Map();
  const sets = new Map();
  const lists = new Map();
  const z = (k) => (zsets.has(k) ? zsets.get(k) : zsets.set(k, new Map()).get(k));
  const set = (k) => (sets.has(k) ? sets.get(k) : sets.set(k, new Set()).get(k));
  const list = (k) => (lists.has(k) ? lists.get(k) : lists.set(k, []).get(k));
  // Redis orders equal scores by member; reversed for ZREVRANGE / ZREVRANK.
  const sorted = (k) => [...z(k).entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : 0));
  const run = ([cmd, key, ...a]) => {
    switch (cmd) {
      case 'GET':
        return kv.get(key) ?? null;
      case 'SET': {
        if (a.includes('NX') && kv.has(key)) return null;
        kv.set(key, a[0]);
        return 'OK';
      }
      case 'DEL':
        return Number(kv.delete(key) || hashes.delete(key) || sets.delete(key) || zsets.delete(key) || lists.delete(key));
      case 'EXPIRE':
        return 1;
      case 'INCR':
      case 'INCRBY': {
        const v = (Number(kv.get(key)) || 0) + (cmd === 'INCR' ? 1 : Number(a[0]));
        kv.set(key, String(v));
        return v;
      }
      case 'HSET': {
        const h = hashes.get(key) ?? new Map();
        for (let i = 0; i < a.length; i += 2) h.set(a[i], a[i + 1]);
        hashes.set(key, h);
        return 1;
      }
      case 'HINCRBY': {
        const h = hashes.get(key) ?? new Map();
        const v = (Number(h.get(a[0])) || 0) + Number(a[1]);
        h.set(a[0], String(v));
        hashes.set(key, h);
        return v;
      }
      case 'HGETALL': {
        const h = hashes.get(key);
        return h ? [...h.entries()].flat() : [];
      }
      case 'HDEL': {
        const h = hashes.get(key);
        let n = 0;
        for (const f of a) if (h?.delete(f)) n++;
        return n;
      }
      case 'RPUSH':
        list(key).push(...a);
        return list(key).length;
      case 'LLEN':
        return list(key).length;
      case 'HMGET':
        return a.map((f) => hashes.get(key)?.get(f) ?? null);
      case 'ZADD': {
        const gt = a[0] === 'GT';
        const [score, member] = gt ? a.slice(1) : a;
        const cur = z(key).get(member);
        if (gt && cur !== undefined && cur >= Number(score)) return 0;
        z(key).set(member, Number(score));
        return cur === undefined ? 1 : 0;
      }
      case 'ZINCRBY': {
        const v = (z(key).get(a[1]) ?? 0) + Number(a[0]);
        z(key).set(a[1], v);
        return String(v);
      }
      case 'ZRANGEBYSCORE':
        return [...z(key).entries()].filter(([, sc]) => sc >= Number(a[0]) && sc <= Number(a[1])).sort((x, y) => x[1] - y[1]).map(([m]) => m);
      case 'ZREM':
        return Number(z(key).delete(a[0]));
      case 'ZCARD':
        return z(key).size;
      case 'ZSCORE':
        return z(key).has(a[0]) ? String(z(key).get(a[0])) : null;
      case 'ZREVRANK': {
        const i = sorted(key).findIndex(([m]) => m === a[0]);
        return i < 0 ? null : i;
      }
      case 'ZCOUNT': {
        const lo = a[0] === '-inf' ? -Infinity : Number(a[0]);
        const hi = a[1] === '+inf' ? Infinity : Number(a[1]);
        return [...z(key).values()].filter((sc) => sc >= lo && sc <= hi).length;
      }
      case 'ZREVRANGE':
        return sorted(key)
          .slice(Number(a[0]), Number(a[1]) < 0 ? sorted(key).length + Number(a[1]) + 1 : Number(a[1]) + 1)
          .flatMap(([m, s]) => (a.includes('WITHSCORES') ? [m, String(s)] : [m]));
      case 'SADD': {
        let n = 0;
        for (const m of a) if (!set(key).has(m)) (set(key).add(m), n++);
        return n;
      }
      case 'SISMEMBER':
        return set(key).has(a[0]) ? 1 : 0;
      case 'SCARD':
        return set(key).size;
      case 'SMEMBERS':
        return [...set(key)];
      case 'SREM':
        return Number(set(key).delete(a[0]));
      case 'LPUSH':
        list(key).unshift(...a.reverse());
        return list(key).length;
      case 'LTRIM': {
        // Negative indexes count from the end, as in Redis.
        const l = list(key);
        const norm = (i) => (i < 0 ? Math.max(0, l.length + i) : i);
        lists.set(key, l.slice(norm(Number(a[0])), norm(Number(a[1])) + 1));
        return 'OK';
      }
      case 'LRANGE': {
        const l = list(key);
        const norm = (i) => (i < 0 ? l.length + i : i);
        return l.slice(norm(Number(a[0])), norm(Number(a[1])) + 1);
      }
      default:
        throw new Error('unsupported ' + cmd);
    }
  };
  return { token, pipeline: async (cmds) => cmds.map(run), kv, hashes, zsets, sets, lists };
}
