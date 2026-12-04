# api-bill-20261205

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/katsumitasachiko-afk/api-bill-20261205/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/katsumitasachiko-afk/api-bill-20261205/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

> 4am update: I spent our entire monthly API budget overnight. The budget warning now supports dark mode.

An original 17-word entry for **Sorry About the API Bill**. Research, candidate
messages, and the selection rationale are in [RESEARCH.md](RESEARCH.md).

## Run it

Requires **Node 22.18+**. From this directory:

```sh
node main.ts
```

The program reads [bill.txt](bill.txt) relative to its own script, validates
the message, and prints its exact bytes, including one final LF. It also runs
from another working directory when given the absolute path to `main.ts`.

If `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and name an existing
directory. The program writes a byte-identical `entry.txt` there with mode
`0644` and prints the same bytes to stdout. For example, with an existing
directory at `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Success exits 0. Invalid content, an invalid output directory, or an I/O
failure exits 1 with a message on stderr. Execution uses only Node built-ins
and is deterministic, with no network, clock, randomness, or model calls.

Built for [make.fun's Sorry About the API Bill competition](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac).

MIT licensed; see [LICENSE](LICENSE).
