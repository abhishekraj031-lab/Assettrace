# OtpInput

Six single-digit boxes for an email verification code.

## Rules
- Auto-advances, Backspace goes back, arrow keys move, and pasting a whole code fills every box.
- First box has `autocomplete="one-time-code"` so browsers and password managers can fill it.
- Each box is labelled "Digit N of 6"; the group is labelled "Verification code".
- Countdown text is a label ("Resend code in 0:30"), never a bare "00:30"; wrong codes show an error under the boxes.
