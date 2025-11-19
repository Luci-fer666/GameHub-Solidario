
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("login").addEventListener("submit", function(event) {
        event.preventDefault(); 

        var user = document.getElementById('useradmin').value;
        var email = document.getElementById('emailadmin').value;
        var password = document.getElementById('passwordadmin').value;

        if (user=== 'mari' && password==='123' && email==="mariadmin@unahur.com") {
            var url = "./admin.html?usuario=" + user;
            window.location.href = url;
        } else {
            alert("Credenciales inválidas");
        }
        })});