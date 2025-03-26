<?php

header("Content-type: application/json");

//Connect to MySQL
$host = "devweb2024.cis.strath.ac.uk";
$user = "cs317runapp";
$pass = "migao5voXee4";
$dbname = $user;
$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error){
    die(json_encode(["error" => "Database connection failed"]));
}

$action = $_POST['action'];

function leaderBoard($conn){
    $sql = "SELECT 
                    p.username,
                    p.lifetimeDistance,
                    p.averageSpeed,
                    (SELECT MAX(distance) FROM run WHERE run.username = p.username) AS longestRun
                FROM person p
                JOIN run r ON p.username = r.username
                GROUP BY p.username, p.lifetimeDistance, p.averageSpeed;";
    $result = $conn->query($sql);
    if($result->num_rows > 0){
        $leaderboard = [];
        while($row = $result->fetch_assoc()){
            $leaderboard[] = [
                "username" => $row["username"],
                "lifetimeDistance" => $row["lifetimeDistance"],
                "averageSpeed" => $row["averageSpeed"],
                "longestRun" => $row["longestRun"],
            ];
        }
        return json_encode($leaderboard);
    } else {
        return json_encode(["error" => "No data found"]);
    }
}

function leaderBoardWeek($conn){
    $sql = "SELECT 
                    p.username,
                    SUM(r.distance) AS distanceWeek,
                    MAX(r.distance) AS LongestRunWeek,
                    ROUND(((SUM(r.distance) / SUM(r.time)) * 3.6), 2) AS AverageSpeedWeek
                FROM person p
                JOIN run r ON p.username = r.username
                WHERE YEARWEEK(r.date, 1) = YEARWEEK(CURDATE(), 1)
                GROUP BY p.username;";
    $result = $conn->query($sql);
    if($result->num_rows > 0){
        $leaderboard = [];
        while($row = $result->fetch_assoc()){
            $leaderboard[] = [
                "username" => $row["username"],
                "distanceWeek" => $row["distanceWeek"],
                "longestRunWeek" => $row["LongestRunWeek"],
                "avgSpeedWeek" => $row["AverageSpeedWeek"],
            ];
        }
        return json_encode($leaderboard);
    } else {
        return json_encode(["error" => "No data found"]);
    }
}

if($action == "week"){
    echo leaderBoardWeek($conn);
} else if($action == "allTime"){
    echo leaderBoard($conn);
}

//Disconnect
$conn->close();

?>