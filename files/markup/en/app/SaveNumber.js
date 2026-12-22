// ------------- HEADER SECTION -------------


/** # SaveNumber #
 * @brief Save a number value across multiple starts
 * Save a number value to remember variable values between multiple app starts and updates.
 *
 * See also: @LoadNumber.
 * $$ app.SaveNumber(name, value, file?) $$
 * @param {str} name
 * @param {num} value
 * @param {str_ptf} [file]
*/




// ------------- SAMPLES -------------



/**
@sample Touch Counter
var touches = 0, file = "demofile"

function OnStart() {
    lay = app.CreateLayout( "linear", "VCenter,FillXY" )
    
    touches = app.LoadNumber( "touches", 0, file )
    
    btn = app.CreateButton( "Touch Me", 0.5, 0.1 )
    btn.SetOnTouch( btn_OnTouch )
    lay.AddChild( btn )
    
    app.AddLayout( lay )
}

function btn_OnTouch() {
    <b>app.SaveNumber( "touches", ++touches, file )</b>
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
    
    touches = app.LoadNumber("touches", 0, file)
    
    btn = app.CreateButton("Touch Me", 0.5, 0.1)
    btn.SetOnTouch(btn_OnTouch)
    lay.AddChild(btn)
    
    app.AddLayout(lay)

def btn_OnTouch():
    global touches
    
    touches += 1
    <b>app.SaveNumber("touches", touches, file)</b>
    app.ShowPopup("Touches: " + str(touches))
 */
