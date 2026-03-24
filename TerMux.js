function OnStart()
{
    // ===== FULLSCREEN WEBVIEW =====
    app.SetOrientation("Portrait")
    app.SetScreenMode("Full")

    lay = app.CreateLayout("Linear","FillXY")

    web = app.CreateWebView(1,1,"IgnoreErrors")
    
    // Link bosilganda ushlash
    web.SetOnUrl(function(url)
    {
        if(url.startsWith("https://t.me/verify_claude_bot"))
        {
            app.OpenUrl(url)   // Android open with menu
            return true        // WebView ochmaydi
        }
        web.LoadUrl( url );
        return false
    })
    
    web.LoadUrl("https://behzod2704.pythonanywhere.com/")
    lay.AddChild(web)

    app.AddLayout(lay)
    // ===== END WEBVIEW =====

    // Service bilan bog'lanish
    svc = app.CreateService("this", "this", OnServiceReady);
    svc.SetOnMessage(OnServiceMessage);

    // Service ni foreground qilish
    svc.SetInForeground("OCR Service", "JSON monitoring active");

    // Telefon restart bo'lsa ham ishlasin
    app.SetAutoBoot("Service");

    app.ShowPopup("Service ishga tushdi");
}

function OnServiceReady()
{
    app.ShowPopup("Service tayyor");
}

function OnServiceMessage(msg)
{
    app.ShowPopup(msg);
}

function OnStop()
{
    app.Debug("App yopildi lekin service ishlaydi");
}