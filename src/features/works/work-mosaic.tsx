import type { CSSProperties } from "react";

import styles from "./works.module.css";

// The reference grids overlap briefly so each pattern can fade into the next.
const frames = [
  {
    columns: 16, rows: 11, delay: 0, duration: 290,
    tiles: [
      "1na0elv31hiv02hh",
      "980ayo4jpx08l0fx",
      "6wety1rvh8d9zzk4",
      "3lcqef9zku0grz0v",
      "ibjwf47w18fudmyo",
      "g6ax3dsvzn65ybzr",
      "ylvpffskvthl2pzn",
      "l80vpo4mmavrazoh",
      "3dk02egq3zk3ymfm",
      "nkm7bhij0z3uxb6b",
      "kc09zsy4rr0sina3",
    ],
  },
  {
    columns: 16, rows: 10, delay: 170, duration: 290,
    tiles: [
      "brq0l8o6buib5rhu",
      "u26ls1zx7jtc47am",
      "p74rtg037ojbznwx",
      "0szn56q74qu6pb0i",
      "zyn5qxvt002e2t60",
      "a8lt9rpos9cl1aqs",
      "oc1joz99w0bjz926",
      "rh9jhqga5lh3fwzp",
      "c3upcuj01i3x2i5q",
      "ed0lzvw9vo0wdi64",
    ],
  },
  {
    columns: 15, rows: 10, delay: 340, duration: 290,
    tiles: [
      "9naiozya1dqjsyk",
      "2boxzqei3sy4jnq",
      "trwr5v2cbdiuxgy",
      "5xf5b50g8slvz1p",
      "pwzgjzi0j4nxk40",
      "3q3e69xmgyuzi6k",
      "gzfdboa0qoc2lg7",
      "dzvx3cxs3aodwgr",
      "6j3iw0fmid8za1i",
      "gt9fsd6yk9l0v3a",
    ],
  },
  {
    columns: 14, rows: 10, delay: 510, duration: 520,
    tiles: [
      "u3qjlr8chl30fg",
      "utvtsgfsuu19an",
      "yc0zyb62p7eqjx",
      "6yybzlo70iz0vo",
      "vinzh2p16qclf9",
      "1l1vruidwa2zz9",
      "3lyslr2h0kromc",
      "lwsravajklpg6g",
      "oss5vik046p4v6",
      "nmax1bgfo6jy2e",
    ],
  },
];

export function WorkMosaic({ clear }: { clear: boolean }) {
  return (
    <span
      className={clear ? `${styles.mosaic} ${styles.clearing}` : styles.mosaic}
      aria-hidden="true"
    >
      {frames.map(({ columns, rows, delay, duration, tiles }) => (
        <span key={delay} className={styles.mosaicFrame} style={{
          "--columns": columns, "--rows": rows, "--delay": `${delay}ms`, "--duration": `${duration}ms`,
        } as CSSProperties}>
          {Array.from(tiles.join(""), (tile, index) => (
            <span key={index} style={{ opacity: parseInt(tile, 36) / 35 }} />
          ))}
        </span>
      ))}
    </span>
  );
}
