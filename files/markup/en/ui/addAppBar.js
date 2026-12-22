/** # AppBar
 * @abbrev apb
 * Adds an appbar to your app.
 * @img(img1.png)
 * @img(img2.png)
 * @jdocs In UI development, an AppBar is a common user interface element found at the top of the screen in mobile applications. It typically contains the app's title, navigation icons, and other actions. In Material Design, an AppBar follows guidelines such as elevation, color, and typography for consistency. Add an AppBar into your app using the “addAppBar” method like this:
 * $$ apb = ui.addAppBar(parent, title, options, width, height) $$
 * @param {uio-Layout} parent The parent layout where to add the AppBar
 * @param {String} title The title text of the appbar
 * @param {String} [options] Comma separated options.\nMenu icon: “Menu” \nTheme Color: “Primary”, “Secondary”, “Transparent”, “Inherit”, “Default”\nPosition: “Absolute”, “Static”, “Fixed”, “Relative”
 * @param {Number} [width] Fraction of the parent width “[0-1]”
 * @param {Number} [height] Fraction of the parent height “[0-1]”
 * @returns uio-AppBar
 */


	/** ## Properties
	 * @jdocs Here are the available setters and getters of the AppBar Component.
	 * @prop {String} text Sets or return the AppBar title “text”
	 * @prop {String} color Sets or returns the theme color of the AppBar. Values can be “Default” “Primary” “Secondary” “Transparent” “Inherit”
	 * @prop {String} textColor Sets or returns the hexadecimal color of the appbar title.
	 * @prop {String} textVariant Sets or returns the variant of the title text. Values can be “h1” “h2” “h3” “h4” “h5” or “h6”
	 * @prop {Number} textSize Sets or returns the font size of the title text. 
	 * @prop {String} icon Sets or returns the icon of the menu button.
	 * @prop {Object} layout Returns the right layout of the appbar where you can add controls.
     * @prop {Boolean} menu Sets or returns whether the appbar has menu button. 
     * @prop {Array} actions Sets or returns the action icons at the right of the appbar: material icon names or image paths, as an array or a comma separated string.
     * @prop {Number} cornerRadius Sets or returns the corner radius of the accordion panel. You can also pass an array of the form “[tl, tr, bl, br]”. See “setCornerRadius” for customization.
	 */


    /** @extern width */


    /** @extern height */


    /** @extern opacity */


    /** @extern textSize */


    /** @extern textColor */


    /** @extern rotation */


    /** @extern fontFile */


    /** @extern visibility */


    /** @extern type */


    /** @extern absWidth */


    /** @extern absHeight */


    /** @extern backColor */


    /** @extern backImage */


    /** @extern isVisible */


    /** @extern top */


    /** @extern left */


    /** @extern absTop */


    /** @extern absLeft */


    /** @extern parent */


    /** @extern position */


    /** @extern margins */


    /** @extern padding */


    /** @extern options */


    /** @extern disabled */


    /** @extern border */


    /** @extern borderColor */


    /** @extern borderStyle */


    /** @extern cornerRadius */


    /** @extern el */


	/** ## Methods
	 * @jdocs Here are the methods available for AppBar Component.
	 */


    /** @extern animate */


    /** @extern setSize */


    /** @extern show */


    /** @extern hide */


    /** @extern gone */


    /** @extern destroy */


    /** @extern setScale */


    /** @extern getPosition */


    /** @extern setMargins */


    /** @extern setPadding */


    /** @extern setPosition */


    /** @extern setBorder */


    /** @extern setCornerRadius */


    /** @extern bringForward */


    /** @extern sendBackward */


    /** @extern addClass */


    /** @extern setOnContextMenu */


    /** ### setOnTouch
     * Adds a callback handler when the component is touched.
     * $$ apb.setOnTouch( callback ) $$
     * @param {Function} callback The callback function to be called. ---> @arg {Object} pos The position of the touch event.
     */


    /** ### setOnAction
     * Sets a function to be called when the user touches one of the action icons.
	 * $$ apb.setOnAction( callback ) $$
     * @param {Function} callback The function to be called. ---> @arg {String} icon The icon of the action. @arg {Number} index The index of the action. @arg {Object} pos The position of the touch event.
     */


    /** ### setOnMenu
     * Sets a function to be called when the user touches the menu.
	 * $$ apb.setOnMenu( callback ) $$
     * @param {Function} callback The function to be called. ---> @arg {Object} pos The position of the touch event.
     */


    /** ### addLayout
     * Adds a layout for additional controls at the right of the appbar.
	 * $$ apb.addLayout( lay ) $$
     * @param {Object} lay The layout where to add controls
     */


    /** ### setCornerRadius
     * Sets the corner radius of the appbar.
     * $$ acc.setCornerRadius(tl, tr, bl, br, mode) $$
     * @param {Number} [tl] Top-left corner radius.
     * @param {Number} [tr] Top-right corner radius.
     * @param {Number} [bl] Bottom-left corner radius.
     * @param {Number} [br] Bottom-right corner radius.
     * @param {String} [mode='px'] Unit. Values are “px” “rem” or “%”.
     */


/* --- parent_methods here ----- */


/* ## Examples */


/**
@sample Basic AppBar
class Main extends App {
    onStart() {
        // Creates a fullscreen linear layout with objects align Top and Center
        this.main = ui.addLayout("main", "Linear", "Top,Center", 1, 1)
        
        // Adds an appbar to the layout
        this.apb = ui.addAppBar(this.main, "My App", "", 1)
        
        // Adds a button control with margins 1/10 of the parent width.
        this.btn = ui.addButton(this.main, "Button")
        this.btn.margins = 0.1
    }
}
 */


/**
@sample Fixed appbar with drawer
class Main extends App {
    onStart() {
        // Creates a fullscreen linear layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "VCenter", 1, 1)
        
        // Add an appbar to the layout
        this.apb = ui.addAppBar(this.main, "My app", "Menu,Fixed", 1)
        
        // Add a callback handler to show the drawer onMenu event
        this.apb.setOnMenu( this.showDrawer )
        
        // Add a drawer layout
        this.drawLay = ui.addLayout(null, "Linear", "Top")
        
        // Add a drawer to the app and pass the drawer layout
        this.drawer = ui.addDrawer(this.drawLay, "left", 0.7)
        
        // Add a list to the drawer layout. See `List` component for customization.
        let lst = [
            ["folder", "Folders"],
            ["music_note", "Audios"],
            ["photo", "Photos"]
        ]
        this.lstMenu = ui.addList(this.drawLay, lst, "Icon", 1 )
        this.lstMenu.label = "Main navigation"
        
        // Add a callback handler to the list onTouch event
        this.lstMenu.setOnTouch( this.onTouch )
    }
    
    showDrawer() {
        this.drawer.show()
    }
    
    onTouch( title ) {
        // Set the appbar text with the selected list item
        this.apb.text = title
        
        // Close the drawer
        this.drawer.hide()
    }
}
 */


/**
@sample Appbar with actions
class Main extends App {
    onStart() {
        // Creates a fullscreen layout with objects vertically centered
        this.main = ui.addLayout("main", "Linear", "Top,Center", 1, 1)
        
        this.apb = ui.addAppBar(this.main, "My App", "Menu,Primary")
        this.apb.setOnMenu( this.showDrawer )
        
        // Add action icons to the appbar and a callback for when one is touched
        this.apb.actions = ["mail", "person", "more_vert"]
        this.apb.setOnAction( this.onAction )
        
        // Adds a drawer layout
        this.drawLay = ui.addLayout(null, "Linear", "Top")
        
        // Adds a drawer to the app and pass the drawer layout
        this.drawer = ui.addDrawer(this.drawLay, "left", 0.7)
        
        // Adds a list to the drawer layout. See `List` component for customization.
        let lst = [
            ["folder", "Folders"],
            ["music_note", "Audios"],
            ["photo", "Photos"]
        ]
        this.lstMenu = ui.addList(this.drawLay, lst, "Icon", 1 )
        this.lstMenu.label = "Main navigation"
        
        // Add a callback handler to the list onTouch event
        this.lstMenu.setOnTouch( this.onTouch )
    }
    
    showDrawer() {
        this.drawer.show()
    }
    
    onAction( icon ) {
        // Show a popup named after the touched icon
        const names = { mail: "Messages", person: "Account", more_vert: "More options" }
        ui.showPopup( names[icon], "Bottom" )
    }
    
    onTouch( title ) {
        // Set the appbar text with the selected list item
        this.apb.text = title
        
        // Close the drawer
        this.drawer.hide()
    }
}
 */


/**
@sample Appbar with search field
class Main extends App {
   onStart() {
        this.show = false
       // Creates a fullscreen layout with objects vertically centered.
       this.main = ui.addLayout("main", "Linear", "Top,FillXY")
       
       // Add an appbar to the main layout with menu icon
       this.apb = ui.addAppBar(this.main, "My app", "Default,Menu")
       
       // Add a callback handler when the menu icon is touched
          this.apb.setOnMenu( this.onMenu )
       
       // Adds a textfield to the appbar
       this.tfd = ui.addTextField(this.apb.layout, "", "Search,Small", 0.9)
       this.tfd.placeholder = "Search"
       this.tfd.hide()
       
       // Add a search icon button to the appbar
       this.searchBtn = ui.addButton(this.apb.layout, "search", "icon")
       
       // Add a callback handler when the search button is touched
       this.searchBtn.setOnTouch( this.showSearchField )
   }
    
    onMenu() {
        // Close the textfield if it is shown
        if( this.show ) {
            this.closeSearchField()
        }
    }
    
    showSearchField() {
        // Display textfield if not shown
        if( !this.show ) {
            this.tfd.show()
            this.apb.text = ""
            this.apb.icon = "arrow_back"
            this.show = true
        } else {
            ui.showPopup("Search for "+this.tfd.text)
        }
    }
    
    closeSearchField() {
        this.tfd.hide()
        this.apb.text = "My app"
        this.apb.icon = "menu"
        this.show = false
    }
}
 */


/**
@sample Python Basic AppBar
from hybrid import ui

def OnStart():
    # Creates a fullscreen linear layout with objects align Top and Center
    main = ui.addLayout("main", "Linear", "Top,Center", 1, 1)

    # Adds an appbar to the layout
    apb = ui.addAppBar(main, "My App", "", 1)

    # Adds a button control with margins 1/10 of the parent width.
    btn = ui.addButton(main, "Button")
    btn.margins = 0.1
 */


/**
@sample Python Fixed appbar with drawer
from hybrid import ui

def OnStart():
    global drawer, apb
    # Creates a fullscreen linear layout with objects vertically centered
    main = ui.addLayout("main", "Linear", "VCenter", 1, 1)

    # Add an appbar to the layout
    apb = ui.addAppBar(main, "My app", "Menu,Fixed", 1)

    # Add a callback handler to show the drawer onMenu event
    apb.setOnMenu( showDrawer )

    # Add a drawer layout
    drawLay = ui.addLayout(None, "Linear", "Top")

    # Add a drawer to the app and pass the drawer layout
    drawer = ui.addDrawer(drawLay, "left")

    # Add a list to the drawer layout. See `List` component for customization.
    lst = [
        ["folder", "Folders"],
        ["music_note", "Audios"],
        ["photo", "Photos"]
    ]
    lstMenu = ui.addList(drawLay, lst, "Icon", 1 )
    lstMenu.label = "Main navigation"

    # Add a callback handler to the list onTouch event
    lstMenu.setOnTouch( onTouch )

def showDrawer( ev ):
    drawer.show()

def onTouch(title, body, icon, action, index, event):
    # Set the appbar text with the selected list item
    apb.text = title

    # Close the drawer
    drawer.hide()
 */


/**
@sample Python Appbar with actions
from hybrid import ui

def OnStart():
    global drawer, apb
    # Creates a fullscreen layout with objects vertically centered
    main = ui.addLayout("main", "Linear", "Top,Center", 1, 1)
    
    apb = ui.addAppBar(main, "My App", "Menu,Primary")
    apb.setOnMenu( showDrawer )
    
    # Add action icons to the appbar and a callback for when one is touched
    apb.actions = ["mail", "person", "more_vert"]
    apb.setOnAction( onAction )
    
    # Adds a drawer layout
    drawLay = ui.addLayout(None, "Linear", "Top")
    
    # Adds a drawer to the app and pass the drawer layout
    drawer = ui.addDrawer(drawLay, "left")
    
    # Adds a list to the drawer layout. See `List` component for customization.
    lst = [
        ["folder", "Folders"],
        ["music_note", "Audios"],
        ["photo", "Photos"]
    ]
    lstMenu = ui.addList(drawLay, lst, "Icon", 1 )
    lstMenu.label = "Main navigation"
    
    # Add a callback handler to the list onTouch event
    lstMenu.setOnTouch( onTouch )

def showDrawer( ev ):
    drawer.show()

def onAction(icon, index, event):
    # Show a popup named after the touched icon
    names = { "mail": "Messages", "person": "Account", "more_vert": "More options" }
    ui.showPopup( names[icon], "Bottom" )

def onTouch(title, body, icon, action, index, event):
    # Set the appbar text with the selected list item
    apb.text = title
    
    # Close the drawer
    drawer.hide()
 */


/**
@sample Python Appbar with search field
from hybrid import ui

def OnStart():
    global tfd, searchBtn
    # Creates a fullscreen layout with objects vertically centered.
    main = ui.addLayout("main", "Linear", "Top", 1, 1)
    
    # Add an appbar to the main layout
    apb = ui.addAppBar(main, "My app", "Default")
    
    # Adds a textfield to the appbar
    tfd = ui.addTextField(apb.layout, "", "Search,Outlined,Small", "10rem")
    tfd.placeholder = "Search"
    tfd.hide()
    
    # Add a search icon button to the appbar
    searchBtn = ui.addButton(apb.layout, "search", "icon")
    
    # Add a callback handler when the button is touched
    searchBtn.setOnTouch( showSearchField )

def showSearchField(event):
    if searchBtn.text == "search":
        tfd.show()
        tfd.focus()
        searchBtn.text = "close"
    else:
        tfd.hide()
        searchBtn.text = "search"
 */


