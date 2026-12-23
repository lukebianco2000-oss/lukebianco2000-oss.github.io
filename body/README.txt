Google MediaPipe Tasks Vision 1.5.0, Apache 2.0 (LICENSE.txt).

vision_bundle.js is changed: the original sends usage figures to Google every minute. PadelScope promises that
nothing leaves the phone, so flush() empties the list instead and the address is removed. When the library is
updated, make the same change again. tests/swing.mjs fails without it.
