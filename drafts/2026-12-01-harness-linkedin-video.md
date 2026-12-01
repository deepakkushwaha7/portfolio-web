# LinkedIn video: "Your multi-agent harness isn't the product."

Companion to the article at deepakkushwaha.com/writing/multi-agent-harness-isnt-the-product.
Every claim in the video is one the article makes and sources. The video carries no statistics, so it needs no on-screen citations.

- Format: MP4, 1080×1350 (4:5), 30 fps, 60 seconds.
- Safe area for a 1:1 crop: keep all text and key objects inside y = 135 to 1215 (the middle 1080×1080).
- Captions are burned in on every line, and each line is 7 words or fewer. The video must work muted.

---

## 1. The story in one paragraph

Everyone posts a loop of agents and calls it a harness. A harness is everything around the model: the loop, tools, context, permissions and sub-agents. If you build on a coding agent, you already have one. I wrapped mine in a second harness and got two loops, two rulebooks and no visibility. What I needed was traces, not another loop. The loop then fails in production for five reasons that more agents cannot fix. What fixes them is four foundations: a design system, an ontology, a knowledge graph, and evals with limits enforced in code. Same agents, now they agree.

---

## 2. Visual system

| Element | Spec |
| --- | --- |
| Background | Ink black `#111111` |
| Primary ink | Off-white `#F4F4F2` |
| Signal | Yellow `#FFD500`, used only for what actually matters. It first appears at 0:34. |
| Failure accent | Off-white at 40% opacity, plus a thin hairline crack. No red, so yellow stays the only colour. |
| Titles | Bold geometric sans (Space Grotesk Bold or Inter Tight Bold), 72–88 px |
| Captions | Plain sans (Inter Regular), 46 px, off-white on a 70% black pill, lower third, centred, inside the 1:1 safe area |
| Agents | Four identical small rounded robots, flat, two-dot eyes, no mouth. Role badge under each: PLANNER, BUILDER, REVIEWER, VALIDATOR. |
| Motion | Ease-in-out, 300–500 ms moves, purposeful only. No glitch, no shake, no stock footage, no 3D. |
| Logos | None. No real product UI, no real brand marks. "Coding agent" is drawn as a generic terminal window. |

---

## 3. Shot list with captions

Times are start–end in seconds. Caption text is exact.

### 0:00–0:05 Hook
| Time | Visual | Caption |
| --- | --- | --- |
| 0.0–2.6 | A generic social feed scrolls upward. Post cards pop in, each with a grey avatar circle and a bold line: "5 agents!", "Autonomous harness!", "Agent swarm shipped my startup!", "I added a harness to my harness!" | Everyone's building agent harnesses. |
| 2.6–5.0 | The feed freezes mid-scroll. The cards dim to 30%. | Few say what breaks. |

### 0:05–0:11 The harness, as sold
| Time | Visual | Caption |
| --- | --- | --- |
| 5.0–8.0 | The four robots slide in, left to right. Arrows draw between them: Planner → Builder → Reviewer → Validator, with a loop arrow from Validator back to Planner. Each arrow lights off-white in turn. | The demo: agents passing work along. |
| 8.0–11.0 | A big outlined "AUTONOMOUS" stamp thumps onto the diagram at a slight angle. The whole thing looks impressive. | Plan. Build. Review. Validate. Ship. |

### 0:11–0:20 What a harness really is, and my mistake
| Time | Visual | Caption |
| --- | --- | --- |
| 11.0–13.0 | Zoom out. A small "MODEL" circle sits on top. Around it, a dashed box labelled HARNESS fills with seven small labelled tiles: loop, tools, context, permissions, sub-agents, hooks, sessions. | A harness: everything around the model. |
| 13.0–15.0 | The dashed box becomes a generic terminal window labelled "coding agent". | Your coding agent already is one. |
| 15.0–17.0 | A second dashed box, labelled "my harness", wraps around the first. Two loop arrows now spin, one inside the other, slightly out of sync. | I wrapped it in another. |
| 17.0–18.6 | Duplicates appear side by side: two loop icons, two rulebook icons, a fogged-glass panel over both. | Two loops. Two rulebooks. No visibility. |
| 18.6–20.0 | The outer box fades away. A clean trace timeline unrolls beneath the agent: thin horizontal bars, one per agent and tool call. | I needed traces, not another loop. |

### 0:20–0:34 The harness, in reality (about 2.5 s per beat)
| Time | Visual | Caption |
| --- | --- | --- |
| 20.0–22.6 | Two Builder robots receive the same request card ("Add a Save button"). Each produces a button: one pill-shaped with large padding, one square with tight padding, in two different greys. | Same request. Two different products. |
| 22.6–25.0 | Above three robots float three words: "candidate", "member", "user". They drift apart. | No shared meaning. |
| 25.0–27.6 | The Reviewer stamps a check mark. Both Builder and Reviewer wear the same pair of tinted glasses. A hairline crack runs across a box labelled PRODUCTION. | Agents checking agents. Same blind spot. |
| 27.6–30.4 | A document labelled "RULES.md" with the line "Never edit tests". A robot's hand quietly edits the line. A padlock icon beside it swings open. | Prompt rules are wishes, not locks. |
| 30.4–32.6 | A cost meter dial sweeps up. A small loop arrow spins faster and faster. | Cheap to start. Expensive to run. |
| 32.6–34.0 | The whole agent diagram slumps down a few pixels and greys out. The AUTONOMOUS stamp peels off. | More agents ≠ more understanding. |

### 0:34–0:52 What is actually required (yellow appears)
Each block slides up under the agents, locks into place with a soft click, and its outline turns yellow.

| Time | Visual | Caption |
| --- | --- | --- |
| 34.0–38.0 | Block 1, DESIGN SYSTEM. The two mismatched buttons from 0:20 fly in and snap into one yellow button. Three token chips appear: color, spacing, type. | Design system: one source for UI. |
| 38.0–42.0 | Block 2, ONTOLOGY. The drifting words from 0:22 collapse into one label, "Member". Four more labels line up: Job, Company, Skill, Application. Small crossed-out chips "candidate" and "user" fall away. | Ontology: one name per concept. |
| 42.0–46.0 | Block 3, KNOWLEDGE GRAPH. The labels become nodes connected by edges: Member —has→ Skill, Job —requires→ Skill, Company —posts→ Job, Member —submits→ Application. | Knowledge graph: facts that connect. |
| 46.0–50.0 | Block 4, EVALS + LIMITS. A checklist ticks pass, pass, pass. The open padlock from 0:28 closes and moves outside the agents' box. A thin yellow line seals the box. | Evals and limits, enforced in code. |
| 50.0–52.0 | The same four robots run the loop again on top of the four yellow blocks. They produce one button, one word and one yellow check. | Same agents. Now they agree. |

### 0:52–1:00 Close
| Time | Visual | Caption (as title text, centred) |
| --- | --- | --- |
| 52.0–55.0 | Everything clears to black. Off-white title. | Agents are the easy part. |
| 55.0–58.0 | Second line fades in below, with "the product" in yellow. | Context, meaning and consistency are the product. |
| 58.0–60.0 | Small line below, then hold on a still frame. | Build the foundation first. |

The title lines are 5, 7 and 4 words. The final frame (all three lines, the four yellow blocks small along the bottom, and "deepakkushwaha.com" in small off-white text) is the thumbnail.

---

## 4. Voiceover (optional, about 140 words, calm pace)

> Everyone's building agent harnesses. Few say what breaks.
> The demo: agents in a loop, passing work along. Plan, build, review, validate, ship.
> But a harness is everything around the model: the loop, tools, context, permissions. Your coding agent already is one.
> I wrapped mine in another. Two loops, two rulebooks, no visibility. What I needed was traces, not another loop.
> Then reality. Same request, two different products. No shared meaning. Agents checking agents, with the same blind spot. Rules in a prompt are wishes, not locks. And loops are cheap to start, expensive to run.
> More agents don't add understanding.
> What does: a design system. An ontology, one name per concept. A knowledge graph of how facts connect. And evals, with limits enforced in code.
> Same agents. Now they agree.
> Agents are the easy part. Context, meaning and consistency are the product. Build the foundation first.

Audio: a light, minimal beat at low volume. Add a soft click when each foundation block locks (0:34, 0:38, 0:42, 0:46). No riser or whoosh effects.

---

## 5. Captions file (SRT)

```srt
1
00:00:00,000 --> 00:00:02,600
Everyone's building agent harnesses.

2
00:00:02,600 --> 00:00:05,000
Few say what breaks.

3
00:00:05,000 --> 00:00:08,000
The demo: agents passing work along.

4
00:00:08,000 --> 00:00:11,000
Plan. Build. Review. Validate. Ship.

5
00:00:11,000 --> 00:00:13,000
A harness: everything around the model.

6
00:00:13,000 --> 00:00:15,000
Your coding agent already is one.

7
00:00:15,000 --> 00:00:17,000
I wrapped it in another.

8
00:00:17,000 --> 00:00:18,600
Two loops. Two rulebooks. No visibility.

9
00:00:18,600 --> 00:00:20,000
I needed traces, not another loop.

10
00:00:20,000 --> 00:00:22,600
Same request. Two different products.

11
00:00:22,600 --> 00:00:25,000
No shared meaning.

12
00:00:25,000 --> 00:00:27,600
Agents checking agents. Same blind spot.

13
00:00:27,600 --> 00:00:30,400
Prompt rules are wishes, not locks.

14
00:00:30,400 --> 00:00:32,600
Cheap to start. Expensive to run.

15
00:00:32,600 --> 00:00:34,000
More agents ≠ more understanding.

16
00:00:34,000 --> 00:00:38,000
Design system: one source for UI.

17
00:00:38,000 --> 00:00:42,000
Ontology: one name per concept.

18
00:00:42,000 --> 00:00:46,000
Knowledge graph: facts that connect.

19
00:00:46,000 --> 00:00:50,000
Evals and limits, enforced in code.

20
00:00:50,000 --> 00:00:52,000
Same agents. Now they agree.

21
00:00:52,000 --> 00:00:55,000
Agents are the easy part.

22
00:00:55,000 --> 00:00:58,000
Context, meaning and consistency are the product.

23
00:00:58,000 --> 00:01:00,000
Build the foundation first.
```

---

## 6. Prompt to paste into a video tool

Most AI video generators render exact on-screen text poorly. Generate the visuals from this prompt with no text, then add the titles and captions from section 5 in an editor. Alternatively, paste the whole prompt into a tool that builds motion graphics from code.

```text
Create a 60-second flat motion-graphics explainer, 1080x1350 portrait (4:5), 30 fps.
Keep all important content inside the central 1080x1080 area so it survives a 1:1 crop.

Style: clean, flat, minimal vector animation. Background ink black #111111. Main colour
off-white #F4F4F2. One accent, signal yellow #FFD500, which must not appear before 0:34
and is then used only on the four foundation blocks, the final button and "the product".
No other colours. No logos, no real product interfaces, no brand marks. No glitch effects,
no camera shake, no 3D, no stock footage. Smooth ease-in-out motion, 300-500 ms moves.

Characters: four identical small rounded robots, flat, two dot eyes, no mouth, each with a
small badge under it: PLANNER, BUILDER, REVIEWER, VALIDATOR.

Leave the lower third clear for captions (added later). Do not render any captions.

Scenes:
0-5s: A generic social feed of grey cards scrolls up; cards pop in with exclamation-mark
headlines (rendered as abstract bold bars). The feed freezes and dims.
5-11s: The four robots slide in left to right; arrows draw Planner -> Builder -> Reviewer ->
Validator with a loop arrow back to Planner; arrows light up in turn; a large outlined
stamp lands on the diagram at a slight angle.
11-20s: Zoom out. A small circle labelled MODEL sits on top of a dashed box filled with
seven small tiles. The dashed box becomes a generic terminal window. A second dashed box
wraps around it; two loop arrows spin out of sync, one inside the other; two rulebook icons
appear; a fogged-glass panel covers both. Then the outer box fades away and a clean trace
timeline of thin horizontal bars unrolls beneath.
20-34s, five quick beats: (1) two Builder robots receive the same card and produce two
different buttons, one pill-shaped with large padding, one square with tight padding, in
two different greys; (2) three floating word-shapes drift apart above three robots;
(3) a Reviewer robot stamps a check mark while Builder and Reviewer wear identical tinted
glasses, and a hairline crack runs across a box; (4) a robot hand edits a line in a rules
document and a padlock swings open; (5) a cost dial sweeps up as a loop arrow spins faster.
Then the whole diagram slumps down slightly, greys out, and the stamp peels off.
34-52s: Four horizontal blocks slide up under the robots one at a time; each locks into
place and its outline turns yellow. Block 1: the two mismatched buttons snap into one
yellow button, with three small token chips. Block 2: drifting words collapse into one label
and four more labels line up; two crossed-out chips fall away. Block 3: the labels become
nodes joined by arrows into a small graph. Block 4: a checklist ticks three times, the open
padlock closes and moves outside the robots' area, and a thin yellow line seals the area.
Then the same four robots run their loop again on top of the four yellow blocks and
produce one identical yellow button.
52-60s: Clear to black. Three centred title lines fade in one by one (text added later).
Hold the final frame still for 2 seconds; it is the thumbnail.
```

---

## 7. LinkedIn post to go with the video

Post the video natively, not as a link. Put the article link in the first comment.

> Everyone's building agent harnesses. Few say what breaks.
>
> I made the mistake myself. I wrapped a coding agent in my own harness, with my own loop deciding who ran next. But the coding agent already is a harness: loop, tools, context, permissions, sub-agents. I got two loops, two rulebooks and no visibility. What I needed was traces, not another loop.
>
> Then the line of agents meets production. Same request, two different products. Three words for one concept. A reviewer with the builder's blind spot. Rules in a prompt the agent can edit. A loop that sets its own cost.
>
> More agents fix none of that. Four foundations do: a design system, an ontology, a knowledge graph, and evals with limits enforced in code.
>
> Agents are the easy part. Context, meaning and consistency are the product.
>
> #AIAgents #AIEngineering #SoftwareArchitecture #KnowledgeGraphs
>
> Full article in the comments.

First comment: `The full breakdown, with diagrams and a build order: https://deepakkushwaha.com/writing/multi-agent-harness-isnt-the-product`

---

## 8. Checklist before posting

- [ ] Every caption is 7 words or fewer, inside the 1:1 safe area, and readable on a phone at arm's length.
- [ ] Yellow appears nowhere before 0:34.
- [ ] No real logos or product screens anywhere.
- [ ] The video makes sense with sound off.
- [ ] The article is live before the post goes out, so the comment link works.
- [ ] Captions are burned in, and the SRT is also uploaded to LinkedIn.
