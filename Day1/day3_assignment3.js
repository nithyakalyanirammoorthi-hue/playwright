// OddOrEven
var num =10;
function isOddOrEven(num)
{
    if(num%2===0)
    {
       console.log("The given number is even");
    }else{
       console.log("The given number is odd");
    }
}

isOddOrEven(num)

//NumberType
 let numberType = 0
 function numberTypeCheck(numberType)
 {
    if(numberType>0)
    {
        console.log("The number is positive")
    }else if(numberType<0)
    {
        console.log("The number is negative")
    }else{
        console.log("The number is neutral")
    }
 }
 numberTypeCheck(numberType)

 //Conditional statement check
 
 
 function launchBrowser(browserName){
    if (browserName == "chrome")
        console.log("launch chrome browser")
    else if(browserName == "firefox")
        console.log("launch firefox browser")
    else if(browserName == "safari")
        console.log("launch firefox browser")
    else
        console.log("Select the correct browser")
 }
 var testType = "smoke"
 function runTest(){
    switch(testType)
    {
        case "smoke":
            console.log("Smoke testing is in progress")
            break;
        case "sanity":
            console.log("Smoke testing is in progress")
            break;
        case "regression":
            console.log("regression testing is in progress")
            break;
        default:
            console.log("Smoke testing is default")
            break;
    }
 }

 launchBrowser("chrome")
 runTest()
