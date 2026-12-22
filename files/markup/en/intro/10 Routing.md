Routing was introduced in version 0.29.

UI uses a hash-based routing which is very easy to use. All you need to do is create a layout and pass the first argument as the route name.

<sample Creating a new route>
class Main extends App {
    onStart() {
        //Create a main layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "VCenter,FillXY")

        //Create some page passing the route path
        this.page2 = ui.addLayout("my-page", "Linear", "VCenter,FillXY")
    }
}
</sample Creating a new route>

We have created a "my-page" route which is a layout. To open the page route, just navigate to "#my-page" in the browser's url.

Here's an example that opens a route when a link button is touched.

<sample Complete route example>
class Main extends App {
    onStart() {
        //Create a main layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "VCenter,FillXY")
        this.main.setChildMargins(0, 0, 0, 2, "rem")

        ui.addText(this.main, "Main page", "h5")

        this.btn = ui.addButton(this.main, "Show Login Page", "Link")
        this.btn.url = "#my-page"

        //Create a new page route
        this.page2 = ui.addLayout("my-page", "Linear", "VCenter,FillXY")
        this.page2.backColor = "yellow"
        this.page2.setChildMargins(0, 0, 0, 2, "rem")

        ui.addText(this.page2, "Welcome to page 2", "h5")

        this.btn2 = ui.addButton(this.page2, "Hide this page")
        this.btn2.setOnTouch( this.goBack )
    }

    goBack() {
        ui.goBack()
    }
}
</sample Complete route example>

Since the main layout is also a route, you can open it when navigating to "#main".

## Animations

To add an animation when showing a page, you can set the values for animateIn and animateOut properties in the layout itself.

<sample Adding entrance and exit animation>
class Main extends App {
    onStart() {
        //Create a main layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "VCenter,FillXY")
        this.main.setChildMargins(0, 0, 0, 2, "rem")

        ui.addText(this.main, "Main page", "h5")

        this.btn = ui.addButton(this.main, "Show Login Page", "Link")
        this.btn.url = "#my-page"

        //Create a new page route
        this.page2 = ui.addLayout("my-page", "Linear", "VCenter,FillXY")
        this.page2.backColor = "yellow"
        this.page2.setChildMargins(0, 0, 0, 2, "rem")
        this.page2.animateIn = "slideInUp"
        this.page2.animateOut = "slideOutDown"

        ui.addText(this.page2, "Welcome to page 2", "h5")

        ui.addText(this.page2, "Press Back Key to hide this page")

        // Disable back key
        app.EnableBackKey( false )
    }
}

function OnBack() {
    ui.goBack()
}
</sample Adding entrance and exit animation>

For a complete list of animation values, refer to animate method in each control or head over to animate.css for reference.

## Restricted pages

Sometimes, you have a page route that has some pre-requisites before showing its content. You can prevent a page route from being navigated in the browsers url field by defining the routes config prop like this:

<js>
ui.addRoute({
    path: "#my-page",
    config: {
        restricted: true
    }
})
</js>

addRoute() must be called before creating your page route.

<sample Creating restricted page route>
class Main extends App {
    onStart() {

        ui.addRoute({
            path: "#my-page",
            config: {
                restricted: true
            }
        })

        //Create a main layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "VCenter,FillXY")
        this.main.setChildMargins(0, 0, 0, 2, "rem")

        ui.addText(this.main, "Main page", "h5")

        this.btn = ui.addButton(this.main, "Show Login Page", "Link")
        this.btn.url = "#my-page"

        //Create a new page route
        this.page2 = ui.addLayout("my-page", "Linear", "VCenter,FillXY")
        this.page2.backColor = "yellow"
        this.page2.setChildMargins(0, 0, 0, 2, "rem")
        this.page2.animateIn = "slideInUp"
        this.page2.animateOut = "slideOutDown"

        ui.addText(this.page2, "Welcome to page 2", "h5")

        ui.addText(this.page2, "Press Back Key to hide this page")

        // Disable back key
        app.EnableBackKey( false )
    }
}
function OnBack() {
    ui.goBack()
}
</sample Creating restricted page route>

If you navigate to "#my-page" in your browser's url input box, `my-page` route will not be displayed. This will log "403 Forbidden: Access Denied" in your browser's console.

## Default pages

You can add custom pages for both Error 404 and Error 403 in order to tell the users that the page route they are accessing is either "404 - Page not found" or "403 Forbidden: Access Denied".

Since these pages are just routes, you can create them also just like normal page route.

<sample Default error routes>
class Main extends App {
    onStart() {
        //Create a main layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "VCenter,FillXY")
        this.main.setChildMargins(0, 0, 0, 2, "rem")

        //Create a link button and sets its url to an unknown page route
        this.btn = ui.addButton(this.main, "Show Login Page", "Link")
        this.btn.url = "#my-page"

        //Create a default route for Error 404 - Page not found
        this.error404 = ui.addLayout("404", "Linear", "FillXY,VCenter")

        ui.addText(this.error404, "Error 404 - Page not found", "h5")

        //Create a default route for Error 403 Forbidden: Access denied
        this.error403 = ui.addLayout("403", "Linear", "FillXY,VCenter")

        ui.addText(this.error403, "403 Forbidden: Access Denied", "h5")
    }
}
</sample Default error routes>

## Routing methods

Here are some useful ui methods for routing purposes.

### show

Call this to show a page route.
ui.show("page2")

### goBack

Call this to navigate to previous route.
ui.goBack()

### goForward

Call this to navigate to next route if available in the pages stack tree.
ui.goForward()

Starting from version 0.29, all dialogs, popups, pickers, and menus have their own routes, so they can now be closed when the device's back button is pressed.
