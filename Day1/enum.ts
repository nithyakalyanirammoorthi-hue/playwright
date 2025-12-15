enum Environment {
    local=-2,
    development,
    staging="stg",
    production=0
}
function runTests(env:Environment){
    console.log(`The environment variables are ${env}`);  
}
runTests(Environment.local)
runTests(Environment.production)
runTests(Environment.development)
runTests(Environment.staging)
 