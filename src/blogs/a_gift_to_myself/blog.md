---
title: A Gift to Myself
description: Merry Christmas! In the spirit of the holidays, I've decided to gift myself a new website
date: 2026-12-25
tags: [meta, svelte]
draft: false
---

My old website from high school was _quite_ bad, and my last attempt at a redesign relied heavily on using LLMs to convert the React code into Svelte, without actually making something that was better. This Christmas Day, I came to a conclusion: it's time to make a good-looking website that I can be proud of!

## Development

:::note
I'm about to yap about programming. If you are unfamiliar with software development and/or you don't care about it, you can skip this section.
:::

Making this website required programming; luckily, programming is fun! This is a statement of fact, and not subjective at all.

I don't think the development process was particularly hard or technical, but I'd still like to write about it.

### Tech stack

In order to create any software project -- such as a website -- the first step is to decide on a tech stack. One can easily find this step overwhelming, similar to creating a character in Baldur's Gate 3, or getting out of bed on a weekend; for me it was relaxingly simple: I'm quite familiar with [Svelte](https://svelte.dev/), and I forgot [Astro](https://astro.build/) existed.

Had I remembered that Astro existed, this could've been a much harder choice. I like Astro a lot, and it's probably better than Svelte when making a static website.

### AI

Programming used to be so cool. I remember when it was all about looking up "how to center a div" on Google and copy-pasting an answer from Stack Overflow -- hoping it worked. Smashing your head against a wall was a part of the experience, and that's why I loved it.

In the modern day, this has all changed. Since the release of GPT-3.5, AI has increasingly become a massive part of how people make software. It's getting better at it too. Just one example that blew me away: Claude Code can now take screenshots of its work as it goes in order to build context on the UX, something it was still awful at just a month before I wrote this blog.

:::figure[Claude Code taking a screenshot (it was asked to take this one, but it does this on its own :P).](id=fig:claude_screenshot)
![Claude Code taking a screenshot](./claude_screenshot.png)
:::

I will not be taking that lying down! At least not for a passion project like this one. Yes, I use LLM tools for development, and I think they can have a lot of use cases. However, I enjoy software development; it's been my passion forever, so if I can find time to do it, I will.

### Blog system

Pretty simple stuff. I grab blogs from a folder and compile them. Every blog gets its own folder with a `blog.md` and whatever images it needs, and the folder's name becomes the URL. If you checked your address bar, you'd see that this one lives in `blog/a_gift_to_myself`.

The compiling is done with [mdsvex](https://mdsvex.pngwn.io), a preprocessor that turns markdown into Svelte components. It's nice to work with, and its docs are well written, which is all I could ever ask for.

## Design

This website is about me and was heavily influenced by things that I care about. I drew most of my inspiration from growing up as a programmer, and my dear OC: Cocowhal.

### Style

As a programmer, I've gotten used to looking at a specific kind of font for hours on end: monospace. If you want to get technical, it was Consolas, and it's been Droid Sans Mono since I switched to Linux. But for this website I'm using Geist Mono, which we use at [init](https://init.kth.it).

You might also have noticed that the font changed when you opened this blog. The blogs are styled to look like scientific papers, with numbered sections, numbered figures and indented paragraphs, so the blogs use _Source Serif 4_ instead. The reasoning for this style choice is the LaTeX trauma I got because I decided to do engineering.

### Origin of the Cocowhal

According to the image metadata, the Cocowhal was first created on Sunday, 8 November 2020 at 12:40. I drew it in Photoshop back in high school after I asked some friends to name two things I would mush together into one drawing. One said "coconut" and the other said "narwhal" and *BOOM*, my online persona was born.

:::figure[The original Cocowhal.jpg made back in 2020.](id=fig:cocowhal)
![The Cocowhal](./Cocowhal.jpg)
:::

Since then, Cocowhal has been my profile picture everywhere, from social media to my actual CV. It's been nice to have something of my own that represents me, so of course I'd make my website all about it!

### Art and colors

You can probably see that the website is brown, but did you know the text is the exact same color as the Cocowhal? That's right, in the dark theme it's the same as the main body, whilst in light mode it's the same color as its shadow.

The logo in the header and tab is a cutout of the Cocowhal's horn, and it has the same color as the text. Not very flashy, but I think it looks great.

As for the background, well, they're also coconut themed! The light background I call _coconut cream_, and the dark background color is called _coconut husk_. These aren't their official names _per se_, but I like to think it makes the website look tastier.

## Conclusions

I'm happy! I actually think this site looks good and it will be fun to build on it. This was a very good Christmas gift, thank you to me!

### TBA

There are a few things that I wanted to do, but couldn't due to wanting to get this done before Christmas was over.

- I want a sort of _currently doing this_ section, probably in the header. But I'm not totally convinced about having whatever I'm doing on the internet for everyone to see...
- Art, and lots of it. I really just like drawing, and it would breathe life into the website.
- RSS support. Even though I highly doubt that anyone would subscribe to my blog, it would be cool!

### Would I do it again?

Hopefully not, but making this only took an afternoon. I might remake it in Astro, now that I remember it. We'll see if it remains static after I add some more features.
