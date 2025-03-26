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

if ($conn->connect_error){
    die("Connection failed : ". $conn->connect_error); //FIXME remove details once working
}

$action = safePost($conn, "action");
// For the person Database
$userID = safePost($conn, "userID");
$averageSpeed = safePost($conn, "averageSpeed");
$lifetimeDistance = safePost($conn, "lifeDist");
$username = safePost($conn, "username");
$password = safePost($conn, "password");

// For the run Database
$runId = safePost($conn, "runId");
$avgSpeed = safePost($conn, "avgSpeed");
$distance = safePost($conn, "distance");
$date = safePost($conn, "date");
$time = safePost($conn, "time");

function insertRun($conn, $runId, $userID, $avgSpeed, $distance, $date, $time){
    $sql = "INSERT INTO run (runId, UserID, avgSpeed, distance, date, time)
                VALUES (?, ?, ?, ?, ?, ?);";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("iiddss", $runId, $userID, $avgSpeed, $distance, $date, $time);
    if ($stmt->execute()) {
        echo "New run created successfully";
    } else {
        echo "Error: " . $stmt->error;
    }
    $stmt->close();
}

function signup($conn, $username, $password){
    $name = "SELECT * FROM person WHERE username = ?";
    $stmt = $conn->prepare($name);
    $stmt->bind_param("s", $username);
    $result = $stmt->execute();
    if($result->num_rows == 0){
        $sql = "INSERT INTO person (username, averageSpeed, lifetimeDistance, password)
                VALUES (?, 0, 0, ?);";
        $stmt2 = $conn->prepare($sql);
        $stmt2->bind_param("ss", $username, $password);
        if ($stmt2->execute()) {
            echo "New user created successfully";
        } else {
            echo "Error: " . $stmt->error;
        }
    } else {
        echo "Username already exists.";
    }
    $stmt->close();
    $stmt2->close();
}

function deleteRun($conn, $runId){
    $sql = "DELETE FROM run WHERE runId = ?;";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $runId);
    if($stmt->execute()){
        echo "Run deleted successfully";
    } else {
        echo "Error: " . $stmt->error;
    }
    $stmt->close();
}

function deleteUser($conn, $userID){
    $sql = "DELETE FROM person WHERE userID = ?;";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $userID);
    if($stmt->execute()){
        echo "User deleted successfully";
    } else {
        echo "Error: " . $stmt->error;
    }
    $stmt->close();
}

function login($conn, $username, $password){
    $sql = "SELECT * FROM person WHERE username = ? && password = ?;";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ss", $username, $password);
    if($stmt->execute()){
        $result = $stmt->get_result();
        if($result->num_rows > 0){
            echo "True";
        } else {
            echo "False";
        }
    } else {
        echo "Error: " . $stmt->error;
    }
    $stmt->close();
}

function updateSpeed($conn){
    //query for updating average speed in person after each run
    $sql = "UPDATE person p
    JOIN (
        SELECT UserID, ROUND((SUM(distance) / SUM(time)) * 3.6, 2) AS avg_speed
        FROM run
        GROUP BY UserID
    ) r ON p.UserID = r.UserID
    SET p.averageSpeed = r.avg_speed;";
    $result = $conn->query($sql);
    if ($result->num_rows > 0) {
        echo "Speed updated successfully";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}

function updateDistance($conn){
    //query for updating lifetime distance after each run
    $sql = "UPDATE person p 
    JOIN (SELECT UserID, SUM(distance) AS dist 
          FROM run 
          GROUP BY UserID
    ) r ON p.UserID = r.UserID 
    SET p.lifetimeDistance = r.dist;";
    $result = $conn->query($sql);
    if ($result->num_rows > 0) {
        echo "Distance updated successfully";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}

switch($action){
    case "login":
        login($conn, $username, $password);
        break;
    case "signup":
        signup($conn, $username, $password);
        break;
    case "deleteRun":
        deleteRun($conn, $runId);
        break;
    case "deleteUser":
        deleteUser($conn, $userID);
        break;
    case "insertRun":
        insertRun($conn, $runId, $userID, $averageSpeed, $distance, $date, $time);
        break;
    case "updateDistance":
        updateDistance($conn);
        break;
    case "updateSpeed":
        updateSpeed($conn);
        break;
    default:
        echo "No query executed.";
        break;
}

//Disconnect
$conn->close();

?>