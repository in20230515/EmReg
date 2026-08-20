<?php
// auth.php
session_start();

$userprivilege = 0;

function checkIrisLogin($username, $password) {
    // global huvisagchaa end oruulj irj bn
    global $userprivilege;
    $ch = curl_init("http://192.168.1.80/ihee/login");
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            "Authorization: Basic " . base64_encode("WMS:WMS")
            ],
        CURLOPT_POSTFIELDS => json_encode([
            'username' => $username,
            'password' => $password
        ])
    ]);
    $result = json_decode(curl_exec($ch), true);
    curl_close($ch);
    $userprivilege = $result['UserPrivilege'] ?? 0;
    // ?? gedeg ni hervee success talbar hooson baival uuniig 0 bolgo
    return ($result['success'] ?? 0) == 1;
}

function registerIrisUser($username, $password) {
    $ch = curl_init("http://192.168.1.80/ihee/registr");
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            "Authorization: Basic " . base64_encode("WMS:WMS")
            ],
        CURLOPT_POSTFIELDS => json_encode([
            'username' => $username,
            'password' => $password
        ])
    ]);
    $result = json_decode(curl_exec($ch), true);
    curl_close($ch);
    return ($result['success'] ?? 0) == 1;
}

// index.php ees POST-r irsen utguudiig avna. hervee ireegui bol '' utga avna
$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

// reg.php ees ireheer $_SESSION['cmd'] === 'reg' bolno, ugvul login gej uzne
$cmd = $_SESSION['cmd'] ?? 'login';
unset($_SESSION['cmd']);

if ($cmd === 'reg') {
    if (registerIrisUser($username, $password)) {
        header("Location: index.php");
    } else {
        header("Location: reg.php?error=1");
    }
    exit;
}

if (checkIrisLogin($username, $password)) {
    $_SESSION['user'] = $username;
    if ($userprivilege) {
        header("Location: MainScreen.php");
    } else {
        header("Location: UserMainScreen.php");
    }
    
    // redirect location ilgeecheed scriptiig zogsoohin tuld exit ashiglaj baina
    exit;
} else {
    header("Location: index.php?error=1");
    exit;
}