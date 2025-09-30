/**
 * Implementation of Heap Sort algorithm for visualization.
 * It tracks comparisons and swaps during the heapify and extraction phases.
 *
 * @param {number[]} array The array to be sorted.
 * @returns {Array} An array of animation steps.
 */
export function heapSort(array) {
  // Create a copy of the array to sort internally
  const arr = [...array];
  const n = arr.length;
  const animations = [];

  /**
   * To heapify a subtree rooted with node i which is an index in arr[].
   * n is the size of the heap.
   * @param {number} n Size of the heap.
   * @param {number} i Root index to heapify.
   */
  function heapify(n, i) {
    let largest = i; // Initialize largest as root
    const left = 2 * i + 1; // left child index
    const right = 2 * i + 2; // right child index

    // Check if left child exists and is greater than root
    if (left < n) {
      // Mark comparison between root and left child (Type 'compare' = 0)
      animations.push([largest, left, 'compare']);
      if (arr[left] > arr[largest]) {
        largest = left;
      }
      // Revert comparison color (Type 'revert' = 1)
      animations.push([largest, left, 'revert']);
    }

    // Check if right child exists and is greater than current largest
    if (right < n) {
      // Mark comparison between current largest and right child (Type 'compare')
      animations.push([largest, right, 'compare']);
      if (arr[right] > arr[largest]) {
        largest = right;
      }
      // Revert comparison color (Type 'revert')
      animations.push([largest, right, 'revert']);
    }

    // If largest is not root
    if (largest !== i) {
      // Mark swap (Type 'swap' = 2)
      animations.push([i, largest, 'swap']);

      // Actual swap
      [arr[i], arr[largest]] = [arr[largest], arr[i]];

      // Recursively heapify the affected sub-tree
      heapify(n, largest);
    }
  }

  // 1. Build heap (rearrange array)
  // Start from the last non-leaf node (floor(n/2) - 1)
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  // 2. One by one extract an element from heap
  for (let i = n - 1; i > 0; i--) {
    // Move current root to end (Type 'swap' = 2) - This is the max element
    animations.push([0, i, 'swap']);

    // Actual swap
    [arr[0], arr[i]] = [arr[i], arr[0]];

    // Mark the max element as sorted (Type 'done' = 3)
    animations.push([i, i, 'done']);

    // call max heapify on the reduced heap
    heapify(i, 0);
  }

  // Mark the final element (index 0) as sorted
  animations.push([0, 0, 'done']);

  // The final animation for showing the whole array is sorted (green)
  animations.push([null, null, 'sorted']);

  return animations;
}
