// Backend bilan test muloqot

function TestBackendConnection(api)
{
    var url = "https://behzod2704.pythonanywhere.com" + api; // o‘zingizning API endpoint

    fetch(url, { method:"GET" })
    .then(response => response.text())
    .then(data => {
        app.ShowPopup("Backend javob berdi: " + data);
    })
    .catch(err => {
        app.ShowPopup("Backend xato: " + err.message);
    });
}

// Service-dan kelgan data backendga yuborish
function SendToBackend(api, msg)
{
    var api = "https://behzod2704.pythonanywhere.com" + api; // API endpoint
    fetch(api, {
        method:"POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({ text: msg })
    })
    .then(res => res.text())
    .then(data => {
        app.ShowPopup("Backend qabul qildi: " + data);
    })
    .catch(err => {
        app.ShowPopup("Backend yuborishda xato: " + err.message);
    });
}