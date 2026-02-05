# Palette's Journal - Critical UX & Accessibility Learnings

## 2025-02-05 - Enhancing perceived interactivity with TouchableOpacity and Accessibility Roles

**Learning:** Static elements that look interactive (like the profile icon or custom navigation bars) create frustration for users who expect feedback. Converting these to `TouchableOpacity` even without full backend logic provides immediate "micro-feedback" through opacity changes, significantly improving the perceived responsiveness of the UI. Additionally, custom components like progress bars and tab bars are invisible to screen readers unless explicitly marked with `accessibilityRole` and `accessibilityValue`.

**Action:** Always wrap visual icons and navigation items in `TouchableOpacity` to ensure visual feedback. Use `accessibilityRole` and `accessibilityLabel` consistently for all interactive and informative elements to ensure the app is usable by everyone.
