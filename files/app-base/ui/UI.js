function CopyLayoutExtension()
{
    var VERSION = 0.31
    var extDir = app.GetPath()+"/Extensions/Layout"
    app.DeleteFolder( extDir )

    app.UnzipFile("/Plugins/ui/Layout.zip", extDir)
}

if( _isIDE ) { CopyLayoutExtension() }