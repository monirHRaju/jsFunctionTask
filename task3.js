// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

let numbers = [1, 2, 3, 4];


function make_avg (nums) {
    let sum = 0;
    // let qty = nums.length;

    for (const num of nums){
        sum += num;
    }
    const avg = console.log(sum / nums.length)
    // const avg = sum / numbers.lenght;
    return avg;
};

console.log(make_avg(numbers));