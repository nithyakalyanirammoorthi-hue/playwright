// Find occurance array
const nums = [2,4,5,2,1,2]; 
const k=2;
count = 0;
for(let i=0;i<=nums.length;i++)
{
    if(nums[i]==k)
    {
        count++;
    }

}
console.log("The count of the K is " +count);


//Array intersection

function intersection(arr1,arr2)
{
    let result = [];
    for(let i=0;i<arr1.length;i++)
    {
        let element = arr1[i];

        if(arr2.includes(element) && !result.includes(element))
        {
            result.push(element);
        }
    }
    return result;
}
console.log(intersection([1,3,4,6,7],[1,4,6,8,9,2]));


//  New JS function
function userProfile(userName){
    let output = 'Hello '+userName;
    console.log(output);
}

//Arrow function
const double = (a)=> a*a
console.log(double(3));
userProfile("Nithya")

//Anonymous function
setTimeout(function()
{console.log("The message is delayed with 2 seconds"),2000}) 

function getUserData(callback)
{
   setTimeout(()=> {
    callback();
   },3000);
}

getUserData(function(){
    console.log("Call Back Function");
})
