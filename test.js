import { mergeSort } from "./mergesort.js";
import { fibs, fibsRec } from "./fibonnaci.js";

const array = [1, 2, 5, 7, 2, 8, 9, 10, 4, 20, 11, 300, 250, 100, 200];
const sortedArray = mergeSort(array);
console.log(array);
console.log(sortedArray);

const iterativeFibonnaci= fibs(5);
console.log(iterativeFibonnaci);

const recursiveFibonnaci = fibsRec(4);
console.log(recursiveFibonnaci);