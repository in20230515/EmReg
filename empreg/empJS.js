// const url = "http://192.168.1.80/ihee/portal";
const url = "MainScreen.php?action=api";
let allData = [];
let currentPage = 1;
let totalPages = 0;
const perPage = 5;

//search
function search() {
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

        document.getElementById("result01").innerText = data.resultStatus;
        document.getElementById("result02").innerText = data.message;
        
        //var alertmsg = data.resultStatus;
        //alert("Result Status: " + alertmsg);
        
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

        modal.style.display = "block";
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

//save
function save() {
    var akey = document.getElementById("saveButton").value;
    var id = document.getElementById("empNo").value;
    var name = document.getElementById("name").value;
    var kana = document.getElementById("kana").value;
    var addr = document.getElementById("addr").value;

    var params = {
        "actionKey": akey,
        "userID": id,
        "name": name,
        "kana": kana,
        "addr": addr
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
        // empNo n hadgalagdsan ID tai uldsen tul search() ni tuhain moriig detectPage hiine
        return search().then(function() {
            document.getElementById("result01").innerText = data.resultStatus;
            document.getElementById("result02").innerText = data.message;
            modal.style.display = "block";
        });
    });
}

//delete
function del() {
    if (confirm("削除しますか？")) {
        var id = document.getElementById("empNo").value;
        var akey = document.getElementById("deleteButton").value;

        var params = {
            "actionKey": akey,
            "userID": id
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
            document.getElementById("empNo").value = "";
            document.getElementById("name").value = "";
            document.getElementById("kana").value = "";
            document.getElementById("addr").value = "";
            return search().then(function() {
                // document.getElementById("result").innerText = JSON.stringify(data.resultStatus, null, "\t");
                document.getElementById("result01").innerText = data.resultStatus;
                // document.getElementById("result01").innerText = "";
                document.getElementById("result02").innerText = data.message;
                
                modal.style.display = "block";
            });
        });
    }
    else {
        return;
    }

}

//clear
function cl() {
    if (confirm("テキストボックスをクリアしますか？")) {
        document.getElementById("empNo").value = "";
        document.getElementById("name").value = "";
        document.getElementById("kana").value = "";
        document.getElementById("addr").value = "";
        document.getElementById("csvFile").value = "";
        // document.getElementById("result").innerText = "";
        document.getElementById("result01").innerText = "";
        document.getElementById("result02").innerText = "";
    }
    else {
        return;
    }
}

//Upload
function wUpload() {
    const fileInput = document.getElementById("csvFile");
    
    if (!fileInput.files || fileInput.files.length === 0) {
        alert("ファイルを選択してください！");
        return;
    }
    
    const formData = new FormData();
    formData.append("wFile", fileInput.files[0]);
    
    // PHP ruu file g ywuulna. PHP daxin IRIS ruu damjuulna.
    fetch("MainScreen.php?action=Upload", {
        method: "POST",
        body: formData
    })
    .then(function(res) {
        return res.json();
    })
    .then(function(data) {
        // Ene n IRIS-iin hariu (PHP-r damjsan)
        // document.getElementById("result").innerText = JSON.stringify(data, null, "\t");
        document.getElementById("result01").innerText = data.resultStatus
        // document.getElementById("result01").innerText = "";
        document.getElementById("result02").innerText = data.message + "\n" + data.result.join("\n") + "\n" + data.dbgEnc;

        modal.style.display = "block";
    })
    .catch(function(err) {
        alert("Error: " + err.message);
    });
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

/* ======================Start of Result Pop-Up ============================*/
// Get the modal
var modal = document.getElementById("myModal");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];


// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
// gehdee eniig ashiglasangui
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
/* ============================= End of Result Pop-Up ===================== */
