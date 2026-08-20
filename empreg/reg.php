<?php
// register php
session_start();
$_SESSION['cmd'] = "reg";
?>
<html>
<?php if (isset($_GET['error'])): ?>
    <p class="error">登録するときエラーが発生しました</p>
<?php endif; ?>
<head>
    <link rel="stylesheet" type="text/css" href="LoginScreen.css">
</head>
<body>
    <form method="POST" action="auth.php">
        <h1>登録画面</h1>
        <div class="body">
            <label for="rUsername" class="register">ユーザー名を入力してください：</label><br>
            <input type="text" id="rUsername" name="username" required><br><br>
            <label for="rPassword" class="register">パスワードを入力してください：</label><br>
            <input type="password" id="rPassword" name="password" required><br><br>
            <button type="submit" class="reg">登録する</button>
            <button class="cancel" onclick="location.href='logout.php'">キャンセル</button>
        </div>
    </form>
    <footer>研修：バトジャルガル　イフビレグ</footer>
</body>
</html>
