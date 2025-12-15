var Environment;
(function (Environment) {
    Environment[Environment["local"] = -2] = "local";
    Environment[Environment["development"] = -1] = "development";
    Environment["staging"] = "stg";
    Environment[Environment["production"] = 0] = "production";
})(Environment || (Environment = {}));
function runTests(env) {
    console.log("The environment variables are ".concat(env));
}
runTests(Environment.local);
runTests(Environment.production);
runTests(Environment.development);
runTests(Environment.staging);
