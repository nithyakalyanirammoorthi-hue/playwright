//reverse a string

    let name1 = "madam";
    console.log(name1.split("").reverse().join(""));

 // Alternative
 
 let str = "madam";
 let revStr = "";
 for(let i=str.length-1;i>=0;i--)
 {
    revStr +=str[i];
 }
 console.log(revStr)

 if(str === revStr)
 {
    console.log("True = It is palindrome" )
 }
else{
    console.log("False = It is not palindrome")
}

//Odd Number
function oddNumber(){
    for(let i=0;i<=25;i++)
    {
        if(!(i%2==0))
        {
            console.log(i)
        }
    }
}
oddNumber();

//length of word
let str1 = "Hello world"
function getLastWord(str1){
    let words=str1.split(" ")
    return words.pop()
}
console.log(getLastWord(str1).length)

//trim string and find the length of word
let s = "   fly me   to   the moon  " 
let newstring = s.trim();
console.log("The new trimmed string is :" +newstring)
function getLastWord(newstring){
    let words=newstring.split(" ")
    return words.pop()
}
console.log(getLastWord(newstring).length)

//Anagram program

const string1 = "silent";
const string2 = "listen";

function isAnagram(str1,str2)
{
    return str1.split("").sort().join("") === str2.split("").sort().join("")
}

console.log(isAnagram(string1,string2))