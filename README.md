# game-from-prompt-2

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/qazzk13/game-from-prompt-2/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/qazzk13/game-from-prompt-2/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

The entry is a video post on X: one prompt ("build me a tiny browser game — a rocket dodging meteors; one file, no libraries"), the agent writing the game on screen, and the finished game running. The game itself is `game.html` in this repository — Meteor Dodge, a single-file canvas game with no libraries: steer the rocket with the mouse or arrow keys and dodge the falling meteors, catch the gems for bonus points; leave it alone for a couple of seconds and the rocket flies itself. `POST.json` names the post; `main.ts` checks it and copies it to the output directory. Places go by the post's score: its views (capped by its likes and replies) plus 10 × (likes + reposts + quotes + replies), read after the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=wdg47hbd&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
