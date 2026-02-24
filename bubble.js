/**
 * Bubble Sort Algorithm is a simple quadratic sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. 
 * 
 * @param {array} arr - The array to be sorted using the bubble sort algorithm. 
 * @returns a sorted array using the bubble sort algorithm.
 */
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        let swapped = false; //Track swapping
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true; // swap happened
            }
        }
        //If no swaps, array is sorted break
        if (!swapped) { break; }
    }
    return arr;
}

module.exports = bubbleSort;