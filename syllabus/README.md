# The NCERT syllabus tree, Classes 1 to 12

<!-- table -->
| Class | Books | Chapters | Topics |
|---|--:|--:|--:|
| [Class 1](browse/class-01.md) | 3 | 41 | 0 |
| [Class 2](browse/class-02.md) | 3 | 50 | 0 |
| [Class 3](browse/class-03.md) | 6 | 83 | 0 |
| [Class 4](browse/class-04.md) | 6 | 74 | 0 |
| [Class 5](browse/class-05.md) | 6 | 73 | 71 |
| [Class 6](browse/class-06.md) | 9 | 114 | 223 |
| [Class 7](browse/class-07.md) | 11 | 116 | 167 |
| [Class 8](browse/class-08.md) | 11 | 111 | 182 |
| [Class 9](browse/class-09.md) | 12 | 143 | 235 |
| [Class 10](browse/class-10.md) | 17 | 167 | 280 |
| [Class 11](browse/class-11.md) | 41 | 368 | 1279 |
| [Class 12](browse/class-12.md) | 44 | 344 | 1211 |
| **All** | **169** | **1684** | **3,648** |
<!-- /table -->

Every chapter has an id, such as `7-gecu1-11` (Class 7, NCERT's book code `gecu1`, eleventh chapter in the list). Start a film from it:

```bash
npm run film -- new 7-gecu1-11 my-film
```

🎬 marks chapters that already have a film.

## What is in the files

`class-01.json` to `class-12.json` hold books, then chapters, then topics. Each book has the link to its official page, the edition, and the day its list was read from it.

- **Books** follow NCERT's own list, including the new books for Classes 1 to 9.
- **Topics** are there for 626 chapters, mostly Class 6 and up. The other 1,058 have only a title: stories, poems and plays, nearly all Class 1–5 books, arts, physical education, and some others NCERT prints no section list for. For those, read the chapter and choose the idea.
- **Where topics come from:** NCERT's own section headings or the CBSE curriculum, unless a chapter says otherwise under `topicsFrom`.
- **Numbers:** `n` is the place in the list. In a few books, mainly the language readers, it is not the number printed in the book.
- **Not listed yet:** `books-without-chapters.json` has 56 books whose chapters still have to be added: Urdu, job-training courses, and some arts, design and music electives.

NCERT revises its books. Check the edition against [the official page](https://ncert.nic.in/textbook.php) before making a film. Found a mistake? Fix the `class-XX.json` file, run `npm run film -- browse`, and send a pull request.
