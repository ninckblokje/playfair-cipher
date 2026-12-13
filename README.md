# Playfair cipher

Open `index.html` in a browser. Enter a key and message, then choose Encrypt or
Decrypt. The page works offline and needs no dependencies.

Only letters A–Z are used; other characters are ignored and J is treated as I.
Encryption inserts X between repeated letters in a pair and after a final
unpaired letter (or Q when that letter is X). Decryption requires an even
number of letters and leaves these padding letters in the result because they
cannot be distinguished reliably from the original message.

The Playfair cipher is historical and is not secure for protecting information.

## GitHub Pages

Set the repository's Pages source to **GitHub Actions** in Settings → Pages.
Pushes to `main` or `master` then deploy the site automatically. The deployment
can also be run manually from the Actions tab.

## Tests

Run `node --test` with Node.js 18 or later. No packages need to be installed.
