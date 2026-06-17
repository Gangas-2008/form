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
