<<<<<<< HEAD
var app=angular.module('myapp', []);

app.controller("Maincontroller", function($scope) {
    // Controller logic here

$scope.student = {

    name: "",
    email: "",
    age: "",
    password:"",
    gender:"",
    phone:"",
    course:"",
    address:""
};

});
=======
var app = angular.module("myapp", []);

app.controller("maincontroller", function($scope,collegeservice) {
    $scope.collegename=collegeservice.college;
    $scope.studentname = "";
    $scope.count= 0;
    $scope.isloggedin = false;
    $scope.fee=50000;
    $scope.search="";
    $scope.today=new Date();
    $scope.students=
    [
        "rahul",
        "aisha",
        "anjali",
        "farhan"
    ];
    });
    app.directive("collegeinfo",
        function ()
{
 return{   restrict: "E",

    template:"<h3>college information</h3>"
  }


}   

 );
  app.service(
    "collegeservice",function(){
        this.college="fisat";
    }
 );  
>>>>>>> b66706932fbcf4823d88e06796c30e1d5fe25c5e
