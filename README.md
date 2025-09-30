Sorting Visualizer
A responsive, interactive web application built with React.js that visually demonstrates the step-by-step process of various sorting algorithms. This tool is designed to help users, students, and developers understand how different sorting algorithms work by showing their comparisons, swaps, and overall efficiency in a clear, real-time animation.

The application features a modern Neumorphism design for a unique and aesthetically pleasing user interface.

🚀 Features
* Multiple Algorithms: Visualize and compare the performance of 6 different   sorting algorithms:

-> Bubble Sort

-> Merge Sort

-> Selection Sort

-> Insertion Sort
 
-> Quick Sort
 
-> Heap Sort

* Custom Array Input: Input your own comma-separated integer array (values 1-500) to test specific scenarios.

* Dynamic Array Generation: Quickly generate a new array of random heights.

* Speed Control: Adjust the animation speed in real-time to watch complex steps slowly or observe overall efficiency quickly.

* Confirmation Logic: If the array is already sorted, the app prompts the user for confirmation before re-sorting, preventing accidental restarts and providing clear feedback via toast messages.

* Neumorphism Design: A modern, soft UI aesthetic implemented using custom CSS.

🛠️ Technologies Used
-> Frontend: React.js (Functional Components & Hooks)

-> Styling: Custom CSS (Neumorphism)

-> Build Tool: Create React App

🏃 Getting Started
Prerequisites
You must have Node.js and npm (or yarn) installed on your system.

Installation and Run
Clone the repository:

git clone [https://github.com/AnamikaRajput07/sorting-visualizer.git](https://github.com/AnamikaRajput07/sorting-visualizer.git)
cd sorting-visualizer

Install dependencies:

npm install
# or
# yarn install

Start the development server:

npm start
# or
# yarn start

The application will open automatically in your browser at http://localhost:3000.

💡 How to Use
-> Initialize Array: Click "Generate New Array" or use the input box to enter a custom, comma-separated array (e.g., 500,10,300,50,250).

-> Select Algorithm: Choose a sorting method from the "Select Sorting" dropdown menu.

-> Visualize: The visualization starts immediately, showing comparisons (yellow), swaps (red), and the final sorted state (green).

-> Control Speed: Use the "Speed" slider to adjust the animation interval dynamically.

-> Reset: Click "Reset" to clear the array and selection.
