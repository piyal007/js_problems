// Remove duplicates
let arr = [1, 2, 2, 3, 4, 4, 5, 7, 12];

let unique = []

for (let i = 0; i < arr.length; i++){

    if (!unique.includes(arr[i])) {
        
        unique.push(arr[i])
    }
}

console.log(unique)