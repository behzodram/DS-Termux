app.LoadScript("API.js");
// TestBackendConnection(api) function
// SendToBackend(msg) function

var path = "/storage/emulated/0/DCIM/Last_Ring.json";

function OnStart()
{
    app.SetInForeground("OCR Service", "JSON monitoring active");
    
    TestBackendConnection("/verify");
    
    // har 2 sekundda faylni tekshirish
    setInterval(CheckFile, 2000);
}

function CheckFile()
{
    if( !app.FileExists(path) ) return;

    var raw = app.ReadFile(path).trim();

    if( !raw.startsWith("{") ) raw = "{" + raw;
    if( !raw.endsWith("}") ) raw = raw + "}";

    try 
    {
        var obj = JSON.parse(raw);

        // agar ishlatilgan bo'lsa skip
        if(obj.used === true) return;

        var number = obj.ocr_digits;

        app.ShowPopup("Topilgan raqam: \n\n" + number);

        // rasmni delete qilish
        if(obj.file && app.FileExists(obj.file))
        {
            app.DeleteFile(obj.file);
            app.ShowPopup("Screenshot o'chirildi");
        }

        // used ni true qilish
        obj.used = true;

        var updated = JSON.stringify(obj, null, 4);
        app.WriteFile(path, updated);

        app.SendMessage("Raqam: \n\n" + number);
    }
    catch(e)
    {
        app.ShowPopup("JSON xato: " + e.message);
    }
}

function OnStop()
{
    app.SetInBackground();
}