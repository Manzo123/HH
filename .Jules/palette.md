## 2023-10-24 - Accessibility for Custom Progress Bars
**Learning:** Custom progress bars built with nested Views in React Native lack semantic meaning for screen readers. Using `accessibilityRole="progressbar"` and `accessibilityValue` provides the necessary context.
**Action:** Always apply `accessibilityRole="progressbar"` and `accessibilityValue` to custom progress indicators.
