<?php if (isset($_GET['error'])): ?>
    <p class="error">ユーザー名またはパスワードが間違っています</p>
<?php endif; ?>
<head>
  <link rel="stylesheet" type="text/css" href="LoginScreen.css">
</head>
<body>
    <form method="POST" action="auth.php">
        <h1>ログイン画面</h1>
        <div class="body">
            <label for="wUsername">ユーザー名：</label>
            <!-- id ashiglaj baigaa shaltgaan ni label-iin for-d zoriulj -->
             <!-- uchir ni php server maani name attribute-iig php hoorond damjuulj utga avna -->
            <input type="text" id="wUsername" name="username" required><br><br>
            <label for="wPassword">パスワード：</label>
            <input type="password" id="wPassword" name="password" required><br><br>
            <button type="submit" class="login">ログイン</button>
            <button class="reg" onclick="location.href='reg.php'">登録</button>
        </div>
    </form>
    <footer>研修：バトジャルガル　イフビレグ</footer>
</body>