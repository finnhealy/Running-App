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

// For the person Database
$userID = safePost($conn, "userID");
$averageSpeed = safePost($conn, "averageSpeed");
$lifetimeDistance = safePost($conn, "lifeDist");
$username = safePost($conn, "username");

// For the run Database
$runId = safePost($conn, "runId");
//$UserID
$avgSpeed = safePost($conn, "avgSpeed");
$distance = safePost($conn, "distance");
$date = safePost($conn, "date");
$time = safePost($conn, "time");
echo "<p>$userID, $averageSpeed, $lifetimeDistance, $username, $date, $time</p>";

// You would change `person` to run if doing the run database and obviously change the column headers to the run table
function insertRun($conn, $runId, $userID, $avgSpeed, $distance, $date, $time){
    $sql = "INSERT INTO `run` (`runId`, `UserID`, `avgSpeed`, `distance`, `date`, `time`)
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

function insertUser($conn, $username, $userId, $averageSpeed, $lifetimeDistance){
    $sql = "INSERT INTO `person` (`username`, `UserID`, `averageSpeed`, `lifetimeDistance`)
                VALUES (?, ?, ?, ?);";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ssi", $username, $userId, $averageSpeed, $lifetimeDistance);
    if ($stmt->execute()) {
        echo "New user created successfully";
    } else {
        echo "Error: " . $stmt->error;
    }
    $stmt->close();
}

function deleteRun($conn, $runId){
    $sql = "DELETE FROM `run` WHERE `runId` = ?;";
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
    $sql = "DELETE FROM `person` WHERE `userID` = ?;";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $userID);
    if($stmt->execute()){
        echo "User deleted successfully";
    } else {
        echo "Error: " . $stmt->error;
    }
    $stmt->close();
}



//Disconnect
$conn->close();

?>