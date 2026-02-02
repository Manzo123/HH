## 2023-10-24 - Navigation Accessibility in React Native
**Learning:** React Native components like TouchableOpacity need explicit accessibilityRole and accessibilityLabel to be properly interpreted by screen readers, especially when they only contain Text or Icons. Navigation bars should also use accessibilityRole="tablist" or similar to provide context.
**Action:** Always wrap interactive elements in TouchableOpacity or Pressable and provide accessibilityRole="button" and descriptive accessibilityLabel.

## 2023-10-24 - Progress Bar Accessibility
**Learning:** Visual progress bars are invisible to screen readers unless they have accessibilityRole="progressbar" and accessibilityValue with min, max, and now values.
**Action:** Use accessibilityValue to provide a text description of the progress (e.g., "2 of 4 pillars completed") for a better screen reader experience.
