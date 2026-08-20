const url = "UserMainScreen.php?action=api";
let allData = [];
let currentPage = 1;
let totalPages = 0;
const perPage = 5;

//search
function wsearch() {
    var id = document.getElementById("empNo").value;
    var akey = document.getElementById("searchButton").value;
    var params = {
        "actionKey": akey,
        "userID": id
    };

    return fetch(url, {
        method: "POST",
        headers: {"content-type":"application/json"},
        body: JSON.stringify(params)
    })
    .then(function(Response) {
        console.log("status=" + Response.status);
        return Response.json();
    })
    .then(function(data) {
        document.getElementById("name").value = data.name || "";
        document.getElementById("kana").value = data.kana || "";
        document.getElementById("addr").value = data.addr || "";

        allData = data.result;
        // toimlodog JS method ↓↓↓
        totalPages = Math.ceil(allData.length / perPage);
        
        if (data.id == null) {
            currentPage = 1;
        }
        else {
            detectPage(data.id);
        }
        showPage(currentPage);

    });
}

// ============Start of Pagination ============
function detectPage(Checkid) {
    for (let i = 0; i < allData.length; i++) {
        if (Checkid == allData[i].id) {
            currentPage = Math.ceil((i + 1) / perPage);
        }
    }
    showPage(currentPage);
}

function showPage(page) {
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const pageData = allData.slice(startIndex, endIndex);
    
    document.getElementById("currPage").value = page;
    document.getElementById("TotalPage").textContent = totalPages;
    
    updateTable(pageData);
}

function updateTable(datas) {
    const table = document.getElementById("dataTable");
    
    // Header hurtel ustagana. 1-ees olon row bvl index(1) dahi rowiig ustah
    while (table.rows.length > 1) {
        table.deleteRow(1);
    }
    
    for (let i = 0; i < perPage; i++) {
        const row = table.insertRow();
        const cell1 = row.insertCell();
        cell1.height = "16";
        
        if (i < datas.length) {
            cell1.textContent = datas[i].id;
            row.insertCell().textContent = datas[i].name;
            row.insertCell().textContent = datas[i].kana;
            row.insertCell().textContent = datas[i].addr;
        } else {
            row.insertCell();
            row.insertCell();
            row.insertCell();
        }
    }
}

// next button
document.getElementById("nextButton").addEventListener("click", function() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
    }
});

// back button
document.getElementById("backButton").addEventListener("click", function() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
});

// Page number入力して、移動
document.getElementById("currPage").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        e.preventDefault();
        const page = parseInt(this.value);
        if (page >= 1 && page <= totalPages) {
            currentPage = page;
            showPage(currentPage);
        } else {
            alert("無効な入力！！！");
            this.value = currentPage;
        }
    }
});

// ============ End of Pagination ============


//clear
function cl() {
    if (confirm("テキストボックスをクリアしますか？")) {
        document.getElementById("empNo").value = "";
        document.getElementById("name").value = "";
        document.getElementById("kana").value = "";
        document.getElementById("addr").value = "";
    }
    else {
        return;
    }
}

//download
function wDownload() {
    let akey = document.getElementById("downloadButton").value;

    let params = {
        "actionKey": akey
    };
    fetch(url, {
        method: "POST",
        headers: {"content-type":"application/json"},
        body: JSON.stringify(params)
    })
    .then(function(Response) {
        console.log("status=" + Response.status);
        return Response.json();
    })
    .then(function(data) {
        let alertmsg = data.cnt;
        alert("Result Status: " + alertmsg + "個データをダウンロードします。");
        let cnt = data.cnt;
        let filename = data.timestmp;

        let csvContent = "\uFEFF" + "社員番号,氏名漢字,氏名カナ,住所\r\n";
        for (let i = 0; i < cnt; i++) {
            csvContent = csvContent + data.result[i] + "\r\n";
        }
        // blob(Binary Large Object) JS object.
        // Raw datag binary yumu text bolgoj bga. 
        // 2tiin toolliin ene heseg iim file shu gej helj ogch baigaa
        var blob = new Blob([csvContent], {type: "text/csv;charset=utf-8;"});

        // uusgesen blob-iig aguulsan string uusgej bn.
        // yer ni "a" tag maani click hiinguut hyperlink iig tatdag tul
        // file→blob→hyperlink zamaar tataj bn

        // !!!!!!!!!!!!!!!!!!!  jich: togsgold zaaval revoke hii !!!!!!!!!!!!!!!!!!!!!
        var url2 = URL.createObjectURL(blob);

        // html "a" tag. <a href="url2" download="timestamp"> iim yum bolj bga
        var link = document.createElement("a");
        //link.href = url2;
        link.setAttribute("href", url2);
        //link.download = filename + ".csv";
        link.setAttribute("download", filename + ".csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        //createObjectURL hiisen bol zaaval revoke hii !!!!!!!!!!
        URL.revokeObjectURL(url2);
    });
}

/* ============== Enter darahad daraagin textbox ruu shift hiih ==========*/
const fields = ["empNo", "name", "kana", "addr"];

fields.forEach((id, index) => {
    const el = document.getElementById(id);
    if (!el) return;
    
    el.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            const next = fields[index + 1];
            if (next) {
                document.getElementById(next).focus();
            }
        }
    });
});
/*========================== End of Shift ==================================*/
