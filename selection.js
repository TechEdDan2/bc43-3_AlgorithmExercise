function selectionSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        let currentMinPos = i; // Track the index of the smallest value
        for (let j = i + 1; j < arr.length; j++) { // Iterate through the unsorted portion
            if (arr[j] < arr[currentMinPos]) {
                currentMinPos = j; // Update the index of the smallest value
            }
        }
        // Swap the smallest value with the value at index i
        let temp = arr[i];
        arr[i] = arr[currentMinPos];
        arr[currentMinPos] = temp;
    }
    return arr;
}

module.exports = selectionSort;