<?php

function safePost($conn, $name){
    return isset($_POST[$name]) ? $conn->real_escape_string(strip_tags($_POST[$name])) : "";
}

//Connect to MySQL
$host = "devweb2024.cis.strath.ac.uk";
$user = "cs317runapp";
$pass = "migao5voXee4";
$dbname = $user;
$conn = new mysqli($host, $user, $pass, $dbname);

function getRuns($conn, $username){
    $sql = "SELECT runID, avgSpeed, distance, date, time FROM `run` WHERE `username` = ?;";
    $stmt = $conn->prepare($sql); // used to get the run data to display in home page
    $stmt->bind_param("s", $username);
    $stmt->execute();

    $result = $stmt->get_result();
    while ($row = $result->fetch_assoc()) {
        $runs[] = $row;
    }
    if(isset($runs)){
        echo json_encode($runs);
    }
}






function getWeeklyDistance($conn, $username){
    $sql = "SELECT  SUM(run.distance) AS distanceWeek FROM run WHERE run.username = '$username' and YEARWEEK(run.date, 1) = YEARWEEK(CURDATE(), 1);";
    $result = $conn->query($sql); // simple query to get the total weekly run distance for any given user
    if($result->num_rows > 0){
        $row = $result->fetch_assoc();
        $weeklyDistance = $row["distanceWeek"];
        if($weeklyDistance == null){
            $weeklyDistance = 0;
        }
        return $weeklyDistance;
    } else {
        return '0';
    }
}


$username = safePost($conn, "username");
$action = safePost($conn, "action");

switch($action){
    case "getRuns":
        echo getRuns($conn, $username);
        break;
    case "getweeklydistance":
        echo getWeeklyDistance($conn, $username);
        break;
    default:
        echo "No query executed.";
        break;
}