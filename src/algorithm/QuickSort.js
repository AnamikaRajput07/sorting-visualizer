/**
 * Implementation of Quick Sort algorithm for visualization.
 * It tracks pivot selection, comparisons, and swaps as animations.
 *
 * @param {number[]} array The array to be sorted.
 * @returns {Array} An array of animation steps.
 */
export function quickSort(array) {
  // Create a copy of the array to sort internally
  const arr = [...array];
  const animations = [];

  /**
   * Performs the in-place partitioning of the array segment.
   * @param {number} low Starting index of the segment.
   * @param {number} high Ending index of the segment.
   * @returns {number} The index of the pivot element after partitioning.
   */
  function partition(low, high) {
    const pivotValue = arr[high];
    // Mark pivot (Type 'pivot' = 0)
    animations.push([high, high, 'pivot']);

    let i = low - 1;

    for (let j = low; j < high; j++) {
      // Mark comparison (Type 'compare' = 1)
      animations.push([j, high, 'compare']);

      if (arr[j] < pivotValue) {
        i++;
        // Mark swap (Type 'swap' = 2)
        animations.push([i, j, 'swap']);

        // Actual swap
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }

      // Revert comparison color (Type 'revert' = 3)
      animations.push([j, high, 'revert']);
    }

    // Final swap to place the pivot in its correct position
    // Mark pivot swap (Type 'pivot_swap' = 4)
    animations.push([i + 1, high, 'pivot_swap']);
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

    // Mark the pivot as correctly sorted (Type 'done' = 5)
    animations.push([i + 1, i + 1, 'done']);

    return i + 1;
  }

  /**
   * The recursive Quick Sort function.
   * @param {number} low Starting index.
   * @param {number} high Ending index.
   */
  function sort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    }
    // If a segment has only one element, mark it as sorted
    if (low === high) {
        animations.push([low, low, 'done']);
    }
  }

  sort(0, arr.length - 1);

  // The final animation for showing the whole array is sorted (green)
  animations.push([null, null, 'sorted']);

  return animations;
}
