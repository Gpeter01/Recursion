export { mergeSort };

// This function right below this comment isn't to be exported, it has no error checks on it's own so it can't guarantee a safe sort/correct sort if unauthorised values are among the array input
// i.e the sort function right here
function sort(array = [], start, end) {
  if (end < start) throw new Error('The end is less than the start, an error has occurred');
  if (start === end) return [array[start]];

  const mid = Math.floor((start + end) / 2);
  const left = sort(array, start, mid);
  const right = sort(array, mid + 1, end);

  const sorted = [];
  let leftIndex = 0;
  let rightIndex = 0;

 for (let i = start; i <= end; i++) {
  if (rightIndex >= right.length) {
  sorted.push(left[leftIndex++]);
  } else if (leftIndex >= left.length) {
    sorted.push(right[rightIndex++]);
  } else if (right[rightIndex] <= left[leftIndex]) {
    sorted.push(right[rightIndex++]);
  } else {
    sorted.push(left[leftIndex++]);
  }
 }

 return sorted;
}

function checkArrayValidity(array = []) {
  for (let i = 0; i < array.length; i++) {
    if (!Number.isFinite(array[i])) return false;
  }
  return true;
}

function mergeSort(array = []) {
  // This checks if the array is empty
  if (array.length === 0) return [];
  // This checks if the array is populated with only numbers
  if (!checkArrayValidity(array)) throw new Error('Enter an array of numbers');
  
  const end = array.length - 1;
  const start = 0;
  return sort(array, start, end);
}