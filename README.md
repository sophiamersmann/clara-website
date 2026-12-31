# clara-website

A personal academic website for Clara Beispiel, built with [Astro](https://astro.build) as plain static HTML. All text lives in files under `content/`, so you can edit it without touching code.

## Run it locally

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:4321. The page reloads when you save a file.

To build and look at the finished site:

```sh
npm run build
npm run preview
```

`npm run build` writes the site to `dist/` and checks every content file. `npm run check` checks types and templates without building.

## Edit content in the browser

The content files can be edited through forms in [Pages CMS](https://pagescms.org), configured in `.pages.yml`. Saving a form commits the change to the GitHub repository. Once the repository is connected to a host such as Vercel, each commit rebuilds the site.

To set it up:

1. Push this repository to GitHub. A private repository works.
2. Sign in at Pages CMS with GitHub and install its GitHub app on the repository.
3. Open the repository in Pages CMS. Profile, News, Publications, Queere Geschichte(n), Legal notice and Privacy appear in the menu.
4. To let someone edit who has no GitHub account, invite them by email under the repository's collaborators in Pages CMS.

The forms show every news field for every kind, so each field says which kinds use it. If a saved change breaks a rule below, the build fails and the previous version of the site stays online.

When you add a field to a content file, add it to `.pages.yml` too. Pages CMS rewrites a file from the fields it knows, so a field missing there is removed on the next save.

## Where content lives

| File | What it holds |
| --- | --- |
| `content/profile.json` | Name, lede, photo, contact details |
| `content/about.md` | The About text on the About page |
| `content/publications.json` | The Publications page |
| `content/news.json` | The News page and the latest three items on the About page |
| `content/geschichten/*.md` | One file per story under Queere Geschichte(n). The file name is the URL. |
| `content/legal-notice.md` | Body text of the Legal notice page. Name and address come from `profile.json`. |
| `content/privacy.md` | Body text of the Privacy page |
| `content/queere-geschichten.md` | Intro at the top of Queere Geschichte(n): text, cover image, link |
| `public/images/` | Uploaded images, such as the book cover |

Dates are written `YYYY-MM-DD`. Each `id` is unique within its file and uses lowercase letters, digits, and hyphens.

## Edit the profile

`content/profile.json` is one object. `photo` (a path under `/images/`), `photoAlt` and `mastodon` are optional. `address` is a list of lines, shown in the legal notice.

```json
{
  "name": "Clara Beispiel",
  "lede": "One or two sentences shown large at the top of the About page.",
  "contact": {
    "email": "clara@beispiel.de",
    "mastodon": "https://example.social/@clara",
    "address": ["Institut für Geschichte", "Musterstraße 1", "10115 Berlin"]
  }
}
```

## Add a publication

Add an object to the list in `content/publications.json`. `kind` is `monograph`, `edited-volume-contributor`, `edited-volume-editor`, `peer-reviewed-article`, `article`, `review`, or `blog-post`. `url` is optional and turns the title into a link. `status` is optional: leave it out for published work, or set it to `in press`, `under review`, or `submitted`. Published work needs a `year`. For the others it is optional, but an entry without a year is not shown.

```json
{
  "id": "briefe-ohne-absender",
  "kind": "peer-reviewed-article",
  "year": 2026,
  "title": "Briefe ohne Absender",
  "venue": "Zeitschrift für Geschlechtergeschichte 14 (2026), S. 45–71",
  "url": "https://example.com/article"
}
```

The page groups entries by `year`, newest first, and shows `kind` as a tag. Within a year, unpublished work comes first.

## Add a news item

Add an object to the list in `content/news.json`. Every item has `id`, `kind`, `date`, `title`, and `text`, and optionally an `image` with an `imageAlt` description. The other fields depend on `kind`:

| `kind` | Extra fields | Link on the page |
| --- | --- | --- |
| `conference`, `public-event` | `location` (required), `url` (optional) | `url`, if given |
| `interview`, `announcement` | `url` (optional) | `url`, if given |
| `publication` | `publication` (required) | The matching entry on the Publications page |
| `post` | `story` (required) | The matching story page |

`publication` must be the `id` of an entry in `content/publications.json`. `story` must be the name of a file in `content/geschichten/`, without `.md`.

```json
{
  "id": "lesung-leipzig",
  "kind": "public-event",
  "date": "2026-11-28",
  "title": "Reading and talk: Unter Freundinnen",
  "text": "I read from the book and talk about the sources behind it.",
  "location": "Buchhandlung am Platz, Leipzig, 7 pm"
}
```

```json
{
  "id": "post-damenklubs",
  "kind": "post",
  "date": "2026-10-02",
  "title": "Die Damenklubs der Weimarer Republik",
  "text": "A new story in Queere Geschichte(n).",
  "story": "damenklubs-der-weimarer-republik"
}
```

News is sorted by `date`, newest first, so the position in the file does not matter.

## Add a story

Create a Markdown file in `content/geschichten/`. The file name becomes the address, so `die-freundin.md` is published at `/queere-geschichten/die-freundin`. Use lowercase letters, digits, and hyphens.

```md
---
title: Die Freundin, a magazine and its readers
date: 2026-05-10
link: https://example.org/optional-link
image: /images/optional-image.jpg
---

The story text starts here. Use ## for section headings.
```

The list shows the reading time, which the site works out from the length of the text. To announce a story in News, add a `post` item that points to its file name.

If a value contains a colon followed by a space, put the whole value in quotes. YAML reads the part after the colon as something else otherwise.

## When the build fails

A content mistake stops `npm run build` with a message that names the file. Fix the file and run the command again.

Example: a news item whose `story` matches no file.

```
[ERROR] Error: content/news.json: "post-damenklubs" references a missing story "gibt-es-nicht"
```

Read it from left to right. `content/news.json` is the file, `post-damenklubs` is the `id` of the news item, and `story` is the field. Here, the file `content/geschichten/gibt-es-nicht.md` does not exist. Correct the spelling or add the story.

Other mistakes produce a longer message that starts with the collection and the entry, such as `geschichten → damenklubs-der-weimarer-republik data does not match collection schema`. The next lines name the field and say what is wrong, for example a missing `date` or an unknown `kind`. A bad `profile.json` reports `content/profile.json is invalid` and the path of the field, such as `contact.email`.
