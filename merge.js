/**
 * Merge Function: This function takes two sorted arrays as input and merges them into a single sorted array. It uses two pointers to traverse both arrays and compares the elements at the pointers, adding the smaller element to the result array and moving the corresponding pointer. Once one of the arrays is fully traversed, it adds any remaining elements from the other array to the result.
 * 
 * @param {Array} arr1 
 * @param {Array} arr2 
 * @returns array - A new array that is the result of merging the two input arrays in sorted order.
 */
function merge(arr1, arr2) {
    const result = [];
    let i = 0;
    let j = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            result.push(arr1[i]);
            i++;
        } else {
            result.push(arr2[j]);
            j++;
        }
    }
    // If there are remaining elements in arr1
    while (i < arr1.length) {
        result.push(arr1[i]);
        i++;
    }
    // If there are remaining elements in arr2
    while (j < arr2.length) {
        result.push(arr2[j]);
        j++;
    }

    return result;

}

function mergeSort(arr) {
    //base case: if the array has 0 or 1 element, it's already sorted
    if (arr.length <= 1) {
        return arr;
    }
    //recursive case: split the array into halves and merge sort each half
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

module.exports = { merge, mergeSort };