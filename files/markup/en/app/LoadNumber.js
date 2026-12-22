// ------------- HEADER SECTION -------------


/** # LoadNumber #
 * @brief Load saved boolean value
 * Load a saved number value to remember variable values between multiple app starts.
 *
 * See also: @SaveNumber.
 * $$ app.LoadNumber(name, default?, file?) $$
 * @param {str} name
 * @param {num} [default]
 * @param {str_ptf} [file]
 * @returns num
*/




// ------------- SAMPLES -------------



/**
@sample Touch Counter
var touches = 0, file = "demofile"

function OnStart() {
    lay = app.CreateLayout( "linear", "VCenter,FillXY" )
    
    <b>touches = app.LoadNumber( "touches", 0, file )</b>
    
    btn = app.CreateButton( "Touch Me", 0.5, 0.1 )
    btn.SetOnTouch( btn_OnTouch )
    lay.AddChild( btn )
    
    app.AddLayout( lay )
}

function btn_OnTouch() {
    app.SaveNumber( "touches", ++touches, file )
    app.ShowPopup( "Touches: " + touches )
}
 */



/**
@sample Python Touch Counter
from native import app

touches = 0
file = "demofile"

def OnStart():
    global touches
    lay = app.CreateLayout( "linear", "VCenter,FillXY" )
    
    <b>touches = app.LoadNumber("touches", 0, file)</b>
    
    btn = app.CreateButton("Touch Me", 0.5, 0.1)
    btn.SetOnTouch(btn_OnTouch)
    lay.AddChild(btn)
    
    app.AddLayout(lay)

def btn_OnTouch():
    global touches
    
    touches += 1
    app.SaveNumber("touches", touches, file)
    app.ShowPopup("Touches: " + str(touches))
 */
