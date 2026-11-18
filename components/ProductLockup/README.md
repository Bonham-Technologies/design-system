# ProductLockup

Sets a product's name in the parent brand's voice: an accent square, the name in Archivo 800 uppercase, and "by Bonham Technologies" beneath.

This is how the parent brand leaves room for product identities. Everything in the lockup is fixed except one thing, the color of the square, which comes from `product-accent`.

**Parts**: `bt-lockup`, `bt-lockup__name` (the square is drawn by the class), `bt-lockup__by`.

**Setting a product's accent**: set `--product-accent` on the lockup or on the product's root element. It defaults to `terrain`. No product has a permanent color or mark, and none should be assigned until that product's identity is explored on purpose. The colors in this preview only show the mechanism; they are not proposals for any product.

**Rules**

- A product accent must pass 4.5:1 as text on `bg-ground` and `bg-surface` in both themes, and must not be orange, red or the `status-warn` brown.
- The accent appears on the square, the product's charts and its illustrations. Buttons stay `signal-fill` in every product.
- The endorsement line stays in on product sites and repositories. On bonham.tech, where the parent is already the context, it can be dropped.
- A product may later have its own mark in place of the square. Type, spacing, shape and the signal color still come from the parent.

**The consumer provides** the product name and, optionally, the accent.

Hand-written for this system; there is no React bundle yet.
