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
    $stmt = $conn->prepare($sql);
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

$username = safePost($conn, "username");
if ($username){
    getRuns($conn, $username);
}
