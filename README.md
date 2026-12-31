# For Ping — New Year 2027 Love Capsule

A mobile surprise page: pixel night sky, fireworks, month-by-month photos, then the love letter.

## Add the 12 photos

Put one photo per month in `photos/`:

- `01-january.jpg`
- `02-february.jpg`
- `03-march.jpg`
- `04-april.jpg`
- `05-may.jpg`
- `06-june.jpg`
- `07-july.jpg`
- `08-august.jpg`
- `09-september.jpg`
- `10-october.jpg`
- `11-november.jpg`
- `12-december.jpg`

`.jpeg`, `.png`, and `.webp` also work.

## Preview

```bash
python -m http.server 8765
```

Open [http://localhost:8765](http://localhost:8765).

Gift card / QR: [http://localhost:8765/gift.html](http://localhost:8765/gift.html)

Ping needs a link her phone can reach. On the same Wi-Fi, use this computer's local IP, currently `http://192.168.0.206:8765/`. The printable card is at `/gift.html`. A public host is better if she will scan from another network.
