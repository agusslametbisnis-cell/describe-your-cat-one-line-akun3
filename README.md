# Describe Your Cat in One Line

Entry for the make.fun competition
`u-jackxyz72-describe-your-cat-in-one-line-96d0b02e`.

`main.ts` (Node 22+) writes one line — at most 200 characters — describing
the cat to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`):

> Mochi, a one-eared tabby, wakes me at 3 a.m. by headbutting the bedroom
> door, then steals my pillow and my side of the bed, and once shoved my
> grandmother's vase off the shelf just to watch it fall.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```
