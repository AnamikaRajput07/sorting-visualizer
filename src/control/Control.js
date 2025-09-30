import React from 'react'

function Control({ handleNewArrayGenrate, setSpeed, isSorting, handleSorting, userInuptArray, setUserInuptArray, reSet, selectedSorting, notificationMessage, showConfirmation, confirmResort }) {
    
    // Determine if controls should be disabled globally
    const controlsDisabled = isSorting || showConfirmation;

    return (
        <div className='controls-container'>
            
            {/* Confirmation Modal Overlay */}
            {showConfirmation && (
                <div className='confirmation-modal-overlay'>
                    <div className='confirmation-modal'>
                        <p>{notificationMessage}</p>
                        <div className='confirmation-buttons'>
                            <button className='neu-button confirm-yes' onClick={() => confirmResort(true)}>Yes, Re-sort</button>
                            <button className='neu-button confirm-no' onClick={() => confirmResort(false)}>No, Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Display Notification Message if present and no confirmation is needed */}
            {notificationMessage && !showConfirmation && (
                <div className='notification-message'>
                    {notificationMessage}
                </div>
            )}
            
            <div className="input-wrapper">
                <input 
                    type="text" 
                    value={userInuptArray} 
                    onChange={(e) => setUserInuptArray(e.target.value)} 
                    className="neumorphic-input" 
                    placeholder="Enter your Array between 1-500" 
                    disabled={controlsDisabled}
                />
                <div className="info-icon-wrapper">
                    <i className="info-icon">i</i>
                    <span className="tooltip-text">Provide your array by comma separated integer</span>
                </div>
            </div>
            <button className='neu-button' onClick={handleNewArrayGenrate} disabled={controlsDisabled}>Generate New Array</button>
            <button className="neu-button" onClick={reSet} disabled={controlsDisabled}>
                Reset
            </button>
            <select className='neumorphism-dropdown' value={selectedSorting} onChange={handleSorting} disabled={controlsDisabled}>
                <option value=''>Select Sorting</option>
                <option value='bubbleSort'>Bubble Sort</option>
                <option value="mergeSort">Merge Sort</option>
                <option value="selectionSort">Selection Sort</option>
                <option value="insertionSort">Insertion Sort</option>
                <option value="quickSort">Quick Sort</option>
                <option value="heapSort">Heap Sort</option>
            </select>
            <label>
                Speed:
                <input
                    type="range"
                    min="10"
                    max="200"
                    className="speedControl"
                    onChange={(e) => setSpeed(200 - e.target.value)}
                    disabled={controlsDisabled}
                />
            </label>
        </div>
    )
}

export default Control
