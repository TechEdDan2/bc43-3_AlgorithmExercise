function radixSort(arr) {
    let maxNum = Math.max(...arr) * 10;
    let divisor = 10;
    while (divisor < maxNum) {
        let buckets = [...Array(10)].map(() => []); // Create 10 empty buckets
        for (let num of arr) {
            let digit = Math.floor((num % divisor) / (divisor / 10)); // Get the current digit
            buckets[digit].push(num); // Place the number in the corresponding bucket
        }
        arr = [].concat(...buckets); // Flatten the buckets back into the array
        divisor *= 10; // Move to the next digit
    }
    return arr;

}

module.exports = { radixSort };