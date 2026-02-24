/**
 * The insertion sort algorithm will sort an array by taking one item at a time and inserting it into the correct position. 
 * 
 * Stored a arrow function in a variable called insertionSort that takes an array as an argument. Not sure if I should have used a function declaration instead.
 * 
 * @param {array} arr
 * @returns a sorted array using insertion sort algorithm
 * Insertion sort is a simple sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort. However, insertion sort provides several advantages:
 * - Simple implementation
 */
const insertionSort = (arr) => {
    for (let i = 1; i < arr.length; i++) {
        //set the current item 
        let currentItem = arr[i];
        //set the previous index
        let j = i - 1;
        //while the previous index is greater than or equal to 0 and the current item is less than the previous item
        while (j >= 0 && currentItem < arr[j]) {
            //move the previous item to the right
            arr[j + 1] = arr[j];
            //decrement the previous index
            j--;
        }
        //insert the current item at the correct position
        arr[j + 1] = currentItem;
    }
    return arr;

};

module.exports = insertionSort;