# Playfair cipher

Open `index.html` in a browser. Enter a key and message, then choose Encrypt or
Decrypt. The page works offline and needs no dependencies.

[Use the cipher on GitHub Pages](https://ninckblokje.github.io/playfair-cipher/).

## How Playfair works

Only letters A–Z are used; other characters are ignored and J is treated as I.
Write the key's letters without duplicates into a 5×5 square, then fill it with
the remaining letters of the alphabet. For the key `PLAYFAIR EXAMPLE`:

```text
P L A Y F
I R E X M
B C D G H
K N O Q S
T U V W Z
```

Split the message into pairs. If a pair would contain the same letter twice,
insert X after the first letter and pair the second letter again. Pad a final
unpaired letter with X; use Q instead when the letter being padded is X.
For example, `BALLOON` becomes `BA LX LO ON`, and `XX` becomes `XQ XQ`.

Encrypt each pair using the square:

- **Same row:** replace each letter with the letter to its right, wrapping to
  the start of the row. For example, `FP` becomes `PL`.
- **Same column:** replace each letter with the letter below it, wrapping to
  the top. For example, `PI` becomes `IB`.
- **Different rows and columns:** replace each letter with the letter in its
  own row and the other letter's column. For example, `PM` becomes `FI`.

To decrypt, move left in the same row or up in the same column; the rectangle
rule is unchanged. Decryption requires an even number of letters and leaves
padding in the result because it cannot reliably be distinguished from the
original message.

For example, with the key above, `HIDE THE GOLD IN THE TREE STUMP` encrypts to
`BMODZBXDNABEKUDMUIXMMOUVIF`. Decrypting it gives
`HIDETHEGOLDINTHETREXESTUMP`, including the inserted X.

The Playfair cipher is historical and is not secure for protecting information.

## GitHub Pages

Set the repository's Pages source to **GitHub Actions** in Settings → Pages.
Pushes to `main` or `master` then deploy the site automatically. The deployment
can also be run manually from the Actions tab.

## Tests

Run `node --test` with Node.js 18 or later. No packages need to be installed.
The Tests workflow also runs on pull requests, pushes to `main` or `master`,
and manually from the Actions tab.
