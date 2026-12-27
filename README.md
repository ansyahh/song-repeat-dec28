# song-repeat-dec28

[![make.fun competition](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![make.fun rank](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/ansyahh/song-repeat-dec28/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![make.fun reward](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/ansyahh/song-repeat-dec28/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)

Entry for the [make.fun](https://make.fun) bounty
**"The Song on Repeat in Your Headphones the Longest"**
(`u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63`).

`main.ts` (Node 22, standard library only) writes one line — the song kept on
repeat in headphones the longest, plus the concrete second and lyric that
keeps the replay button pressed — to `/output/entry.txt` as UTF-8. It
validates the 1–200 character single-line limit, creates `/output` if needed,
and reads the file back to verify the written bytes match exactly.

Run it with:

```sh
node main.ts
```

Running it twice produces byte-identical output.
