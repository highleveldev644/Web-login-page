function Onclick()
{
    let UserName = document.getElementById("UserName").value;
    let password = document.getElementById("password").value;

    if (password != "" || UserName != "")
    {
        console.log(UserName);
        console.log(password);
        document.getElementById("errore").innerText = "";
    } else {
        document.getElementById("errore").innerText = "you need to put in a user name and password";
    }
}

function OnSinUp()
{
    let UserName = document.getElementById("UserName").value;
    let password1 = document.getElementById("password1").value;
    let password2 = document.getElementById("password2").value;

    if (password1 != "" || UserName != "" || password1 != "" || password1 == password2)
    {
        console.log(UserName);
        console.log(password1);
    }
}