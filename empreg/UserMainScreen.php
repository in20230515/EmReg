<?php
    session_start();
    if (!isset($_SESSION['user'])) {
        header("Location: index.php");
        exit;
    }

    // Back tovchoor cache-d haragdahaas sergiilne
    header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
    header("Pragma: no-cache");
    header("Expires: 0");

    if (isset($_GET['action']) && $_GET['action'] === 'api') {
        header('Content-Type: application/json; charset=utf-8');

        $rawBody = file_get_contents("php://input");   // browser-ийн илгээсэн JSON-г шууд авна
        $irisUrl = "http://192.168.1.80/ihee/portal";

        $ch = curl_init($irisUrl);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $rawBody);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Content-Type: application/json",
            "Authorization: Basic " . base64_encode("WMS:WMS")
        ]);
        $irisResponse = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        http_response_code($httpCode ?: 200);
        echo $irisResponse;
        exit;
    }

?>
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta http-equiv="Content-Type" content="text/html;charset=utf-8">
  <link rel="stylesheet" type="text/css" href="empStyle.css">
</head>
<body>

    <div class="header">
        <img class="topimage marginleft" src="./images/bviwithname.png" alt="bvi">
        <h1>社員情報PG</h1>
        <button class="logoutBtn" onclick="location.href='logout.php'">ログアウト</button>
        <p class="topline"><br></p>
    </div>
    <form name="xxx">
        <label class="marginleft" for="empNo">社員番号：</label>
        <input type="text" id="empNo" minlength="4" maxlength="4" placeholder="数字４桁"><br>

        <label class="marginleft" for="name">氏名漢字：</label>
        <input type="text" id="name" placeholder="全角文字"><br>

        <label class="marginleft" for="kana">氏名カナ：</label>
        <input type="text" id="kana" placeholder="半角カナ"><br>

        <label class="marginleft" for="addr">住　　所：</label>
        <input type="text" id="addr" size="50" placeholder="全角文字"><br>

        <input class="marginleft button" type="button" id="searchButton" onclick="wsearch();" value="Search">
        <input class="button" type="button" id="clearButton" onclick="cl();" value="Clear">
        <input class="button" type="button" id="downloadButton" onclick="wDownload();" value="Download"><br><br>
    </form>

    <form>
        
        <?php
        $headers = ["社員番号","氏名漢字","氏名カナ","住　　所"];
        $datas = [
            ["","","",""],
            ["","","",""],
            ["","","",""],
            ["","","",""],
            ["","","",""]
        ];
        ?>

        <div class="TableAndImage">
            <!-- etseg div dotor flex ashiglahad dotorh huuhduud avtomataar zeregtsene -->
            <!-- zuun heseg buyu Table with button -->
            <div>
                <!-- table -->
                <table id="dataTable">
                    <tr>
                        <th class="cellid"><?php echo $headers[0] ?></th>
                        <th class="cellname"><?php echo $headers[1] ?></th>
                        <th class="cellkana"><?php echo $headers[2] ?></th>
                        <th class="celladdr"><?php echo $headers[3] ?></th>
                    </tr>
                    <?php foreach ($datas as $d): ?>
                        <tr>
                            <?php foreach ($d as $value): ?>
                                <td height="16"><?php echo htmlspecialchars($value) ?></td>
                            <?php endforeach; ?>
                        </tr>
                    <?php endforeach; ?>
                </table>
                <!-- back/next button -->
                <div class="buttonarea">
                    <button class="button" type="button" id="backButton">Back</button>
                    <label>ページ：</label>
                    <input type="text" id="currPage" size="1" maxlength="4" value="1">
                    <label> / </label>
                    <label id="TotalPage">xxxx</label>
                    <button class="button" type="button" id="nextButton">Next</button>
                </div>
            </div>

            <!-- baruun heseg buyu image -->
            <div>
                <img class="image" src="images\bvi2.jpg" alt="bvilogo">
            </div>

        </div>
    </form>

    <footer>研修：バトジャルガル　イフビレグ</footer>
    <script type="text/javascript" src="./user.js"></script>
</body>  
</html>