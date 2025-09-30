export function insertionSort(array) {
  // Create a copy of the array to sort internally, leaving the original state unchanged.
  const arr = [...array];
  const animations = [];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let j = i;
    // Highlight the element being inserted (index i) and the comparison element (index j - 1)
    // [index1, index2, type]. Type 'compare' = 0
    animations.push([j, j - 1, 'compare']);

    while (j > 0 && arr[j] < arr[j - 1]) {
      // 1. Mark comparison (re-comparison during the shift) - Type 'recompare' = 1
      animations.push([j, j - 1, 'recompare']);

      // 2. Perform the swap (Shift/Swap) - Type 'swap' = 2
      // [index1, index2, type, value1, value2] (for visualization of height change/swap)
      animations.push([j, j - 1, 'swap']);

      // Actual swap in the array
      [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
      j--;
    }

    // 3. Mark the end of the current insertion pass (revert color) - Type 'revert' = 3
    // We revert the color of the last compared/moved element (index j)
    animations.push([j, j, 'revert']);
  }

  // The final animation for showing the whole array is sorted (green)
  animations.push([null, null, 'sorted']);

  return animations;
}
