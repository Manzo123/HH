## 2025-05-14 - [Accessibility & Feedback Polish]
**Learning:** React Native components lack built-in accessibility roles and labels by default, which can make a well-designed UI unusable for screen reader users. Providing immediate visual feedback (like a "Saved" state) significantly improves the perceived responsiveness of the app.
**Action:** Always include `accessibilityLabel` and `accessibilityRole` for interactive elements and provide stateful feedback for async-like actions.
