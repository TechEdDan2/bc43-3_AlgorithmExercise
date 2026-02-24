/*
pivot accepts an array, starting index, and ending index
You can assume the pivot is always the first element
The pivot function is responsible for taking an array, setting the pivot value, and mutating the array so that all values less than the pivot wind up to the left of it, and all values greater than the pivot wind up to the right of it. It’s also helpful if this helper returns the index of where the pivot value winds up.
*/

function pivot(arr) {
    const pivotValue = arr[0]; // Set the pivot value to the first element
    let pivotIndex = 0; // Initialize the pivot index

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < pivotValue) {
            pivotIndex++; // Increment the pivot index
            // Swap the current element with the element at the pivot index
            [arr[i], arr[pivotIndex]] = [arr[pivotIndex], arr[i]];
        }
    }
    // Swap the pivot value with the element at the pivot index
    [arr[0], arr[pivotIndex]] = [arr[pivotIndex], arr[0]];

    return pivotIndex; // Return the final index of the pivot value
}

/*
quickSort accepts an array, left index, and right index
*/

function quickSort(arr) {
    if (arr.length <= 1) return arr; // Base case: arrays with 0 or 1 element are already sorted

    const pivotIndex = pivot(arr); // Get the index of the pivot value

    // Recursively sort the left and right subarrays
    const left = quickSort(arr.slice(0, pivotIndex));
    const right = quickSort(arr.slice(pivotIndex + 1));

    return [...left, arr[pivotIndex], ...right]; // Combine the sorted subarrays with the pivot
}

module.exports = { pivot, quickSort };