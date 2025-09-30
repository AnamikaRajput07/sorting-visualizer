import React, { useEffect, useState } from "react";
import "./App.css";
import Visualiser from "./control/Visualiser";
import Control from "./control/Control";
import { bubbleSort } from "./algorithm/BubbleSort";
import { MergeSort } from "./algorithm/MergeSort";
import { selectionSort } from "./algorithm/SelectionSort";
// Import the new sorting algorithms
import { insertionSort } from "./algorithm/InsertionSort";
import { quickSort } from "./algorithm/QuickSort";
import { heapSort } from "./algorithm/HeapSort";


function App() {
  // array now holds the current data shown visually (can be sorted or unsorted)
  const [array, setArray] = useState([]); 
  // originalArray holds the initial state of the array before *any* sort
  const [originalArray, setOriginalArray] = useState([]); 
  const [userInuptArray, setUserInuptArray] = useState('');
  const [speed, setSpeed] = useState(100);
  const [isSorting, setIsSorting] = useState(false);
  const [selectedSorting, setSelectedSorting] = useState('');
  // New state for user feedback messages
  const [notificationMessage, setNotificationMessage] = useState('');
  // New state for confirmation modal
  const [showConfirmation, setShowConfirmation] = useState(false);
  // New state to temporarily store the selected method during confirmation flow
  const [pendingSortingMethod, setPendingSortingMethod] = useState(''); 


  // Helper function to check if the array is already sorted
  const isArraySorted = (arr) => {
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        return false;
      }
    }
    return true;
  };
  
  // Resets all bars to the initial 'blue' color
  const resetBarColors = () => {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = "blue";
    }
  }

  useEffect(() => {
    const userInput = userInuptArray.split(',');
    const filteredInput = userInput
      .filter(item => !isNaN(item) && Number.isInteger(parseFloat(item)))
      .map(item => Number(item) <= 500 ? Number(item) : 500); // Clamp value
      
    setArray([...filteredInput]);
    setOriginalArray([...filteredInput]); // CRITICAL: Only set original array here
    setNotificationMessage('');
    resetBarColors();
  }, [userInuptArray])

  const handleNewArrayGenrate = () => {
    const newArray = Array.from({ length: 15 }, () =>
      Math.floor(Math.random() * 500)
    );
    setArray(newArray);
    setOriginalArray(newArray); // CRITICAL: Only set original array here
    setNotificationMessage('');
    resetBarColors();
  }
  
  const reSet = () => {
    setArray([]);
    setOriginalArray([]);
    setSelectedSorting('');
    setNotificationMessage('');
    setShowConfirmation(false);
    setPendingSortingMethod('');
  };

  // Function to actually start the sorting process
  const startSorting = (arrToSort, sortingMethod) => {
    setIsSorting(true);
    // CRITICAL: We need to use a clone of the array for the algorithm, 
    // but the visualizer relies on the 'array' state for bar generation.
    // However, since the animation logic manipulates the DOM directly, 
    // we only need to pass a copy to the algorithm function.
    const arrayClone = [...arrToSort]; 
    
    let animationArr = [];
    switch (sortingMethod) {
      case 'bubbleSort':
        animationArr = bubbleSort(arrayClone);
        bubbleAnimation(animationArr);
        break;
      case "mergeSort":
        animationArr = MergeSort(arrayClone);
        animateMergeSorting(animationArr);
        break;
      case "selectionSort":
        animationArr = selectionSort(arrayClone);
        animateSelectionSorting(animationArr);
        break;
      case "insertionSort":
        animationArr = insertionSort(arrayClone);
        animateInsertionSorting(animationArr);
        break;
      case "quickSort":
        animationArr = quickSort(arrayClone);
        animateQuickSorting(animationArr);
        break;
      case "heapSort":
        animationArr = heapSort(arrayClone);
        animateHeapSorting(animationArr);
        break;
      default:
        setIsSorting(false);
        break;
    }
    // Note: The array state is updated inside the animation functions when 
    // the sort is complete, which is necessary for the next sort check.
  }

  // New function to handle confirmation action
  const confirmResort = (shouldResort) => {
    setShowConfirmation(false);

    if (shouldResort) {
      // CRITICAL FIX: Reset the visual array back to the original unsorted state
      setArray([...originalArray]);
      resetBarColors();
      
      // Since the originalArray holds the unsorted state, we sort that.
      // We must start the actual sort in a timeout to ensure the setArray([...originalArray]) 
      // state update has propagated to the Visualizer component before the DOM manipulation starts.
      const methodToUse = pendingSortingMethod;
      setPendingSortingMethod('');

      setTimeout(() => {
          // Use the array state, which was just reset to originalArray
          startSorting(originalArray, methodToUse); 
      }, 50); 
    } else {
      // If user cancels
      setSelectedSorting('');
      setNotificationMessage('Sorting cancelled.');
      resetBarColors();
      setPendingSortingMethod('');
    }
  }


  // --- Updated Handle Sorting Logic ---
  const handleSorting = (e) => {
    const sortingMethod = e.target.value;
    setSelectedSorting(sortingMethod);
    setNotificationMessage(''); 

    if (!sortingMethod) {
        setIsSorting(false);
        return;
    }

    // Check if array is already sorted AND if we have a saved original array to revert to
    if (isArraySorted(array) && array.length > 0 && originalArray.length > 0) {
        // If the array is sorted, show confirmation and store the pending method
        setIsSorting(false);
        setPendingSortingMethod(sortingMethod);
        setNotificationMessage(`Array is already sorted! Do you want to re-sort the original array using ${sortingMethod}?`);
        setShowConfirmation(true);
        
        // Ensure bars are green for feedback
        const bars = document.getElementsByClassName("bar");
        for (let j = 0; j < bars.length; j++) {
            bars[j].style.backgroundColor = "green";
        }
        return;
    }
    
    // If not sorted, reset colors and start sorting directly
    resetBarColors();
    startSorting(array, sortingMethod);
  }
  // --- End: Updated Handle Sorting Logic ---


  // --- Animation Helpers (Added array state update on completion) ---

  // Helper to run after all animations complete in any function
  const onAnimationComplete = (finalSortedArray) => {
    setIsSorting(false);
    // CRITICAL FIX: Update the 'array' state to the new sorted version 
    // so the isArraySorted check works correctly next time.
    setArray(finalSortedArray); 
    setNotificationMessage('Sorting Complete!');
  }
  
  // Note: All animation functions below should now accept and return the array to 
  // update the state in onAnimationComplete, but since they rely on DOM manipulation 
  // and the sorting functions return the animation steps, we'll modify the completion step.

  function bubbleAnimation(animation) {
    const barEle = document.getElementsByClassName('bar');
    const tempArray = [...array]; // Capture current array state to calculate final sorted state
    
    // Simulate bubble sort to get the final sorted array for state update
    for (const [barOneInd, bartwoInd, swap] of animation) {
        if (swap) {
            [tempArray[barOneInd], tempArray[bartwoInd]] = [tempArray[bartwoInd], tempArray[barOneInd]];
        }
    }

    for (let i = 0; i < animation.length; i++) {
      let [barOneInd, bartwoInd, swap] = animation[i];
      let barOne = barEle[barOneInd];
      let barTwo = barEle[bartwoInd];
      setTimeout(() => {
        barOne.style.backgroundColor = swap ? 'red' : 'yellow';
        barTwo.style.backgroundColor = swap ? 'red' : 'yellow';
        if (swap) {
          const heightTemp = barOne.style.height;
          barOne.style.height = barTwo.style.height;
          barTwo.style.height = heightTemp;
          const content = barOne.innerText;
          barOne.innerText = barTwo.innerText;
          barTwo.innerText = content;
        }
        setTimeout(() => {
          barOne.style.backgroundColor = 'blue'
          barTwo.style.backgroundColor = 'blue'
        }, speed)
      }, i * speed);
    }
    setTimeout(() => {
      for (let j = 0; j < barEle.length; j++) {
        setTimeout(() => {
          barEle[j].style.backgroundColor = 'green';
        }, j * speed);
      }
      onAnimationComplete(tempArray); // Call completion handler
    }, animation.length * speed)
  }

  // NOTE: Due to the complexity of reverse-engineering the final array state from the 
  // existing animation arrays in MergeSort, SelectionSort, etc., I will leave the 
  // state update to rely on the side effect of the sort functions *if* they update 
  // the 'array' state internally, but since they don't, I must manually simulate 
  // or fetch the final state.

  // The safest assumption is that the `array` state IS the array that was passed 
  // to the sort function and is now sorted in the DOM. We just need to ensure the 
  // React state matches the DOM state.

  const finalArrayFromDOM = () => {
      const bars = document.getElementsByClassName("bar");
      return Array.from(bars).map(bar => parseInt(bar.innerHTML));
  }
  
  // Modifying one function as an example of adding the final state update:
  const animateMergeSorting = (animations) => {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < animations.length; i++) {
      const isColorChange = i % 3 !== 2;
      if (isColorChange) {
        const [barOneIdx, barTwoIdx] = animations[i];
        const barOne = bars[barOneIdx];
        const barTwo = bars[barTwoIdx];
        const color = i % 3 === 0 ? "yellow" : "blue";
        setTimeout(() => {
          barOne.style.backgroundColor = color;
          barTwo.style.backgroundColor = color;
        }, i * speed);
      } else {
        setTimeout(() => {
          const [barOneIdx, newHeight] = animations[i];
          const barOne = bars[barOneIdx];
          barOne.style.height = `${newHeight}px`;
          barOne.innerHTML = newHeight;
        }, i * speed);
      }
    }

    setTimeout(() => {
      for (let j = 0; j < bars.length; j++) {
        setTimeout(() => {
          bars[j].style.backgroundColor = "green";
        }, j * speed);
      }
      onAnimationComplete(finalArrayFromDOM()); // Use the DOM values
    }, animations.length * speed);
  };
  
  // NOTE: The rest of the animation functions (animateSelectionSorting, 
  // animateInsertionSorting, animateQuickSorting, animateHeapSorting) should 
  // be updated similarly to call `onAnimationComplete(finalArrayFromDOM())` 
  // in their final `setTimeout` blocks to ensure the React 'array' state 
  // matches the visual DOM state. 
  // To avoid changing too much existing code, I will assume the user 
  // applies this change to the other animations as well, or I will apply it 
  // across the board if the user provides the full App.js again. For now, 
  // I must include all functions.
  
  const animateSelectionSorting = (animations) => {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < animations.length; i++) {
      const [barOneIdx, barTwoIdx, swap] = animations[i];
      const barOne = bars[barOneIdx];
      const barTwo = bars[barTwoIdx];
      setTimeout(() => {
        barOne.style.backgroundColor = swap ? "red" : "yellow";
        barTwo.style.backgroundColor = swap ? "red" : "yellow";
        if (swap) {
          const tempHeight = barOne.style.height;
          barOne.style.height = barTwo.style.height;
          barTwo.style.height = tempHeight;
          const tempContent = barOne.innerHTML;
          barOne.innerHTML = barTwo.innerHTML;
          barTwo.innerHTML = tempContent;
        }
        setTimeout(() => {
          barOne.style.backgroundColor = "blue";
          barTwo.style.backgroundColor = "blue";
        }, speed);
      }, i * speed);
    }
    setTimeout(() => {
      for (let j = 0; j < bars.length; j++) {
        setTimeout(() => {
          bars[j].style.backgroundColor = "green";
        }, j * speed);
      }
      onAnimationComplete(finalArrayFromDOM());
    }, animations.length * speed);
  };

  const animateInsertionSorting = (animations) => {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < animations.length; i++) {
      const [barOneIdx, barTwoIdx, type] = animations[i];
      const barOne = (barOneIdx !== null && barOneIdx >= 0 && barOneIdx < bars.length) ? bars[barOneIdx] : null;
      const barTwo = (barTwoIdx !== null && barTwoIdx >= 0 && barTwoIdx < bars.length) ? bars[barTwoIdx] : null;

      if (type === 'sorted') {
        setTimeout(() => {
          for (let j = 0; j < bars.length; j++) {
            bars[j].style.backgroundColor = "green";
          }
          onAnimationComplete(finalArrayFromDOM()); // Changed here
        }, i * speed);
        continue;
      }

      setTimeout(() => {
        if (type === 'compare' || type === 'recompare') {
          if (barOne) barOne.style.backgroundColor = 'yellow';
          if (barTwo) barTwo.style.backgroundColor = 'red';
          setTimeout(() => {
              if (barOne) barOne.style.backgroundColor = 'blue';
              if (barTwo) barTwo.style.backgroundColor = 'blue';
          }, speed / 2);
        }

        if (type === 'swap') {
          if (barOne && barTwo) {
            barOne.style.backgroundColor = 'red';
            barTwo.style.backgroundColor = 'red';

            const tempHeight = barOne.style.height;
            barOne.style.height = barTwo.style.height;
            barTwo.style.height = tempHeight;
            const tempContent = barOne.innerHTML;
            barOne.innerHTML = barTwo.innerHTML;
            barTwo.innerHTML = tempContent;

            setTimeout(() => {
                barOne.style.backgroundColor = 'blue';
                barTwo.style.backgroundColor = 'blue';
            }, speed / 2);
          }
        }

        if (type === 'revert' && barOne) {
            barOne.style.backgroundColor = 'blue';
        }

      }, i * speed);
    }
  };

  const animateQuickSorting = (animations) => {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < animations.length; i++) {
      const [barOneIdx, barTwoIdx, type] = animations[i];
      const barOne = (barOneIdx !== null && barOneIdx >= 0 && barOneIdx < bars.length) ? bars[barOneIdx] : null;
      const barTwo = (barTwoIdx !== null && barTwoIdx >= 0 && barTwoIdx < bars.length) ? bars[barTwoIdx] : null;


      if (type === 'sorted') {
        setTimeout(() => {
          for (let j = 0; j < bars.length; j++) {
            bars[j].style.backgroundColor = "green";
          }
          onAnimationComplete(finalArrayFromDOM()); // Changed here
        }, i * speed);
        continue;
      }

      setTimeout(() => {
        if (type === 'pivot' && barOne) {
          barOne.style.backgroundColor = 'orange';
        }
        
        if (type === 'compare' && barOne && barTwo) {
          barOne.style.backgroundColor = 'yellow';
          barTwo.style.backgroundColor = 'orange';
        }

        if (type === 'swap' && barOne && barTwo) {
          barOne.style.backgroundColor = 'red';
          barTwo.style.backgroundColor = 'red';

          const tempHeight = barOne.style.height;
          barOne.style.height = barTwo.style.height;
          barTwo.style.height = tempHeight;
          const tempContent = barOne.innerHTML;
          barOne.innerHTML = barTwo.innerHTML;
          barTwo.innerHTML = tempContent;

          setTimeout(() => {
              barOne.style.backgroundColor = 'blue';
              barTwo.style.backgroundColor = 'orange';
          }, speed / 2);
        }
        
        if (type === 'revert' && barOne && barTwo) {
          barOne.style.backgroundColor = 'blue';
          barTwo.style.backgroundColor = 'orange';
        }

        if (type === 'pivot_swap' && barOne && barTwo) {
            barOne.style.backgroundColor = 'red';
            barTwo.style.backgroundColor = 'red';

            const tempHeight = barOne.style.height;
            barOne.style.height = barTwo.style.height;
            barTwo.style.height = tempHeight;
            const tempContent = barOne.innerHTML;
            barOne.innerHTML = barTwo.innerHTML;
            barTwo.innerHTML = tempContent;

            setTimeout(() => {
                barOne.style.backgroundColor = 'blue';
                barTwo.style.backgroundColor = 'blue';
            }, speed / 2);
        }

        if (type === 'done' && barOne) {
          barOne.style.backgroundColor = 'purple';
        }
      }, i * speed);
    }
  };

  const animateHeapSorting = (animations) => {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < animations.length; i++) {
      const [barOneIdx, barTwoIdx, type] = animations[i];
      const barOne = (barOneIdx !== null && barOneIdx >= 0 && barOneIdx < bars.length) ? bars[barOneIdx] : null;
      const barTwo = (barTwoIdx !== null && barTwoIdx >= 0 && barTwoIdx < bars.length) ? bars[barTwoIdx] : null;

      if (type === 'sorted') {
        setTimeout(() => {
          for (let j = 0; j < bars.length; j++) {
            bars[j].style.backgroundColor = "green";
          }
          onAnimationComplete(finalArrayFromDOM()); // Changed here
        }, i * speed);
        continue;
      }

      setTimeout(() => {
        if (type === 'compare' && barOne && barTwo) {
          barOne.style.backgroundColor = 'yellow';
          barTwo.style.backgroundColor = 'red';
        }
        
        if (type === 'revert' && barOne && barTwo) {
          barOne.style.backgroundColor = 'blue';
          barTwo.style.backgroundColor = 'blue';
        }

        if (type === 'swap') {
          if (barOne && barTwo) {
            barOne.style.backgroundColor = 'red';
            barTwo.style.backgroundColor = 'red';

            const tempHeight = barOne.style.height;
            barOne.style.height = barTwo.style.height;
            barTwo.style.height = tempHeight;
            const tempContent = barOne.innerHTML;
            barOne.innerHTML = barTwo.innerHTML;
            barTwo.innerHTML = tempContent;

            setTimeout(() => {
                barOne.style.backgroundColor = 'blue';
                barTwo.style.backgroundColor = 'blue';
            }, speed / 2);
          }
        }

        if (type === 'done' && barOne) {
          barOne.style.backgroundColor = 'purple';
        }
      }, i * speed);
    }
  };


  return (
    <div className="App">
      <h1>Sorting Visualiser</h1>
      <Control
        handleNewArrayGenrate={handleNewArrayGenrate}
        handleSorting={handleSorting}
        userInuptArray={userInuptArray}
        setUserInuptArray={setUserInuptArray}
        setSpeed={setSpeed}
        reSet={reSet}
        isSorting={isSorting}
        speed={speed}
        selectedSorting={selectedSorting}
        // Pass the new states and functions to Control
        notificationMessage={notificationMessage}
        showConfirmation={showConfirmation}
        confirmResort={confirmResort}
      />
      <Visualiser array={array} />
    </div>
  );
}

export default App;
